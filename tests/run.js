// Runs every vendor sample through Workbook Studio and compares the export with its known-good copy.
// npm test            check everything
// npm run test:update record the current results as the new known-good copies
// node run.js voya    check only cases whose name contains "voya"
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { chromium } = require("playwright");
const XLSX = require("xlsx");
const checkCaseOverview = require("./case-overview");
const checkLargePreview = require("./large-preview");
const checkFolderSave = require("./folder-save");
const checkPrdSummary = require("./prd-summary");
const checkMappingViaFiles = require("./mapping-via-files");
const checkVoyaOmniValsum = require("./voya-omni-valsum");
const checkVendorReports = require("./vendor-reports");

const ROOT = path.resolve(__dirname, "..");
const APP = pathToFileURL(path.join(ROOT, "Workbook Studio.html")).href;
const VENDOR = path.join(ROOT, "Test Samples", "Vendor Files");
const EXPECTED = path.join(__dirname, "expected");
const UPDATE = process.argv.includes("--update");
const ONLY = process.argv.slice(2).filter((a) => !a.startsWith("--"))[0];

const CASES = [
  { name: "fidelity-summary", files: ["fidelity/FIDELITY_summary_tabs_mock.txt"] },
  { name: "fidelity-special-rollover", files: ["fidelity/FIDELITY_special_rollover_mock.txt"] },
  { name: "newport", files: ["newport/PME_vendor_summary_test.txt"] },
  { name: "nationwide", files: ["nationwide/NWI_vendor_summary_test.txt"] },
  { name: "nationwide-balances", files: ["nationwide/NWI_balances_test.txt"] },
  { name: "nationwide-loan-sources-off", files: [{ name: "NWI_vendor_summary_test.txt", buffer: nationwideLoanSourcesOff() }] },
  { name: "americanfunds-loans", files: ["americanfunds/ZTR051_SAMPLE_LOANS_TEST.txt"] },
  { name: "adp", files: ["adp/123456_EXTRAC.txt", "adp/123456_REPORT.txt", "adp/123456_R957.txt"] },
  { name: "empower", files: ["empower/d123456_test.txt", "empower/s123456_summary.txt"] },
  { name: "empower-with-names", files: empowerWithNames() },
  { name: "empower-loan-splits-off", files: [{ name: "d123456_test.txt", buffer: empowerLoanSplitsOff() }, { name: "s123456_summary.txt", buffer: fs.readFileSync(path.join(VENDOR, "empower", "s123456_summary.txt")) }] },
  { name: "empower-ytd-contributions", files: [{ name: "d123456_test.txt", buffer: empowerWithYtdContributions() }, { name: "s123456_summary.txt", buffer: fs.readFileSync(path.join(VENDOR, "empower", "s123456_summary.txt")) }] },
  { name: "empower-ytd-with-mapping", files: [{ name: "d123456_test.txt", buffer: empowerWithYtdContributions() }, { name: "s123456_summary.txt", buffer: fs.readFileSync(path.join(VENDOR, "empower", "s123456_summary.txt")) }], mapping: madeUpMapping() },
  { name: "empower-full", files: ["empower/d999999_full.txt", "empower/s999999_summary.txt"] },
  { name: "empower-hours-and-vesting", files: [{ name: "d123456_test.txt", buffer: empowerWithHoursAndVesting() }, { name: "s123456_summary.txt", buffer: fs.readFileSync(path.join(VENDOR, "empower", "s123456_summary.txt")) }] },
  { name: "johnhancock-discontinuance", files: ["johnhancock/Discontinuance File Test.xlsx"] },
  // Real files name the loan tab Loan Transfer Details.
  { name: "johnhancock-loan-transfer-details", files: ["johnhancock/Discontinuance File Test - Loan Transfer Details.xlsx"] },
  // Real files send the balances as negatives, word some columns differently ("Ssn", "Loan Number",
  // "Last Payment Amount", loan 001) and carry year-to-date and Roth columns on Census Details.
  { name: "johnhancock-negative-balances", files: ["johnhancock/Discontinuance File Test - Negative Balances.xlsx"] },
  // A deferral supplement tab: Deferrals keeps only the SSN and the deferral percent and amount columns.
  { name: "johnhancock-deferral-supplement", files: ["johnhancock/Discontinuance File Test - Deferral Supplement.xlsx"] },
  { name: "johnhancock-ehcd", files: ["johnhancock/EHCD Template Test.xlsx"] },
  // The Administrative Report saved as Excel, a line per fund and portion.
  { name: "johnhancock-admin-report-xlsx", files: ["johnhancock/999999 Administrative Report.xlsx"] },
  { name: "paychex", files: ["paychex/123456M.txt", "paychex/123456LN.txt"] },
  { name: "oneamerica", files: ["oneamerica/A12345PV.TXT", "oneamerica/A12345LN.TXT"] },
  { name: "oneamerica-final", files: ["oneamerica/G12345.FINAL.xlsx"] },
  { name: "oneamerica-summary", files: ["oneamerica/100200 PARTICIPANT VALUATION SUMMARY.txt"] },
  { name: "vanguard", files: ["vanguard/ENTJ767_TEST.txt", "vanguard/ENTJ768_TEST-PAYROLL-PART.txt"] },
  { name: "voya", files: ["voya/EXTRACT_LH_123456.TXT", "voya/EXTRACT_LF_123456.TXT"] },
  { name: "voya-omni", files: ["PF", "DR", "Price", "PH", "LH", "LF", "Loan By Balance by Source", "AUTO ENROLLMENT REPORT"].map((r) => `voya/999999_${r}_11132026_tabbed.txt`).concat(["voya/999999_Summary_11132026.xlsx", "voya/999999_Valsum.TXT"]) },
  // The same tabbed files under other names: found by "tabbed" in the name or by Omni's column headers.
  { name: "voya-omni-renamed", files: [["PF", "PF.txt"], ["DR", "999999 DR 11132026.txt"], ["Price", "Price tabbed.txt"], ["PH", "999999_PH_11132026.txt"], ["LH", "LH-tabbed.txt"], ["LF", "Plan 999999 LF.txt"], ["Loan By Balance by Source", "Loan By Balance by Source.txt"], ["AUTO ENROLLMENT REPORT", "AUTO ENROLLMENT REPORT.txt"]].map(([r, name]) => ({ name, buffer: fs.readFileSync(path.join(VENDOR, "voya", `999999_${r}_11132026_tabbed.txt`)) })).concat(["999999_Summary_11132026.xlsx", "999999_Valsum.TXT"].map((name) => ({ name, buffer: fs.readFileSync(path.join(VENDOR, "voya", name)) }))) },
  { name: "voya-omni-renamed-tabbed-only", files: [["PF", "PF.txt"], ["DR", "999999 DR 11132026.txt"], ["Price", "Price tabbed.txt"]].map(([r, name]) => ({ name, buffer: fs.readFileSync(path.join(VENDOR, "voya", `999999_${r}_11132026_tabbed.txt`)) })) },
  { name: "principal", files: ["principal/1-12345 Principal Test.xlsx"] },
  { name: "principal-ris-header-variants", files: ["principal/1-99999 Principal RIS Header Variants.xlsx"] },
  { name: "principal-ris-no-ssn-tabs", files: ["principal/1-99999 Principal RIS No SSN Tabs.xlsx"] },
  // A full ePackage: extra tabs, in-kind transfers, Roth from Gross Contributions, forfeitures and loans.
  { name: "principal-ris", files: ["principal/1-99999 Principal RIS Test.xlsx"] },
  { name: "principal-nq", files: ["principal/Sample Resort NQ Plan Deconversion File 12.31.2026.xlsx"] },
  { name: "ascensus", files: ["ascensus/123456 CONVERSION FILE.xlsx"] },
  { name: "ascensus-with-mapping", files: ["ascensus/123456 CONVERSION FILE.xlsx"], mapping: madeUpMapping() },
  { name: "alerus", files: ["PT", "BALALLOC.123456.20261115.PART1", "BALALLOC.123456.20261115.PART2", "CONTRIB", "DISB", "DISBSC", "LOAN", "LOANPMT", "HILN"].map(function (code) { return "alerus/SERVTRM" + code + (code.indexOf(".") > -1 ? "" : ".123456.20261115") + ".csv"; }).concat(["alerus/Participant Valuation Summary.txt"]) },
  // One end balance on the summary changed, so the check against BALALLOC must name that person.
  { name: "alerus-summary-mismatch", files: [{ name: "SERVTRMBALALLOC.123456.20261115.PART1.csv", buffer: fs.readFileSync(path.join(VENDOR, "alerus", "SERVTRMBALALLOC.123456.20261115.PART1.csv")) }, { name: "SERVTRMBALALLOC.123456.20261115.PART2.csv", buffer: fs.readFileSync(path.join(VENDOR, "alerus", "SERVTRMBALALLOC.123456.20261115.PART2.csv")) }, { name: "Participant Valuation Summary.txt", buffer: Buffer.from(fs.readFileSync(path.join(VENDOR, "alerus", "Participant Valuation Summary.txt"), "utf8").replace("     12,000.00\r\n", "     12,000.10\r\n")) }] },
  // Amounts the way TIAA sends them: padded, quoted, with thousands commas. The fund totals arrive as a .CSV.
  { name: "tiaa", files: ["tiaa/DCNV.ACCUM.CSV", "tiaa/DCNV.SRCE1231.CSV", "tiaa/FUND_TOT_RPT_20261116.CSV"] },
  // KEY has no header row: A type, B code, C description, D ticker, E plan (funds). Sources get names, funds tickers.
  { name: "tiaa-key", files: ["tiaa/DCNV.ACCUM.CSV", "tiaa/DCNV.SRCE1231.CSV", "tiaa/DCNV.LOANFUND.CSV", "tiaa/DCNV.KEY.CSV"] },
  // TIAA's loan file has a row of field codes (LH300...) under its headers.
  // LOAN builds the Loan Header (one defaulted loan); LOANFUND builds the Loan Source.
  { name: "tiaa-loans", files: ["tiaa/DCNV.ACCUM.CSV", "tiaa/DCNV.LOAN.CSV", "tiaa/DCNV.LOANFUND.CSV"] },
  // INDIC has two header rows, dates written as numbers (20261113.00) and zeros for "nothing"; its ROTH BAL builds Roth Basis.
  { name: "tiaa-indicative", files: ["tiaa/DCNV.ACCUM.CSV", "tiaa/DCNV.INDIC.CSV"] },
  // Made-up ALLOC sample: allocations come as fractions of 1, so CIT Elections shows them times 100.
  { name: "tiaa-alloc", files: ["tiaa/DCNV.ACCUM.CSV", "tiaa/DCNV.ALLOC.CSV"] },
  { name: "alight-deferrals",files: ["alight/999999_PRSN.txt", "alight/999999_CTEL.txt"] },
  { name: "ameritas", files: ["ameritas/Participant_Valuation.txt", "ameritas/Participant_Allocation_Base_Report.txt", "ameritas/Disbursement_Report.txt", "ameritas/Loan_Report.csv", "ameritas/Roth_Report.txt"] },
  { name: "voyaadp", files: ["voyaadp/123456_654321_20250714_064551_dcfile.txt", "voyaadp/ADPCONRPT.PART.123456.20250714.065713.csv"] },
  { name: "voyaadp-dcfile-only", files: ["voyaadp/123456_654321_20250714_064551_dcfile.txt"] },
  { name: "bpas", files: ["ParticipantHeader", "ParticipantSource", "ParticipantFund", "ParticipantAnnualFinancial", "LoanHeader", "LoanFund", "HistoryBaseRecord", "Disbursement", "AssociatedIndividual"].map(function (type) { return "bpas/123456.20260115.093000." + type + ".xlsx"; }) },
  { name: "bpas-no-loans", files: ["ParticipantHeader", "ParticipantFund", "ParticipantAnnualFinancial"].map(function (type) { return "bpas/123456.20260115.093000." + type + ".xlsx"; }) },
  { name: "americantrust", files: ["TRANSFEROUT", "YTD CONTRIBUTIONS", "SOURCE VESTING", "ROTHTAXYEAR", "PARTICIPANT INVESTMENT ELECTIONS WUNDERLYING FUND DEF", "LOANEXTRACT", "CENSUS"].map(function (report) { return "americantrust/" + report + "_SAMPLEPLAN_20251126_101500_001.xlsx"; }) },
  { name: "insperity", files: ["insperity/DECON_999999_123456.xlsx", "insperity/4821 Final Part Val.txt", "insperity/Final Loan Report.txt"] },
  { name: "lincoln", files: ["SAMPLE PLAN ALLOCATION REPORT 1.xlsx", "SAMPLE PLAN YEAR TO DATES.xlsx", "SAMPLE PLAN Current Balance and Census.xlsx", "SAMPLE PLAN FUND ELECTION.xlsx", "SAMPLE PLAN Election File.txt", "SAMPLE PLAN Loan File - DIFF PLAN.txt", "SAMPLE PLAN Loan Lookback File - DIFF PLAN.txt", "SAMPLE PLAN Bucket File.txt", "SOURCE KEYCODE.xlsx", "Layout - Bucket File Layout.xlsx"].map(function (f) { return "lincoln/" + f; }) },
  { name: "milliman", files: ["milliman/EXPORT.20240131.123456", "milliman/123ABC-RPT.QACCT_013124.csv"] },
  { name: "milliman-export-only", files: ["milliman/EXPORT.20240131.123456"] },
  { name: "milliman-with-prices", files: ["milliman/EXPORT.20240131.123456", "milliman/123ABC-PRICES_013124.xlsx", "milliman/123ABC-RPT.QACCT_013124.csv"] },
  // The T985 loan report dropped with the other files, named the way they arrive.
  { name: "milliman-loan-report", files: [{ name: "EXPORT.20240131.123456.TXT", buffer: longAfExport() }, { name: "123ABC_PRICE FILE.xlsx", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC-PRICES_013124.xlsx")) }, { name: "123ABC-RPT.QACCT_123456.csv", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC-RPT.QACCT_013124.csv")) }, { name: "123ABC_T985 LOAN REPORT.txt", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC_T985 LOAN REPORT.txt")) }] },
  // The loan report with LF lines that split each loan by source (see loanSplitExport).
  { name: "milliman-loan-sources", files: [{ name: "EXPORT.20240131.123456.TXT", buffer: loanSplitExport() }, { name: "123ABC_PRICE FILE.xlsx", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC-PRICES_013124.xlsx")) }, { name: "123ABC_T985 LOAN REPORT.txt", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC_T985 LOAN REPORT.txt")) }] },
  // The same loan report dropped by itself. "LOAN" in its name must not send it to Alight; alone it opens as Voya's.
  { name: "milliman-full-set-with-957", files: [{ name: "EXPORT.20240131.123456.TXT", buffer: longAfExport() }, { name: "123ABC_PRICE FILE.xlsx", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC-PRICES_013124.xlsx")) }, { name: "123ABC-RPT.QACCT_123456.csv", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC-RPT.QACCT_013124.csv")) }, { name: "123ABC_T985 LOAN REPORT.txt", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC_T985 LOAN REPORT.txt")) }, { name: "REPORT.20240131.123456.01.T957", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC-PARTVAL.t957")) }] },
  { name: "loan-report-985-alone", files: [{ name: "123ABC_T985 LOAN REPORT.txt", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC_T985 LOAN REPORT.txt")) }] },
  // A price file saved as .csv that leaves one fund out and has a price that isn't a round number.
  { name: "milliman-price-missing-fund", files: [{ name: "EXPORT.20240131.123456", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "EXPORT.20240131.123456")) }, { name: "prices.csv", buffer: Buffer.from("OMNI INV,INVESTMENT NAME,CUSIP,TICKER,PRICE\n\nCC*,Sample Growth Fund,000000BB0,SMPGX,10\nC6*,Sample Bond Fund,000000CC0,SMPBX,10.125\n") }] },
  // The same short price file with the balance report, which supplies the missing fund's price.
  { name: "milliman-price-from-balance-report", files: [{ name: "EXPORT.20240131.123456", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "EXPORT.20240131.123456")) }, { name: "prices.csv", buffer: Buffer.from("OMNI INV,INVESTMENT NAME,CUSIP,TICKER,PRICE\n\nCC*,Sample Growth Fund,000000BB0,SMPGX,10\nC6*,Sample Bond Fund,000000CC0,SMPBX,10.125\n") }, { name: "123ABC-RPT.QACCT_013124.csv", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC-RPT.QACCT_013124.csv")) }] },
  // Named the way they arrive: the export has lines longer than the layout and the price file's name says nothing about the vendor.
  { name: "milliman-price-file-any-name", files: [{ name: "EXPORT.20240131.123456.TXT", buffer: longAfExport() }, { name: "123ABC_PRICE FILE.xlsx", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC-PRICES_013124.xlsx")) }, { name: "123ABC-RPT.QACCT_123456.csv", buffer: fs.readFileSync(path.join(VENDOR, "milliman", "123ABC-RPT.QACCT_013124.csv")) }] },
  // The same long AF lines with amounts in the shifted spots, so each must be read from where it really sits.
  { name: "milliman-af-long-amounts", files: [{ name: "EXPORT.20240131.123456", buffer: longAfExport(["000001234.56+", "000000002.00+", "000000003.00+", "000000004.00+", "000000005.00+", "000000050.00-"]) }] },
  { name: "milliman-dates-without-sign", files: [{ name: "EXPORT.20240131.123456", buffer: datesWithoutSign("milliman/EXPORT.20240131.123456") }] },
  { name: "milliman-end-blanks-dropped", files: [{ name: "EXPORT.20240131.123456", buffer: endBlanksDropped("milliman/EXPORT.20240131.123456") }] },
  { name: "milliman-957-t957", files: ["milliman/123ABC-PARTVAL.t957"] },
  // CUNA files read as Milliman, so CUNA is picked first. Balances come from the T957 report.
  { name: "cuna", source: "CUNA", files: ["cuna/EXPORT.20251204.060443.txt", "cuna/060443 T957.txt"] },
  { name: "cuna-export-only", source: "CUNA", files: ["cuna/EXPORT.20251204.060443.txt"] },
  { name: "broken-cut-off-milliman", files: [{ name: "EXPORT.20240131.123456", buffer: cutOff("milliman/EXPORT.20240131.123456", 150) }] },
  { name: "broken-empty-file", files: [{ name: "empty.txt", buffer: Buffer.alloc(0) }] },
  { name: "broken-not-a-vendor-file", files: [{ name: "notes.txt", buffer: Buffer.from("Meeting notes\nCall Kim about the plan\nNothing to parse here\n") }] },
  { name: "broken-cut-off-fidelity", files: [{ name: "FIDELITY_cut_off.txt", buffer: cutOff("fidelity/FIDELITY_summary_tabs_mock.txt") }] }
];

// The Milliman export with AF lines the way newer exports write them: out to 1,283 characters, and from the
// 17th amount on (position 299) one extra character in front of each amount. The first AF line has an A there.
// amounts optionally replaces those six amounts (13 characters each) on every AF line.
function longAfExport(amounts) {
  let first = true;
  const text = fs.readFileSync(path.join(VENDOR, "milliman", "EXPORT.20240131.123456"), "latin1").replace(/^AF.*$/gm, function (line) {
    let out = line.padEnd(376).slice(0, 298);
    for (let n = 0; n < 6; n += 1) {
      out += (first && n === 0 ? "A" : " ") + ((amounts && amounts[n]) || line.padEnd(376).substr(298 + n * 13, 13));
    }
    first = false;
    return out.padEnd(1282) + "0";
  });
  return Buffer.from(text, "latin1");
}

// The long-AF export plus LF lines for the four loans in the sample 985 report. Source A of the first loan
// sits in two funds, the second person's first loan is written "1" instead of "001", loan 003 is paid off,
// and the last loan's sources come to 0.05 more than the report's balance.
function loanSplitExport() {
  const text = longAfExport().toString("latin1");
  const tail = text.match(/^LF.*$/m)[0].slice(114);
  const amount = (value) => value.toFixed(2).padStart(12, "0") + "+";
  const lf = (part, fund, source, loan, original, repaid) => "LF123456" + part + " ".repeat(8) + fund + source + "20240131    123456000+" +
    part + " ".repeat(8) + loan.padStart(3) + " ".repeat(16) + "LF" + amount(original) + amount(repaid) + tail;
  const lines = [
    lf("900000001", "1A", "A", "001", 5000, 645.76),
    lf("900000001", "2B", "A", "001", 3000, 387.45),
    lf("900000001", "1A", "B", "001", 4000, 516.61),
    lf("900000002", "1A", "A", "1", 5000, 3789.45),
    lf("900000002", "1A", "A", "002", 2000, 107.96),
    lf("900000002", "1A", "C", "002", 1500, 80.97),
    lf("900000004", "1A", "A", "001", 20000, 1235.05),
    lf("900000004", "1A", "A", "003", 1000, 1000)
  ];
  return Buffer.from(text.replace(/((?:^LF.*\r?\n)+)/m, (block) => block + lines.join("\n") + "\n"), "latin1");
}

// The Empower sample the way a real set arrives: a qual digit after each fund code, and a summary whose
// Appendix C and D give the name of every source and fund. One source is listed twice and one fund is not in the data.
function empowerWithNames() {
  const read = (file) => fs.readFileSync(path.join(VENDOR, "empower", file), "utf8");
  const data = read("d123456_test.txt").split(/\r?\n/).map((line) => (/^(BALANC|ALLOC) /.test(line) ? line.slice(0, 147) + "1" + line.slice(148) : line)).join("\n");
  const summary = read("s123456_summary.txt").replace(/\s*$/, "\n") + [
    "APPENDIX C - MONEY TYPE CODES",
    "GROUP ACCOUNT  MONEY TYPE  SEQ  DESCRIPTION",
    "-------------  ----------  ---  ------------------------------",
    "123456-01      RTH         1    ROTH DEFERRAL",
    "123456-01      PRE         2    EMPLOYEE BEFORE TAX",
    "123456-01      ERM         3    EMPLOYER MATCH",
    "123456-01      ERM         4    PRIOR PLAN MATCH",
    "APPENDIX D - INVESTMENT OPTION CODES",
    "GROUP ACCOUNT  IO CODE  QUAL  SHORT  LEGAL NAME",
    "-------------  -------  ----  -----  ------------------------------",
    "123456-01      FND01    1     LCIX   Sample Large Cap Index Fund",
    "123456-01      FND02    1     BOND   Sample Core Bond Fund",
    "123456-01      FND03    1     T2040  Sample Target Date 2040 Fund",
    "123456-01      FND04    1     INTL   Sample International Equity Fund",
    "123456-01      FND05    1     STBL   Sample Stable Value Fund",
    "123456-01      FND09    1     MMKT   Sample Money Market Fund",
    ""
  ].join("\n");
  return [{ name: "d123456_test.txt", buffer: Buffer.from(data) }, { name: "s123456_summary.txt", buffer: Buffer.from(summary) }];
}

// The Empower sample with split percents that do not add up to 100: one loan split three ways at 33.33 (sources
// come up short) and one at 65.01 and 35.00 (sources run over). Both must be brought back to the loan header.
function empowerLoanSplitsOff() {
  const put = (line, start, value) => line.slice(0, start - 1) + value + line.slice(start - 1 + value.length);
  const lines = [];
  fs.readFileSync(path.join(VENDOR, "empower", "d123456_test.txt"), "utf8").split(/\r?\n/).forEach((line) => {
    if (!line.startsWith("LOMNTY")) return lines.push(line);
    if (line.includes("LN001")) {
      lines.push(put(line, 153, "33.33"));
      if (line.slice(145, 148) === "ER ") lines.push(put(put(line, 146, "RTH0003"), 153, "33.33"));
    } else {
      lines.push(line.slice(145, 148) === "EE " ? put(line, 153, "65.01") : line);
    }
  });
  return Buffer.from(lines.join("\n"));
}

// The Empower sample with year-to-date contribution lines added: one line per person per source, laid out the way
// Empower sends them, with the source at 494 and the first amount ending at 575.
function empowerWithYtdContributions() {
  const put = (line, start, value) => line.slice(0, start - 1) + value + line.slice(start - 1 + value.length);
  const row = (ssn, last, first, code, name, amount) => {
    let line = " ".repeat(700);
    [[1, "YTDCNT"], [20, ssn], [46, last], [81, first], [136, "TEST PLAN 401K"], [236, "ZZZZ"], [246, "MULTIPLE DIVISIONS OR UNASSIGNED"],
      [346, last + ", " + first], [423, "0000012345T"], [435, "20260101"], [443, "20261031"], [451, "20261031"], [459, "PAYROLL"],
      [494, code], [499, name], [576 - amount.length, amount], [590, ".00"], [610 - amount.length, amount], [624, ".00C"], [660 - amount.length, amount], [660, " .00N"]
    ].forEach(([start, value]) => { line = put(line, start, value); });
    return line.replace(/\s+$/, "");
  };
  const text = fs.readFileSync(path.join(VENDOR, "empower", "d123456_test.txt"), "utf8").replace(/\s*$/, "\n");
  return Buffer.from(text + [
    row("111223333", "DOE", "JOHN", "BTK1", "EMPLOYEE BEFORE TAX", "10000.00"),
    row("111223333", "DOE", "JOHN", "ERM1", "EMPLOYER MATCH", "2500.50"),
    row("111223333", "DOE", "JOHN", "RTH1", "ROTH CONTRIBUTION", "750.25"),
    row("222334444", "CHEN", "MARA", "BTK1", "EMPLOYEE BEFORE TAX", "4321.09"),
    row("222334444", "CHEN", "MARA", "ERM1", "EMPLOYER MATCH", "1080.27")
  ].join("\n") + "\n");
}

// Made-up HOURS and VEST lines for the first sample person: three years of hours (the latest, 2026, is YTD) and
// vesting lines for two period ends, where a second 2025 line carries only the years of service.
function empowerWithHoursAndVesting() {
  const put = (line, start, value) => line.slice(0, start - 1) + value + line.slice(start - 1 + value.length);
  const right = (value, width) => value.padStart(width);
  const head = (type) => put(put(put(put(" ".repeat(240), 1, type), 20, "111223333"), 46, "DOE"), 81, "JOHN");
  const hours = (year, date, credited) => put(put(put(head("HOURS"), 136, year), 140, date), 148, right(credited, 8)).replace(/\s+$/, "");
  const vest = (years, credited, total, plan, end, money) => [[136, right(years, 12)], [148, right(credited, 10)], [158, right(total, 14)], [172, right(plan, 14)], [186, end], [202, money]]
    .reduce((line, [start, value]) => put(line, start, value), head("VEST")).replace(/\s+$/, "");
  const text = fs.readFileSync(path.join(VENDOR, "empower", "d123456_test.txt"), "utf8").replace(/\s*$/, "\n");
  return Buffer.from(text + [
    hours("2025", "20251231", "2080.00"),
    hours("2026", "20261031", "1650.00"),
    hours("2024", "20241231", "1990.00"),
    vest("7.00", "2080.00", "65000.00", "60000.00", "20251231", "EEB"),
    vest("7.00", "", "", "", "20251231", "ERM"),
    vest("6.00", "1990.00", "61000.00", "58000.00", "20241231", "EEB")
  ].join("\n") + "\n");
}

// The Nationwide sample with one loan source 6 cents too high. The amounts are the vendor's own, so they must be left
// alone and the loan's rows flagged.
function nationwideLoanSourcesOff() {
  const text = fs.readFileSync(path.join(VENDOR, "nationwide", "NWI_vendor_summary_test.txt"), "utf8");
  return Buffer.from(text.replace("L0001EE 350.00", "L0001EE 350.06"));
}

// A real file whose lines are chopped short, like a download that stopped halfway.
function cutOff(file, keep = 40) {
  const text = fs.readFileSync(path.join(VENDOR, file), "utf8");
  return Buffer.from(text.split(/\r?\n/).map((line) => line.slice(0, keep)).join("\n"));
}

// The Milliman sample the way Milliman really sends it: no plus sign after the last number, and the blanks at the end of each line dropped.
function endBlanksDropped(file) {
  const text = fs.readFileSync(path.join(VENDOR, file), "utf8");
  return Buffer.from(text.split(/\r?\n/).map((line) => line.replace(/\+?\s*$/, "")).join("\n"));
}

// The Milliman sample with compensation dates written as eight digits and a blank, with no + or - after them.
function datesWithoutSign(file) {
  const put = (line, start, value) => line.slice(0, start - 1) + value + line.slice(start - 1 + value.length);
  const text = fs.readFileSync(path.join(VENDOR, file), "utf8");
  return Buffer.from(text.split(/\r?\n/).map((line) => (line.startsWith("CM") ? put(put(line, 68, "20240131 "), 311, "20240115 ") : line)).join("\n"));
}

// A made-up mapping file. Year-to-date and deferral columns should take the TRS Statement Name (J),
// or the TRS Source Name (E) when J is blank. "2" stands for the vendor's "02", and ERM1 is Empower's full code.
function madeUpMapping() {
  const head = ["Filter", "Prior Source Code", "Prior Source Name", "", "TRS Source Name", "", "", "", "", "TRS Statement Name", "SRC I", "", "Source Hierarchy"];
  const row = (code, name, trsSource, trsStatement, srcI) => ["CIT", code, name, "", trsSource, "", "", "", "", trsStatement, srcI, "", ""];
  const sheet = XLSX.utils.aoa_to_sheet([head,
    row("01", "Elective Deferral", "Pre-Tax Deferral", "Employee Pre-Tax", "1"),
    row("02", "Employer Match", "Employer Match", "Employer Match", "2"),
    row("03", "Roth", "Roth Deferral", "", "3"),
    row("04", "Rollover", "Rollover", "Rollover", "4"),
    row("BTK", "Before Tax", "Pre-Tax Deferral", "Employee Pre-Tax", "5"),
    row("ERM1", "Employer Match", "Employer Match", "Employer Match", "6"),
    row("RTH", "Roth", "Roth Deferral", "Employee Roth", "7"),
    row("PRE", "Pre-Tax", "Pre-Tax Deferral", "Employee Pre-Tax", "8"),
    row("ERM", "Employer Match", "Employer Match", "Employer Match", "9")]);
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, "Source Mapping");
  return { name: "made-up mapping.xlsx", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", buffer: XLSX.write(book, { type: "buffer", bookType: "xlsx" }) };
}

function inputFiles(files) {
  return files.map((f) => (typeof f === "string" ? path.join(VENDOR, f) : { name: f.name, mimeType: "text/plain", buffer: f.buffer }));
}

// Export dates and times change every run, so they are blanked before comparing.
const TODAY = new Date();
function steady(value) {
  const text = String(value);
  if (/\b\d{1,2}:\d{2}(:\d{2})?\s*(AM|PM)?\b/i.test(text) && /\d{4}|\d{1,2}\/\d{1,2}/.test(text)) return "<time>";
  const y = TODAY.getFullYear(), m = TODAY.getMonth() + 1, d = TODAY.getDate();
  const todayForms = [m + "/" + d + "/" + y, String(m).padStart(2, "0") + "/" + String(d).padStart(2, "0") + "/" + y, y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0")];
  return todayForms.some((t) => text.includes(t)) ? "<today>" : value;
}

function readWorkbook(buffer) {
  const wb = XLSX.read(buffer, { type: "buffer" });
  const sheets = {};
  wb.SheetNames.forEach((name) => {
    sheets[name] = XLSX.utils.sheet_to_json(wb.Sheets[name], { header: 1, raw: true, defval: "" }).map((row) => row.map(steady));
  });
  return { order: wb.SheetNames, sheets };
}

async function runCase(browser, test) {
  const page = await browser.newPage({ acceptDownloads: true });
  const problems = [];
  page.on("pageerror", (e) => problems.push("Page error: " + e.message));
  await page.goto(APP);
  await page.fill("#caseNumberInput", "AB1234567890");
  await page.fill("#planNameInput", "Test Plan");
  if (test.source) await page.$eval("#dataSourceSelect", (select, key) => { select.value = key; select.dispatchEvent(new Event("change")); }, test.source);
  await page.setInputFiles("#fileInput", inputFiles(test.files));
  await page.waitForFunction(() => {
    const box = document.getElementById("loadingBox");
    return box.getAttribute("data-loading-state") === "complete" || document.getElementById("errorText").textContent.trim();
  }, null, { timeout: 60000 }).catch(() => problems.push("The file never finished loading."));
  if (test.mapping) {
    await page.setInputFiles("#fileInput", test.mapping);
    await page.waitForFunction((name) => document.getElementById("dpcMappingFileState").textContent.includes(name), test.mapping.name);
    await page.waitForFunction(() => !document.getElementById("mappingImportBtn").classList.contains("is-validating"));
  }
  await page.waitForTimeout(300);
  const result = {
    detected: (await page.textContent("#dpcDetected")).trim(),
    message: (await page.textContent("#errorText")).trim(),
    exportAllowed: !(await page.$eval("#exportWorkbookBtn", (b) => b.disabled))
  };
  if (["EMPOWER", "MILLIMAN", "CUNA", "VOYA ADP", "BPAS"].includes(result.detected)) {
    const note = await page.textContent("#loadingNote");
    if (!/Load times — identify [\d.]+ s, read [\d.]+ s, parse [\d.]+ s, prepare preview [\d.]+ s/.test(note)) {
      problems.push("Missing import timing breakdown.");
    }
  }
  // The outline link must save a file and leave a link on screen for browsers that block the save.
  if (await page.$("[data-save-outline]")) {
    const [outline] = await Promise.all([page.waitForEvent("download", { timeout: 30000 }).catch(() => null), page.click("[data-save-outline]")]);
    if (!outline || outline.suggestedFilename() !== "file-outline.txt") problems.push("Save file outline did not save a file.");
    if (!(await page.$(".anomaly-foot a[download='file-outline.txt']"))) problems.push("Save file outline left no link on screen.");
  }
  if (result.exportAllowed) {
    await page.$eval("#exportWorkbookBtn", (b) => b.click());
    await page.waitForTimeout(500);
    if (await page.$("#dpcConvDialog[open]")) {
      await page.click("#dpcConvDialog [data-cv=skip]");
      await page.waitForTimeout(300);
    }
    await page.waitForSelector("#dpcExportDialog[open]");
    await page.evaluate(() => {
      const box = document.getElementById("dpcExportSeparate");
      if (box && box.checked) { box.checked = false; box.dispatchEvent(new Event("change", { bubbles: true })); }
    });
    const button = (await page.$eval("#dpcExportConfirm", (b) => b.disabled)) ? "#dpcExportOverride" : "#dpcExportConfirm";
    const [download] = await Promise.all([page.waitForEvent("download", { timeout: 60000 }), page.click(button)]);
    const workbook = readWorkbook(fs.readFileSync(await download.path()));
    result.sheetOrder = workbook.order;
    result.sheets = workbook.sheets;
  }
  await page.close();
  return { result, problems };
}

function differences(expected, actual) {
  const out = [];
  ["detected", "message", "exportAllowed"].forEach((key) => {
    if (JSON.stringify(expected[key]) !== JSON.stringify(actual[key])) out.push(key + " was " + JSON.stringify(expected[key]) + ", now " + JSON.stringify(actual[key]));
  });
  if (JSON.stringify(expected.sheetOrder) !== JSON.stringify(actual.sheetOrder)) {
    out.push("tabs were [" + (expected.sheetOrder || []).join(", ") + "], now [" + (actual.sheetOrder || []).join(", ") + "]");
  }
  const sheets = Object.keys(expected.sheets || {}).filter((name) => actual.sheets && actual.sheets[name]);
  sheets.forEach((name) => {
    const a = expected.sheets[name], b = actual.sheets[name];
    if (a.length !== b.length) out.push(name + ": " + a.length + " rows before, " + b.length + " now");
    let shown = 0;
    for (let r = 0; r < Math.max(a.length, b.length) && shown < 5; r++) {
      const ra = a[r] || [], rb = b[r] || [];
      for (let c = 0; c < Math.max(ra.length, rb.length) && shown < 5; c++) {
        const va = ra[c] === undefined ? "" : ra[c], vb = rb[c] === undefined ? "" : rb[c];
        if (JSON.stringify(va) !== JSON.stringify(vb)) {
          out.push(name + " row " + (r + 1) + ", column " + XLSX.utils.encode_col(c) + ' ("' + ((a[0] || [])[c] || "") + '"): was ' + JSON.stringify(va) + ", now " + JSON.stringify(vb));
          shown++;
        }
      }
    }
  });
  return out;
}

(async () => {
  fs.mkdirSync(EXPECTED, { recursive: true });
  const installedChrome = path.join(process.env.ProgramFiles || "", "Google", "Chrome", "Application", "chrome.exe");
  const useLocalChrome = process.platform === "win32" && !fs.existsSync(chromium.executablePath()) && fs.existsSync(installedChrome);
  const browser = await chromium.launch(useLocalChrome ? { channel: "chrome" } : {});
  let failed = 0;
  for (const test of CASES.filter((c) => !ONLY || c.name.includes(ONLY))) {
    const file = path.join(EXPECTED, test.name + ".json");
    const { result, problems } = await runCase(browser, test);
    const sheetCount = result.sheetOrder ? result.sheetOrder.length + " tabs" : "no export";
    if (UPDATE) {
      fs.writeFileSync(file, JSON.stringify(result, null, 1));
      console.log("RECORDED " + test.name + " (" + sheetCount + ")" + (problems.length ? " | " + problems.join(" | ") : ""));
      continue;
    }
    if (!fs.existsSync(file)) {
      failed++;
      console.log("MISSING  " + test.name + ": no known-good copy yet. Run npm run test:update after checking the output.");
      continue;
    }
    const diffs = problems.concat(differences(JSON.parse(fs.readFileSync(file, "utf8")), result));
    if (diffs.length) {
      failed++;
      console.log("CHANGED  " + test.name);
      diffs.forEach((d) => console.log("         " + d));
    } else {
      console.log("OK       " + test.name + " (" + sheetCount + ")");
    }
  }
  if (!UPDATE && !ONLY) {
    // Email turns special characters into question marks, which broke the app at work.
    const special = fs.readFileSync(path.join(ROOT, "Workbook Studio.html"), "utf8").split("\n").map((line, i) => /[^\x00-\x7f]/.test(line) ? i + 1 : 0).filter(Boolean);
    if (special.length) {
      failed++;
      console.log("FAILED   the app has special characters on line(s) " + special.slice(0, 10).join(", ") + ". Write them as \\u escapes so email can't damage them.");
    } else {
      console.log("OK       the app is plain text, safe to email");
    }
    try {
      await checkCaseOverview(browser, ROOT);
      console.log("OK       case overview and summary download");
      await checkLargePreview(browser, ROOT);
      console.log("OK       large worksheet preview and Show All");
      await checkFolderSave(browser, ROOT);
      console.log("OK       saving to a chosen folder");
      await checkPrdSummary(browser, ROOT);
      console.log("OK       DC Summary from a Plan Review Document");
      await checkMappingViaFiles(browser, ROOT);
      console.log("OK       Onboarding Package and mapping workbook routed through Add files");
      await checkVoyaOmniValsum(browser, ROOT);
      console.log("OK       Voya Omni Valsum participant coverage and balances");
      await checkVendorReports(browser, ROOT);
      console.log("OK       vendor report directory, filters and case navigation");
    } catch (error) {
      failed++;
      console.error("FAILED   workspace check:", error.message);
    }
  }
  await browser.close();
  if (!UPDATE) console.log(failed ? "\n" + failed + " case(s) need a look." : "\nAll cases match.");
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
