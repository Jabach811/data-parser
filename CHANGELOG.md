# Changelog

All notable changes to Workbook Studio (formerly Vendor Data Parser, Workbook Console, Data Parser Console and Data Parser App) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Versions below 1.0.0 are pre-release builds reconstructed from version control history. A plain-language version of this log is in `WHATS-NEW.md`.

## [Unreleased]

### Added
- A case overview and persistent workspace navigation. The overview uses the same file controls, case fields and reconciliation warnings as the worksheet view, and reads its counts and review states from the current case.
- A local text download from the overview summarizes the current case and worksheet names without copying participant rows.
- Plan documents: `DCSUMMARY` ("DC Summary") output for the Plan Review Document (.docx). Parses provisions under Account/Plan Information, Eligibility, Service Crediting, Vesting, Compensation, Employee Contributions/Elective Deferrals and Loans into one row per provision, with ticked options (`w:checkBox` form fields and Wingdings `F0FE`/`F0FD`/`F078` symbols) and typed fill-ins as the answer.
- DC Summary carries highlighted questions and confirmations from the Requested Changes / Confirmed column.
- DC Summary reads vesting schedule tables and nested Word tables (`planDocsSplitTables`).
- `PLANFACTS` now includes Contribution Types and Account Information rows from the Plan Review Document.
- `Test Samples/Plan Review Documents/Practice PRD.docx`, a fictional Plan Review Document, and its generator `make-practice-prd.py`.
- DC Summary now also fills from the Onboarding Package (.xlsx/.xlsm). Labels in `PLANDOCS_ONBOARDING_TABS` can carry a DC topic and field (`planDocsDcLabel`); Contacts, Plan Provisions (Transamerica election with the prior plan election as a note when different), Transition Communications and Outsourcing Services (adopter election with the master election as a note) feed it. Rows are grouped by topic in `PLANDOCS_DC_ORDER`, which adds an Employer topic.
- Onboarding Package: new Source Mapping tab reader (rows under the Source Name header go to `SRCMAP` and one DC row per source) and Loan Information tab reader (`PLANFACTS` plus a Loans DC row per question).
- Onboarding Package: about 45 more Plan Provisions rows (plan type and year, predecessor service, compensation exclusions and period, deferral limit, bonus, catch-up, Roth, auto increase and timing, match, safe harbor, QACA, allocation requirements, top-heavy vesting, NRA/ERA, rollovers, in-plan Roth rollovers), plus auto escalation, auto increase, Roth and outsourcing enrollments on Transition Communications and admin wait periods, catch-up, bonus, vesting, escalation, auto increase and automated rehire on Outsourcing Services.
- DC Summary turns Excel date serials back into m/d/yyyy for date fields and decimals into percents for % and vesting fields (`planDocsDcValue`).
- `Test Samples/Plan Review Documents/Practice Onboarding Package.xlsx`, a fictional Onboarding Package, and its generator `make-practice-onboarding.py`.
- `CHANGELOG.md` and `WHATS-NEW.md`, shown in the app under What's new.
- `Send to Work/` (git-ignored): copies of the app, practice copy, phone walkthrough, practice files and Excel macros under plain names. Refreshed by `tools/build-send-folder.cjs`, which `build-demo.cjs` now runs.
- Milliman: 7.5 Deconversion Value Key built in (`MILLIMAN_VALUE_KEY`). Each of the 93 coded fields on the AI, CM, IN, LH, PF, PH, PS and SV records gets a "`<Header> Description`" column right after it with the code's meaning. Codes are matched uppercase with leading zeros dropped; a blank field uses the key's blank meaning where one exists; an unknown code leaves the description blank. Description columns show as added by the app under How it's read.
- Milliman: optional balance report check. Dropping the `QACCT` balance report (.csv) with the `EXPORT` file compares its Total Ending Balance by fund and by source with the PF record's Net Cash and shows the result in the summary validation panel (`parseMillimanBalanceReport`, `parseMillimanFileSet`). The report is not exported.
- `Test Samples/Vendor Files/milliman`: a fictional Milliman export covering all 15 record types and a matching fictional balance report. Vendor checks `milliman` and `milliman-export-only`.
- Failed totals check bar (`.ws-check-alert`): when `validateSupplementalSummary` fails, a bar appears between the case strip and the report preview naming the mismatches (each fund and source with its difference for up to three, counts beyond that). "See the numbers" opens the Summary pane, opens the totals fold and scrolls to `#summaryValidationPanel`. Applies to every vendor with a totals check. The bar mirrors the panel through a `MutationObserver`, reading its text from `data-off` on the failed status, so it clears whenever the panel does. Screen only; exports are unchanged.
- File outline (`buildFileOutline`, `maskOutlineText`): a "Save file outline" link at the foot of the parse anomaly panel downloads `file-outline.txt`, a redacted picture of the loaded text files for working out a layout that doesn't fit. Per file and record type it lists the line count, the layout's expected length, the spread of line lengths, up to four sample lines (first two, shortest, longest) and, per layout field, how many lines have it filled, zero, blank or past the end of the line. Every letter is written as `A` and every digit as `9`; space, tab and `. + - / : , " |` are kept; anything else becomes `*`. File names are masked the same way. Lines whose record code isn't in the vendor's list are grouped as "Other lines" and fully masked. Shown only when files are loaded (not for pasted text). Screen only; exports are unchanged. While it builds, the link is replaced by a "Building the outline" line. When it is done the save is started and the line becomes a real `<a download>` link to the finished file, because a build that outlasts the browser's user-activation window can have its scripted download blocked. A failed build shows its error in the same place. The vendor checks click the link on every case that has warnings and fail if no file is saved or no link is left.
- File outline: column map (`outlineColumnMap`). When a record type's lines run past its layout, the outline adds one mark per character position, taken across every line of that record type: `9` always a digit, `A` always a letter, `.` always a point, `_` always blank, `s` a sign or blank, `?` anything else. Printed 100 positions to a row in groups of ten, each row starting with its position, so column edges can be read off where no layout is on file.
- File outline: Milliman balance report comparison (`outlineMillimanBalanceCheck`). With a balance report loaded, the outline ends with counts only: for each of the PF record's Uninvested Cash, Net Contributions, Net Cash and Shr Bal Cur, how many funds carry an amount, and for each report column whose header starts with Ending or Total, on how many of those funds the two totals agree to the cent. No amounts are written.
- Empower: source and fund names on the Fund and Source Breakdown sheet. `parseEmpowerSummaryText` now reads Appendix C (money type codes) and Appendix D (investment option codes) of the s- summary file and returns `sourceNames` and `fundNames` alongside the totals. A line counts when it starts with a group account (`digits-digits`); Appendix C is read as code, sequence, description and Appendix D as code, qual, short code, legal name. Codes pass through `normalizeEmpowerSummaryCode` so they match the breakdown's keys. A code listed with more than one name keeps each, joined with " / ". `buildFundSourceBreakdownSheet` adds a Name column between Code and Total on any of its three tables (Source, Fund, TIK) that has at least one name, and the tables to its right shift over by one column. With no names the sheet is unchanged, so every other vendor's export is the same. New vendor check `empower-with-names`, built in `tests/run.js` from the made-up sample with a qual digit after each fund code and the two appendices added to the summary.
- Loan Source: loan header check for vendors whose source amounts come from the vendor's file. New spec option `checkLoanPrincipal` (the Loan Source amount column) in `specsBySource`, read by the same block in `buildSheet` as `matchLoanPrincipal`. Per loan (joined on `Index`) the source amounts are totalled in whole cents and compared with the header's `principalField`. When they differ no amount is changed; every source row of that loan is copied to a `Loan Source Check` sheet, placed right after Loan Source, with a `Loan Header Check` text column reading `Sources 0.06 over loan header` or `Sources 0.06 under loan header`. Loan Source itself gets no extra column, so it stays an import file. The check sheet is built by `sheetFromRows` (the row-writing half of `buildSheet`, now shared) and is added only when at least one loan is off, so files that agree export unchanged. A loan is skipped when its header balance is blank or not a single number, when its source rows have no index, or when a source amount isn't a number. Switched on, with the header and source columns compared, for Fidelity (Principal Amount / Outstanding Loan Balance), Newport (LOAN-OUTSTAND-AMT / LOAN-OUTSTAND-AMT), Nationwide (Outstanding Principal Amount / Outstanding Amount by Money Type), Paychex (Loan Balance / Current Balance), OneAmerica (Loan Balance / Loan Balance), Vanguard (Outstanding Loan Balance / Loan Balance In Source), Alerus, Alight and Ascensus (Outstanding Loan Balance / Loan Balance). Not checked: ADP (the LF record has no balance per source) and Ameritas (no Loan Source sheet). Empower keeps `matchLoanPrincipal`, which adjusts. New vendor check `nationwide-loan-sources-off`, built in `tests/run.js` from the sample with one LD amount raised by 6 cents.
- Export: with "save each supporting sheet as its own file" on, Loan Header and Loan Source are each saved as pipe-delimited text (`<case> - <plan> - Loan Header.txt`, `<case> - <plan> - Loan Source.txt`) in place of their own workbooks. `sheetAsPipeText` reads the finished sheet XML and writes one line per row, header row included, cells joined with `|`, each line ending CRLF, UTF-8 with no byte-order mark. Cells are written as Excel shows them: style 66 amounts with two decimals (more, up to six, when two would cut digits off, so an interest rate of 0.0425 is not written as 0.04), style 69 dates as m/d/yyyy, whole numbers and text as they are. Blank cells keep their place, so every line has as many columns as the header row. Which sheets get this is the list `PIPE_TEXT_SHEETS`. The Loan Header and Loan Source tabs in the main workbook are unchanged. `tests/folder-save.js` now saves the Nationwide sample and checks both text files.
- Empower: `YTDCNT` (year-to-date contributions) record. It is not in the deconversion key; the layout was read off a live file: one line per participant per money type, money type code at 494 (5), money type name at 499 (60), first amount at 559 (17, right-aligned, ending at 575). The columns between the name block and the money type (plan, division, dates) and the amounts after the first are not read. New supporting sheet "YTD Contributions" (Social Security Number, Source Code, Source Name, YTD Contributions), one row per record. Vendor check `empower-ytd-contributions`.
- John Hancock discontinuance workbook: the Loan Details tab is read as `LOANDET` (anchors `ssn`, `fiamt`) and two supporting sheets are built from it (`specsBySource.JOHNHANCOCK`). Loan Header is the tab rolled up by SSN and `LOAN #`, with `FIAMT` summed as Outstanding Balance and Issued Amount, Issue Date, Loan Status, Interest Rate and Maturity Date carried from the loan. Loan Source is the tab row by row (`MLIMT` as Source Code, `FIAMT` as Outstanding Balance) with the header index. No `checkLoanPrincipal`: both sheets come from the same rows.
- Supporting sheets: field option `absolute` writes a numeric value without its sign, to two decimals, before any summing. Used for John Hancock `FIAMT`, which arrives negative.
- John Hancock workbook reader: a date column holding an Excel day count is written as MM/DD/YYYY (`formatJohnHancockCell`). Applies to every tab.
- `Test Samples/Vendor Files/johnhancock/Discontinuance File Test.xlsx`, a fictional discontinuance workbook. Vendor check `johnhancock-discontinuance`.
- Milliman: price file support. The deconversion extract carries share counts, not dollar balances, so a price workbook dropped with the `EXPORT` file (.xlsx, .xls or .csv with `OMNI INV` and `PRICE` columns, optional `INVESTMENT NAME`) is read by `parseMillimanPriceFile`. The `OMNI INV` code is matched to the PF record's Fund-Iv with its trailing asterisk dropped. Two columns are added to the PF sheet after Shr Bal Cur: `Price` and `Balance` (Shr Bal Cur times Price, rounded half up to the cent in whole-number arithmetic by `millimanBalance`). Investment names from the price file show on the Fund and Source Breakdown sheet (`result.fundNames`). A price workbook dropped on its own is recognised by its contents (`looksLikeMillimanPriceFile`), so it can be added after the export.
- Milliman: plain warnings when balances cannot be worked out. With no price file: "Balances could not be worked out..." and the balance report check is skipped. With a price file that leaves out a fund holding shares: the fund codes are listed and their balances are left blank. A side file that is neither a price file nor a balance report is named as not used.
- `Test Samples/Vendor Files/milliman/123ABC-PRICES_013124.xlsx`, a fictional price file. Vendor checks `milliman-with-prices` and `milliman-price-missing-fund`.
- Milliman: the RPT-985 loan report (Employee Loan Payment Schedule) is read in Milliman mode. `parseMillimanFileSet` passes any text file whose first 4,000 characters pass `looksLikeVoya985Text` to the shared reader `parseVoya985Text` and adds two reports, `R985` ("985 Loan Detail", one row per loan) and `R985AMORT` ("985 Amortization Schedule", one row per scheduled payment). Their layouts come from the Voya ones through `buildMilliman985Layout`, which types every `... Date` column as a date and every `... Rate` column as a four-place decimal, and `milliman985Rows` cleans the values to match: dashes are dropped from the SSN, `0000/00/00` becomes blank, and the percent sign comes off the rates. The reader's own checks (`buildVoya985ReconMessages`) are shown as messages, and a file that looks like the report but holds no loans gives an error naming it. The loading note counts the loans read. New supporting sheet spec `MILLIMAN` builds a Loan Header from `R985`, keyed by SSN and loan number: Issued Amount (Loan Amount), Issue Date (Issuance Date), Payment Frequency, Payment Amount (Next Paymt Amount), Outstanding Balance (Loan Balance, also its `principalField`), Interest Rate and Maturity Date (Last Paymt Date, the final scheduled payment). Loan Status is not carried. A Loan Source is built from the export's `LF` (Loan Balances) records: one row per SSN, `Loan-Num` and `Fund-Src` (new `keyMode: "loanSource"` with spec option `sourceCandidates`), so a source held in several funds is one row. Source Code is `Fund-Src`; Outstanding Balance is the summed `Original Amount` less the summed `Principal Repaid` (a `difference` derived field). New spec option `dropZero` leaves out rows where that balance is zero, such as paid-off loans and LF lines with no loan. Rows join the header on SSN and loan number; when the exact number doesn't match, the join retries with leading zeros removed on both sides (so `1` meets `001`), a fallback that applies to every vendor's mapped index. `checkLoanPrincipal` compares each loan's sources with the header balance. New vendor check `milliman-loan-sources`, built in `tests/run.js` (`loanSplitExport`) from the long-AF export with made-up LF lines for the sample report's four loans. `voya985AmortRows` now holds the schedule row mapping the Voya parser used inline; Voya's output is unchanged.
- Milliman detection: `looksLikeMillimanPriceFile` also accepts an RPT-985 text file (any ending, checked by `isProbablyTextFile` and its head) in a set where every other file carries a Milliman name or reads as a price file. `detectVendorKey` now checks first whether every dropped file is an RPT-985 (new helper `isLoanReport985`), before any file-name match: the report's name often holds "LOAN", which matched Alight's name pattern and opened it as an Alight file. A drop of only loan reports returns MILLIMAN when Milliman files are already loaded (`accumulatedVendorKey`), so one added later joins them, and otherwise VOYA, which sends the same report.
- Milliman: a fund that holds shares but is missing from the price file is priced from the balance report when one is loaded. `parseMillimanFileSet` now prices PF in two passes: the first totals each unpriced fund's Shr Bal Cur, then the price is the report's Total Ending Balance for that fund (codes matched uppercase, trailing asterisk dropped) divided by those shares, kept to six decimals, and the second pass fills Price and Balance before `accumulateSummaryRow`. Price-file funds still get their Balance from `millimanBalance`. A report-priced fund's Balance is instead the report's total shared out across its rows by shares, in whole cents, with the cents left over after rounding down going to the rows with the largest remainders, so the fund adds back to the report exactly; rounding each row on its own had left funds a few cents off and failed the totals check. An info note names the funds priced this way and says the totals check can't catch a wrong balance in them. Funds the report doesn't cover either keep the "left blank" warning; with no balance report loaded, that warning now adds that the report would fill them. Vendor check `milliman-price-from-balance-report`.
- Milliman: a fund with Net Cash on some PF row but zero Shr Bal Cur on every row (on real files, the loan fund, ZZ) takes Balance from Net Cash instead of shares times price, which left it at zero and failed the totals check for that fund and every source holding it. This applies only when a price file is loaded, whether or not it lists the fund. A blank Shr Bal Cur, as on a cut-off line, counts as unknown rather than zero, so a cut-off file does not take every fund from Net Cash. An info note names those funds (`cashOnlyFunds` in `parseMillimanFileSet`).
- Load times note: when reading took a second or more, it names the slowest file and its time (`measureFileRead` records `timing.slowest`).
- `Test Samples/Vendor Files/milliman/123ABC_T985 LOAN REPORT.txt`, a fictional loan report with four loans and 172 scheduled payments across eight pages. Vendor check `milliman-loan-report` drops it with the export, the price file and the balance report under real-style names. Vendor check `loan-report-985-alone` drops it by itself and expects Voya.
- Voya ADP vendor (`VOYAADP`, ticker VAD): reads the OmniPlus deconversion `_dcfile.txt` (fixed-width, plan/participant/record code in columns 1–18) through `parseVoyaAdpFileSet`, with layouts for records 000, 001, 002, 005, 010, 015, 020, 025, 030, 055 and 065 (`buildVoyaAdpLayouts`); 040–060 records without a layout are kept as raw text. Detected by file name (`_dcfile.(txt|text|dat)`, `ADPCONRPT.`) and by content (`looksLikeVoyaAdpText`).
- Voya ADP computed tabs: BAL (Fund Balance) from the 030 conversion-out lines (transaction 301, activity 027, shown positive), falling back to 010 net dollars or shares times the latest 002 price on or before the 000 control line's To Date; CONV (conversion amount per fund and source); HILN (highest 385/039 loan balance in the 12 months to the To Date); YTD (114 and 301 with activity 001 from Jan 1 of the To Date's year).
- Voya ADP Loan Header from record 015 (open loans only: status code 0 or a non-zero balance, via the new `rowFilter` spec option in `buildSheet`; Payment Frequency and Loan Status keep Voya's codes as written, with no lookup to words) and Loan Source from record 020 (Outstanding Balance = Original Loan Amount less Principal Repaid, checked against the Loan Header).
- Voya ADP totals check: the optional `ADPCONRPT` .csv (`parseVoyaAdpConversionReport`) is compared by fund and source with the BAL tab through `SUMMARY_RULES.VOYAADP`, and its fund long names fill the Fund and Source Breakdown. The report is not exported.
- `Test Samples/Vendor Files/voyaadp`: a fictional dcfile and ADPCONRPT. Vendor checks `voyaadp` and `voyaadp-dcfile-only`; the load-timing check now covers Voya ADP.
- BPAS vendor (`BPAS`, ticker BPS): reads the nine deconversion workbooks named `<plan>.<date>.<time>.<Type>.xlsx` (ParticipantHeader, ParticipantSource, ParticipantFund, ParticipantAnnualFinancial, LoanHeader, LoanFund, HistoryBaseRecord, Disbursement, AssociatedIndividual) through `parseBpasFileSet` and `BPAS_FILE_SET`. Each workbook becomes a raw tab; columns are typed by header (`BPAS_DECIMAL_HINTS`, `prepareBpasColumns`: prices to 6 places, shares to 4), Excel date serials become ISO dates, Part Id values like `900-11-1111/` become 9-digit SSNs and short zips are padded (`bpasRowFromCells`). Empty workbooks such as HistoryBaseRecord still count toward the set; the loading note says how many of the nine were read.
- BPAS computed tabs (`buildBpasComputedReports`): BAL (Fund Balance) from ParticipantFund Market Value, skipping zero balances and the LoanHeader loan fund; YTD from ParticipantAnnualFinancial's Source Id (n) / Plan Year Contribution (n) pairs for the latest plan year in the file; LOAN_HEADER from LoanHeader (open loans only, rate turned into a percent, Default Date and Deemed Amount filled for defaulted or deemed loans, Final Payoff Date from Maximum Payoff Date); LOAN_SOURCE from LoanFund (Loan Amt less Princ per fund, with a note when a loan's funds don't add up to its LoanHeader balance). `SUMMARY_RULES.BPAS` totals the BAL tab by fund; Loan Header and Loan Source export sheets via `specsBySource.BPAS`.
- `Test Samples/Vendor Files/bpas`: a fictional nine-workbook BPAS set. Vendor checks `bpas` and `bpas-no-loans`; the load-timing check now covers BPAS.
- John Hancock EHCD Template workbook (`parseJohnHancockEhcdWorkbook`): one workbook with a tab per file-set code (AC, ADMIN, AI, BD, DP, ID, IE, IW, LA, LH, LN, MV, RI, RM, VI). `parseJohnHancockSource` routes any non-Discontinuance workbook with three or more such tabs here. MV and BD are read by position from the file-set layouts; every other tab is read by header, with stacked headers of up to three rows joined (`johnHancockEhcdHeader`: a row counts as header while its first cell, the SSN column, holds a word, or, when that cell is blank, while under a quarter of its cells are numeric, so "Portion" over "1" stays a header). A header that repeats takes the spec document's name for that column (`johnHancockEhcdNameRepeats`, `johnHancockEhcdSpecNames`): IE's two "Fund" columns become Fund Name and Fund Percentage, and LH's twelve identical balance columns become Month 12 Balance to Month 1 Balance; with no spec name the repeat is numbered ("Fund 2"). Columns are dates only when the header starts or ends with "date", so Inception To Date Withdrawals is an amount; amounts are spotted by `JOHN_HANCOCK_EHCD_AMOUNTS` (adds portion, accumulator, vested, value, withdrawals). SSNs keep digits only, date cells become ISO dates, and counts such as Payments Per Year stay text exactly as written (`JOHN_HANCOCK_EHCD_COUNTS`). Blank tabs are skipped with a note, the ADMIN Total row is discarded, and the loading note lists file-set tabs the workbook doesn't have. File-name signature `/EHCD.*\.(?:xlsx|xlsm)$/i` added for John Hancock.
- John Hancock Loan Header spec now also reads the LN tab (`reports: ["LOANDET","LN"]`, `loanIdCandidates` adds Loan Number): Original Principal Balance or Original Balance, Loan Start Date, Payments per Yr or Payments Per Year, Repayment Amt or Repayment Amount, Principal Balance, Default Date or Defaulted Date, Interest Rate and Payoff Date. Loan Status is left blank because LN's Status is the participant's. `CIT_ELECTION_RULES.JOHNHANCOCK` also accepts Social Security Number and skips each election set's TOTAL line (`excludeFunds: ["TOTAL"]`); the IE tab itself keeps those lines.
- `Test Samples/Vendor Files/johnhancock/EHCD Template Test.xlsx`: a fictional EHCD Template workbook with the DU0602 File Specifications column names; its IE tab copies the real tab's look (dashed SSNs, six-word election sets ending in a TOTAL line, both percent and fund headed "Fund", TRUE/FALSE cells). Vendor check `johnhancock-ehcd`.
- `Test Samples/Vendor Files/ascensus/123456 CONVERSION FILE.xlsx`: a fictional Ascensus conversion workbook built from the tab and column names on Ascensus's screens (General Information, Fund Summary, Indicative, Money Type, Investment Elections, Market Value, Cost Record, Loan Record, Loan File, Period Payment, Model Maintenance, Legend, Available). Three people, a gain/loss plug row (888-88-8888), a loan split over two money types and a deemed loan. Vendor check `ascensus`.
- Ascensus: `specsBySource.ASCENSUS` gains a Deferrals sheet (from `DEFER`, one row per person per money type with a contribution rate above 0: Money Type, Contribution Rate) and a Prior Year sheet (from `IND`: High Comp Code/Prior Year, HC Reason/Prior Year, Prior Yr End Months of Service, PYTD Compensation). Both were left to `AUTO_SUMMARY_SPECS`, which filled Deferrals with the after-tax basis columns and Prior Year with each person's Market Value beginning balances and loan beginning balances joined by semicolons; those are balances at the start of the report period, not the prior year.
- `Test Samples/Vendor Files/alerus/`: a fictional Alerus file set built from the column names on Alerus's screens (SERVTRM PT, BALALLOC in two parts, CONTRIB, DISB, DISBSC, LOAN, LOANPMT and HILN CSVs) plus a `Participant Valuation Summary.txt` in the RPT-957 layout. Three people, the OMNI ONLINE placeholder (SSN 1), a deemed loan (status 8), a paid-off loan and a forfeiture account (999-99-9999) that is on the summary only. Vendor checks `alerus` and `alerus-summary-mismatch` (one End Bal changed by 0.10).
- Alerus: the Participant Valuation Summary's End Bal is checked against BALALLOC (`alerusSummaryTieOut`). Mkt Val is added up per 9-digit SSN and compared with each person's End Bal. A person who differs, or is on only one side, gets a counted note; a summary-only row named like a forfeiture account gets an `info` note with its amount; otherwise an `info` note says the check passed.
- One America: the `<plan> PARTICIPANT VALUATION SUMMARY.txt` file is read. It is the RPT-957 printout, so `parseOneAmericaBalanceText` now runs it through `parseVoya957Text` and builds BALANCES from the main fund rows (rows with no end balance and no allocation are left off). New columns: Status Code (from the SSN line), Fund Code and Source Code (the 2-character fund and 1-character source of the 3-character row id), and Contribution Code, Earnings Code, Payments Code and Loans Code next to Other Activity Code, each listing the code letters printed beside that column's amounts, exactly as written. Elections are keyed by person + fund + source (`buildOneAmericaElections`) and percents on the same key are added together. Plan fund and source totals come from the plan-totals rows. `parseOneAmericaFolderSource` takes the new name (`oneAmericaReportNamePattern`) and holds `<plan> PLAN DATA.txt` and `<plan> PLAN RECORD KEY.txt` with a counted "Held for reference" note; neither is read yet. The vendor signature for One America knows all three names. New fictional sample `Test Samples/Vendor Files/oneamerica/100200 PARTICIPANT VALUATION SUMMARY.txt` and vendor check `oneamerica-summary`.

### Changed
- Separate-file export names and formats now match the upload system. The case number is written with its spaces collapsed to one underscore (`670024    00001` becomes `670024_00001`).
  - CIT Balances is saved as fixed-width text `CIT_BALANCE_<case>_Standard.txt` (`sheetAsFixedWidthText`, `CIT_BALANCE_TEXT_WIDTHS`). Columns are padded or cut to 15, 4, 11, 30, 30 and 14 characters, with no separator. Amounts are left-aligned with two decimals. The header line is kept and is cut to the same widths.
  - Loan Header and Loan Source are saved as `CITS Loan Header <case>.txt` and `CITS Loan Source <case>.txt` (still pipe-delimited).
  - CONV FILE is now saved as pipe-delimited text `CONV_FILE_<case>.txt` instead of a workbook. Split tabs keep their type: `CONV_FILE_<case>_Mapping.txt`, `CONV_FILE_<case>_TIK.txt`.
  - CIT Elections is saved as pipe-delimited text `TOELECTIONS - <case>.txt`.
  - `PIPE_TEXT_SHEETS` is replaced by `pipeTextFileName`, which returns the text file name for a sheet or nothing when it stays a workbook.
- CIT Balances has a new Region column after Case Number: `TDA` when the case number starts with T, otherwise `CORP`. The sheet is now Case Number, Region, SSN, Source ID, Fund ID, Amount (`buildCITBalancesSheet`).
- CIT Elections is restructured to Social Security Number, Fund, Source, Percentage, Default Indicator, with `N` in Default Indicator on every row. The Case Number column is dropped (`buildCITElectionsSheet`).
- Vendor checks: `folder-save.js` looks for the new loan file names. Known-good copies re-recorded for every case with CIT Balances or CIT Elections, plus `oneamerica-final` and `oneamerica-summary` for the earlier One America change.
- `Test Samples/Vendor Files/oneamerica/A12345PV.TXT` rewritten in the real RPT-957 layout (page and column headings, `yyyy/mm/dd` dates, totals, investments, sources, plan totals and participant counts) with the same participant and amounts. The six-line stand-in it replaced had none of the printout's structure, so once `parseOneAmericaBalanceText` moved to `parseVoya957Text` it read no fund rows and the `oneamerica` check lost every tab but the loan ones. `oneamerica` re-recorded: amounts are unchanged; the name now prints `DOE, JOHN` and the fund `TARGET FUND`, as the printout writes them.
- Excel worksheets are read by scanning the sheet text with patterns (`parseWorksheetRows`, new helpers `decodeXmlText` and `readXmlAttribute`) instead of building a `DOMParser` document. Output is the same. A sheet formatted far below its data (200,000 styled empty rows in a 2.3 MB workbook) went from about 8 s to under 1 s per read. Applies to every vendor read through `readFirstSheetRows`, including the Milliman price file, which is read once to recognise it and again to parse it.
- Milliman export reading pauses for the screen by elapsed time (every 200 ms) rather than every 500 lines, because a browser tab in the background stretches each pause to about a second.
- Discarded lines count: a note marked `info: true` is still listed with the other notes but is no longer counted, so it cannot turn the count red by itself (`renderDiscardReasons`). `buildVoya985ReconMessages` now returns ready-made note objects and marks its two good-news notes that way ("N loan(s) read" and "check passed"); a missing TOTAL line or a schedule that does not add up still counts. Applies to the RPT-985 loan report under both Voya and Milliman.
- Centralized interface typography on the embedded IBM Plex Sans and IBM Plex Mono fonts. The responsive case title, section headings, labels and captions share a scale tied to the saved text-size preference.
- Redesigned all ten workspace and case-tool icons. Removed the Merger compare rail command. Dropping a merger compare PDF still opens its reader.
- Vendor summary builders resolve report columns once per layout. Collapsed vendor summary and balance previews serialize only the visible rows and retain full row counts. The Milliman reader skips redundant blank-field formatting and full-width record checks. Empower yields during long extracts. Both formats report per-import identification, reading, parsing and preview times.
- Collapsed supporting-sheet previews parse only the header and ten rows of generated worksheet XML. The manifest supplies the full row count, and expanded previews and exports still read all rows. Principal format detection inflates only the workbook directory and relationships.
- Replaced the overview's book illustration with an inline engraved pattern and added the available worksheet count to the case header.
- Milliman now reads as a file set (`CONFIG.MILLIMAN.customFolderParser`): every dropped export file is read, where before only the first was, and files dropped later are added to the ones already loaded. Pasted text is unchanged.
- Retired training files (the Data Parser App walkthroughs and the Main File operator guide) moved to `Archive/Old Training`.
- Faster loading of large files. The on-screen preview (`renderReportBlocks`) called `buildWorkbookFiles` and built every export sheet, then kept only the supporting sheets. `buildWorkbookFiles` takes a fifth argument, `supportingOnly`, which leaves out the raw report sheets and the Title Page (`buildReferenceContentsSheet`); the preview passes it and the export does not, so the exported workbook is unchanged. `trimValue` uses `trim()` in place of a regular expression. On a generated 12.7 MB Milliman export the load went from about 3.9 s to about 2.7 s, and on a 45 MB one from 15.7 s to 9.4 s. The same saving applies to Show All, How it's read and loading a mapping file, which redraw the preview.
- 957 Prior Year (`CONFIG.RPT957`) takes the RPT-957 as plain text as well as PDF, whatever the file is called. `looks957PdfSet` is now `looks957ReportSet`: a PDF is still checked through `extract957PdfText`, and any other file that passes `isProbablyTextFile` is checked by its first 262,144 bytes (`readFileHead`) against `looksLikeVoya957Text`. Milliman sends the report with a `.t957` ending, which no rule knew, so the drop ended in "Could not tell which vendor these file(s) came from". The check runs last in `detectVendorKey`, so 957 text named `.txt`, `.prn` or `.rpt` still goes to Voya or Ameritas as before. The source gets `fileAccept: ".pdf,.txt,.text,.prn,.rpt,.t957"` and its card note and help text mention text files. New made-up sample `Test Samples/Vendor Files/milliman/123ABC-PARTVAL.t957` and vendor check `milliman-957-t957`.
- Export to a chosen folder writes its files side by side. `saveBlobs` wrote them one at a time and waited for each to close; on Windows the browser hands every file to the system's security check as it closes, so those waits stacked up, once per file. The folder writes now run together (`Promise.all`), and `saveExportFiles` takes a progress callback that `completeExportDownload` uses to show "3 of 6 files saved so far..." in place of a fixed "Saving...". Downloads are unchanged, and so are the exported workbooks. New workspace check `tests/folder-save.js` saves to a stand-in folder where each file is slow to close and fails if the files are written one after another, if any is missing, or if the count is not shown.
- Plan Review Document: the DC Summary leaves off the fields the team does not use. `planDocsDcLeftOut` checks each row's field name against `PLANDOCS_DC_LEFT_OUT` after lower-casing it and dropping bracketed text, dashes and punctuation, and `planDocsReadDcSummary` skips a match and does not count it as accepted. Left off: Current Document Type, Plan Number, Plan Year, Limitation Year, Effective Date - Startup Plans, Effective Date - Existing Plans, Date of Incorporation, Number of Employees, Grandfathered Plan, Plan Administrator, Waiver of Eligibility Requirements, Service with Unrelated Predecessor Employers, Key, Compensation Determination Period, Compensation for Initial Year of Participation, Compensation Dollar Limitation, Deemed Section 125 Compensation, Compensation is excluded unless below is selected, Compensation Exclusions, Post-Severance Compensation Exclusions, Elective Deferrals, Effective Date for Elective Deferrals, Irregular Pay, Age 50 Catch-up Contributions, Higher Catch-Up limit applies, Coverage for New Employees, Permissible Withdrawals under EACA and under QACA, QACA Default Elective Deferral Percentage, Minimum Loan Amount, Coronavirus-Related Loan Relief, a field named exactly Effective Date, and the row with no field name whose answer begins "Are there different terms and conditions". Roth 401(k) Deferrals, Effective Date with Transamerica, both escalation rows and Contribution types in the plan stay. The Onboarding Package path is unchanged. The practice PRD (`make-practice-prd.py`) gained made-up rows for these fields, and new workspace check `tests/prd-summary.js` fails if any of them comes back or the vesting rows change.
- Milliman: balances come from the PF record's new `Balance` column, not Net Cash (`SUMMARY_RULES.MILLIMAN.amountHeaders`). This feeds the Fund and Source Breakdown, Balance Export, CONV FILE, Roth Basis and the balance report check. Net Cash is still shown on the PF sheet as the vendor sent it. `parseMillimanBalanceReport` and the file outline's balance comparison (`outlineMillimanBalanceCheck`) now include `Balance`. PF rows are added to the summary after prices are applied, in one pass at the end of `parseMillimanFileSet`.
- Alerus: the Participant Valuation Summary is read, not just held. It is the same RPT-957 printout Milliman sends, so `parseAlerusFileSet` passes it to `parse957PriorYearSource` and puts its rows on a `PRIORYR` tab ("957 Prior Year Balances"), with the 957's own notes. It is taken as a PDF or a text file (`ALERUS_SUMMARY_PATTERN` and the Alerus file-name signature now end `\.(?:pdf|txt)$`; `fileAccept` adds `.txt`).
- RPT-957 reader: `parseVoya957Text` keeps the code letter of every amount by column (`row.codes`, with `contrib`, `earnings`, `payments`, `loans` and `other` lists, each letter once), in place of the Other-only `otherCodes`. `VOYA_957_STATUS_RE` captures the status code and participants carry `statusCode`. Plan-totals rows go to their own `planRows` list. Voya, Milliman, Alerus and Ameritas output is unchanged.

### Fixed
- Milliman: a full set dropped together (EXPORT, price file, QACCT balance report, RPT-985 loan report and the `.T957` 957 report) came up "Vendor Not Recognized". The 957 is its own source, so the set looked like two vendors. `looksLikeMillimanPriceFile` now accepts a 957 text file next to Milliman-named files the way it accepts the 985 (new `isReport957Text`), and `detectVendorKey` keeps a 957 added to a loaded Milliman case with it. `parseMillimanFileSet` reads the 957 through `parse957PriorYearSource` into a `PRIORYR` tab ("957 Prior Year Balances") in the Milliman workbook, with the same rows and notes as 957 mode. `CONFIG.MILLIMAN.autoSummaryReports` is set to the reports before `PRIORYR`, so the 957's Net Roth column stays out of the Roth Basis sheet. A 957 dropped alone still opens in 957 mode. The 957's "End Bal is as of" and "check passed" notes are now `info`, so they no longer count toward the Discarded lines badge, in either mode. New vendor check `milliman-full-set-with-957`.
- Milliman: AF (Annual Financials) amounts 17 to 22 were read one or more characters off on newer exports. Their AF lines run to 1,283 characters, against 376 in the 7.5 layout, and from position 299 each amount has one extra character in front of it: usually blank, sometimes a letter such as "A". The 7.5 layout has no room for it, so the Roth IRA Recharacterized field read the extra character with the digits, and each later field straddled two numbers, raising a warning on every line. `parseMillimanFileSet` now reads an AF line longer than the layout with `millimanLongAfFields`, which skips that character and moves each amount from position 299 on over by one more (300, 314, 328, 342, 356, 370). Lines that fit the 7.5 layout read as before. What the letter means is not known; it is dropped. The rest of the long line, past position 382, is still not read, because the field names for it are not known; an `info` note says how many AF lines run long and where reading stops. The field names for amounts 17 to 22 are still the 7.5 names and are not confirmed for the longer line. Vendor checks `milliman-loan-report` and `milliman-price-file-any-name` now build their AF lines the newer way (helper `longAfExport` in `tests/run.js`, with an "A" on the first line), with unchanged results; new check `milliman-af-long-amounts` puts different amounts in the six moved spots.
- Plan Review Document: the vesting schedule came out as two long rows of text when the "Employer Contribution / Vesting Schedule Option" line was bold. A bold line starts a new block, so the grid of numbered schedules and the contribution types landed in separate blocks: the first had no contribution types and the second was not treated as vesting, and both fell through to the generic row that joins every line. `planDocsReadDcSummary` now keeps the schedules it has read in one object and passes it to `planDocsDcBlockRows` and `planDocsDcVesting`, and any block whose field contains "vesting schedule" goes to the vesting reader. The result is one row per contribution type with an option number, as "Option 6: 0% / 20% / 40% / 60% / 80% / 100%". A fill-in left empty in a chosen schedule shows as "blank" so the years stay in place. The grid by itself gives no row, and an option list with no numbers filled in gives one row saying so. The practice PRD now has the bold option line and eight schedules, as the real document does.
- Empower: Loan Source amounts did not always add up to the Loan Header's OUTSTANDING PRINCIPAL. Each source is the principal times its LOMNTY SPLIT PERCENT, rounded to cents by itself (`loanSplitAmount` in `computeDerivedValue`), and nothing brought the pieces back to the principal. A loan split three ways at 33.33 came up short by 0.01 percent of the loan, which is 2.00 on a 20,000.00 loan. `buildSheet` now takes a spec option, `matchLoanPrincipal`, naming the amount column. After the rows are built it groups them by loan Index, compares their total with the header principal in whole cents, and shares any gap evenly across that loan's sources, handing leftover cents to the first rows one at a time. Each changed row is copied to the `Loan Source Check` sheet with the amount added or taken off in an Adjusted To Match Loan Header column; Loan Source carries the adjusted amounts and no extra column. The check sheet appears only when at least one row was changed, so a file whose splits already add up exports exactly as before. Source rows with no matching loan are left alone. Only the Empower Loan Source spec uses the option; every other vendor's source amounts come from the vendor's own file, or are already forced to add up (Paychex, and Alight when a person has several loans in one fund). Vendor check `empower-loan-splits-off` covers a loan that comes up short and one that runs over.
- Milliman: the 33 nine-character date fields on the CM, LH, PH, PS, SV and IC records lost their last digit when the file wrote eight digits followed by a blank instead of a `+` or `-`. They used `trimLastChar`, which drops the last character after trimming, so `20240131 ` became `2024013` and was flagged as `type_mismatch_date`. They now use `trailingSignChar`, which only drops a trailing `+` or `-`. Vendor check `milliman-dates-without-sign` covers it with a generated variant of the fictional export.
- Milliman: every line of a real export was flagged `short_record`, because Milliman drops the blanks at the end of each line and leaves a plus sign blank, so lines stop before the layout's full length. Milliman now uses its own check (`noteMillimanCutOffRecord`) in place of the shared `noteFolderShortRecord`: a line counts as cut off only when it stops partway through the digits of a number or date field, which a complete line never does because those are written at full width. Known limit: a chopped line that happens to end inside a text field is not flagged. Other vendors are unchanged. Vendor checks `milliman-end-blanks-dropped` (no warnings expected) and `broken-cut-off-milliman` (warnings expected) cover it with generated variants of the fictional export.
- Milliman: a real export dropped together with a price file came back as "Vendor Not Recognized". A real export is known only by its file name, because its AF lines run past the layout and `looksLikeMillimanText` turns it down. The price file's name matches no vendor pattern, so `detectVendorKey` gave up on the name check, and `looksLikeMillimanPriceFile` only accepted a price file dropped alone. It now accepts any set where every file either carries a Milliman name or reads as a price file (OMNI INV and PRICE columns), with at least one price file in it. Vendor check `milliman-price-file-any-name` covers it with the fictional export renamed with a `.TXT` ending and its AF lines padded past the layout, and the price file under a name with no pattern.
- RPT-985 reader: a loan summary line with a blank payroll code was not read, so the loan came out with no amounts, balance, issue date or rate. Milliman leaves that column empty. The payroll code group in `VOYA_985_SUM_RE` is now optional. Lines that carry a payroll code read as before.
- RPT-957 reader: Milliman prints two more tables under each activity table, for every person and again in the plan totals (`* * * * *   UNIT/SHARE   * * * * *` and `* * * * *   COST/UNIV/RESERVED/PENDED CASH   * * * * *`). Their rows repeat the fund description and 3-character id, so `parseVoya957Text` read them as activity rows: each person came out with three times the rows, and share counts and cost were added into Beg Bal, Contrib and Other. A `sideTable` flag now turns on at either header and stays on across page breaks until the next activity header or the next SSN line. It is tested after the participant counts block, so the counts that follow the last cost table are still read. Reports without these tables (Voya, Ameritas) read exactly as before.
- RPT-957 reader: an end balance wide enough to print touching the code letter of the amount before it (`1,050.88 X96,364.24`) was dropped, so a plan `** TOTAL` line could read as 0 and fail the tie-out. `voya957MoneyTokens` now takes the letter off the front of a token when the token before it on the line is an amount ending within 3 characters.
- Export: when a save folder was chosen but the browser refused write access, the files went to Downloads and the dialog only said "sent to Downloads". It now says the browser did not allow saving to that folder and that the files went to Downloads instead.
- Excel TRUE/FALSE cells came through as 1 and 0. `parseWorksheetRows` now reads a boolean cell (`t="b"`) as TRUE or FALSE, the way Excel shows it. Applies to every vendor read from a workbook.
- Ascensus: the SSN column was blank on Balance Export, CIT Balances and CIT Elections. `SUMMARY_RULES.ASCENSUS`, `CIT_BALANCE_RULES.ASCENSUS` and `CIT_ELECTION_RULES.ASCENSUS` looked for a header named SSN, but the Market Value and Investment Elections tabs call it Social Security Number. All three now accept either.
- Alerus Loan Header: Payment Frequency and Loan Status came from the `PMT FREQ Description` and `STATUS Description` columns, so they showed words, not the vendor's codes. `buildAlerusLoanReports` now writes PMT FREQ and STATUS exactly as Alerus sent them. A loan counts as deemed when its STATUS, without leading zeros, is one of `ALERUS_DEEMED_STATUSES` (3, 8, A, B, C); only then are Default Date and the deemed amount filled.
- Alerus: a Participant Valuation Summary dropped after the CSVs were loaded was taken as another vendor (Ameritas). `detectVendorKey` now keeps a file added to a loaded Alerus case with it when every new file is a 957 report or matches `ALERUS_SUMMARY_PATTERN`.
- One America's `<plan> PARTICIPANT VALUATION SUMMARY.txt` matched both the One America and the Ameritas file-name rules, so `detectVendorKey` gave up on names and read it as Voya. The first Ameritas rule now leaves that name out.

### Documentation
- Walkthrough video re-cut to 5:09 with vendor additions, How it's read, export folder and separate-files options, and Merger compare. Phone encode at CRF 30. Email encode at 1280x720, CRF 31, `-tune stillimage` (6.8 MB), used in `Send to Work/`.

## [1.0.0] - 2026-11-16

Workbook Studio becomes the single supported app. Commit `189a226`.

### Added
- Merger compare reader (reader v1): toolbar button and drop handler for merger compare PDFs. Text extracted client-side with pdf.js 3.11.174 (cdnjs, unpkg fallback); no upload. Tabs: Summary, Source mapping, All checked items, Check these, Check this file (diagnostic report with no plan data). Excel export with Plan Provisions, Source Mapping, All Checked Items and Check These sheets.
- Plan documents source (`PLAN DOCUMENTS`): reads the Onboarding Package (.xlsx), Plan Review Document (.docx), Submission Package and Merger Comparison PDF. Outputs `PLANFACTS`, `SRCMAP`, `PROVISIONS`, `MERGERCMP`, `CHECKLIST` and `SUBPACK`.
- OneAmerica `G#####.FINAL.xlsx` workbook support: Part Header, Contract Term, Loan Header and Loan Fund tabs. Warning when loan fund source balances do not sum to the Loan Header balance.
- Report layout view: How it's read / Show data toggle per report, listing start position, length and an example value for every field.
- `Workbook Studio - Demo.html`, built by `tools/build-demo.cjs` with the fictional Fidelity special rollover sample preloaded.
- `tests/`: Playwright vendor regression suite. Runs every fictional sample in `Test Samples/Vendor Files` through the app and diffs each exported sheet against `tests/expected`. `npm test` to run, `npm run test:update` to re-baseline.
- `.gitattributes` disables line-ending conversion so fixed-width samples stay byte-exact.

### Changed
- `Workbook Studio.html` at the project root is the only app. Changes are made there directly; `sync-from-app.cjs` is retired.

### Removed
- `Data Parser App.html` and the Workbook Studio build pieces (`Microsoft Concepts/`, Focus variants) moved to `Archive/`.

## [0.11.0] - 2026-11-16

Commits `4485c09`, `8a2e320`.

### Added
- Export option to save each app-built sheet (breakdown, Balance Export, CONV FILE, basis, elections, loan reports) as its own workbook alongside the full workbook. Default on.
- Export to a chosen folder via the File System Access API. The folder handle is remembered between sessions; falls back to Downloads.
- Alerus Loan Header and Loan Source reports.
- Ameritas Loan Header and Loan Source reports; Ameritas allocation file parsing.
- Workbook Studio (Microsoft-style ribbon concept) with Demo and Focus variants, and `sync-from-app.cjs` to rebuild all four from `Data Parser App.html`.

## [0.10.0] - 2026-11-09

Commit `c6576f7`.

### Added
- Alerus service termination CSVs, including SERVTERM, LOAN and LOANPMT file names. Skips the title row, parses comma-grouped amounts as numbers, restores leading zeros on SSN and ZIP, blanks `00/00/00` dates, adds code descriptions from the vendor legend, and drops the SSN 1 placeholder account.

### Fixed
- Alight individual per-record files.
- Roth basis for vendors that supply their own basis figures.

## [0.9.0] - 2026-11-06

Commit `1c0660c`.

### Added
- Vendor-neutral `957 PRIOR YEAR` source: reads the RPT-957 Participant Valuation Summary PDF, one row per participant with year totals, auto-detected from the PDF, with a plan-total tie-out check.
- 957 parser captures NET ROTH.
- Roth rollover split in Roth Basis.
- Per-source opt-out of auto-added summary tabs.

### Changed
- Roth Basis part 1 and Fund and Source Breakdown layout.

## [0.8.0] - 2026-11-02

Commits `93694e4`, `2c08019`, `2adbdd9` (2026-11-03).

### Added
- Empower Roth Basis output.
- Multi-file vendors keep earlier files when more are added; the file card accepts dropped files.
- Preview includes export-only sheets (breakdown, Balance Export, CONV FILE, basis, elections) and refreshes after a mapping upload.

### Changed
- Empower BALANC and ALLOC fund codes drop the appended qual digit (`IA55R61` to `IA55R6`). The summary code cleaner strips only a space-separated qual, so the s- file, Balance Export, CONV and breakdown share codes.
- Fund and Source Breakdown shows source and fund side by side; transfer-in-kind funds get their own table.
- Paychex loan report deduplicated per participant and loan number. Loan Source dollars come from the loan report, split by LOAN-line proportions. LOAN excluded from the wire total.
- Report tabs restored and wrap; breakdown section open by default; taller fund list in the CONV dialog.

### Removed
- Retired Console app and per-vendor parser files.

## [0.7.0] - 2026-10-29

Commits `a9584a4` (2026-10-28), `9cb13e1`, `b1b973e`, `24a9eef`, `fa82028`.

### Added
- Conversion type prompt on export: Cash, Mapping, Transfer in kind, or mixed. Mixed adds per-type Balance Export and CONV FILE tabs; TIK sets Re-Reg to Y.
- Split funds: one CONV row per Fund Mapping row. Amount is fund total times split percent, with rounding remainder on the last row. TA code and Re Reg taken per row.
- `.xls` mapping workbooks, including the Accounting-format check.
- TR Ref No (Fund Mapping column G) validated as `YYYYMMDD` plus 6 alphanumerics and copied into the CONV Ref Number column.
- Source I read from the Rollover row of the optional `SOURCE_I` table on the source mapping tab, with warnings when missing, ambiguous or non-numeric.
- Principal NQ outputs and tab-name detection; John Hancock CIT Elections tabs kept.

### Changed
- Mapping tabs matched case- and spacing-insensitively (Source Map/Mapping, Fund Map/Mapping).
- Mapping validation checks data, not headers. Header mismatches are warnings. Only uppercase `CIT` rows count; dashes are blanks.
- Source rules: K numeric only, M 1 to 8. Fund rules: C splits sum to 1 per fund, D Y/N follows C, E sums to F, G flagged in Accounting format, T is Y/N/Yes/No.
- Fund Mapping tab selection prefers the plain tab (or main/original/full/master/all) over variants such as "Fund Mapping TIK"; ties go to the tab with the most rows; the chosen tab is reported.
- Fund Mapping rows count whenever a prior fund code is present. A dash prior fund code marks a new fund and is skipped.
- A fund missing from Fund Mapping fails reconciliation instead of defaulting to cash.
- Select funds lists TIK funds first, flags unmapped funds, and disables Continue until every fund is picked.
- Split funds no longer reported as duplicates or ambiguous.

### Fixed
- Paychex 957 detail labels: first two characters Fund ID, last character Source ID.
- Voya, Ameritas, Alight and Paychex parsing fixes.

## [0.6.0] - 2026-10-23

Commit `94e72ab`.

### Added
- Alight deconversion text files (per record type or a combined `Records.txt`) with the Data Dictionary workbook. Lines sorted by embedded record tag; codes named from the dictionary; signed amounts and implied decimals decoded; filler dates blank; repeating slots expanded to rows; Dictionary Check tab compares expected counts.

## [0.5.1] - 2026-10-19

Commits `3c5daa6`, `df69819`.

### Changed
- Fidelity lists unknown record codes with file and line numbers. Paychex and OneAmerica name skipped files and describe the non-data lines.

### Fixed
- Title Page blank cells were written as empty strings, which blocked headings from overflowing into the next column in Excel.

## [0.5.0] - 2026-10-17

Commits `a231778`, `4bfa5af`, `0a1adcb`.

### Added
- Data Parser App with a Title Page contents tab and formatted reports.
- Fidelity PS86 summary by source beside the totals.

### Changed
- Case number and plan name required to export.
- Case number format: T plans 6 digits + 2 spaces, others 5 digits + 3 spaces; case numbers starting with 67 accepted (6 digits, 4 spaces, 5 digits).
- Export file name keeps case spacing and drops the "- RAW" tag; export preview shows the file name once.

## [0.4.0] - 2026-10-16

Commits `3959bf8` (2026-10-15), `006a9b2`, `fde41bd`.

### Added
- Data Parser Console app files.
- Ascensus derived ROTH report and Roth Basis export sheet: SSN, Roth Tax-Free Contribution Basis and Roth Hardship Basis (ROTH Ctbns less Withdrawals), Pre-Tax Hardship Available Amount, first Roth contribution year. Plug SSNs and all-zero participants skipped.
- Fidelity Special Rollover Breakout tab (SSN, Non-Roth, Roth, First Roth Year, Basis) when the balance file holds PS86; the source holding PS86 is treated as Roth.
- Mock Fidelity file covering the rollover cases.

### Changed
- Fidelity fund PS86 excluded from balance totals, Fund and Source Breakdown, CONV FILE and Balance Export.
- Roth Basis shows only the first Roth contribution year.
- Special Rollover Breakout basis column uses Roth Gross.
- Auto Deferrals sheet ignores "Hardship Available" columns.

## [0.3.1] - 2026-08-16

Commit `c66ce9d`.

### Changed
- v2/v3 UI polish passes (steel theme cleanup); vendor layout screenshots and standalone mocks added as references.

## [0.3.0] - 2026-08-14

Commits `38da0da`, `b0464ee`, `6204eea`, `3f1230b`.

### Added
- American Funds on the shared ZTR051 transmission spec: all nine 750-byte records, implied 2-decimal numerics with overpunch signs, `YYYYMMDD` dates, derived Calculated Hardship Basis column. Plan Service Termination summary PDF via the participant summary parser with a money-type label map.
- T985 report; Voya/OMNI package with cross-drop file accumulation; TIAA's seven DCNV CSVs; John Hancock discontinuance workbook and its ten per-report CSV delivery.
- Principal dual-flavor workbook parser: RIS Contract Terms ePackage (15 participant tabs) and nonqualified De-conversion file (5 core tabs), flavor detected from tab names.
- Field guide page.

### Changed
- Main file renamed to `Vendor Data Parser.html`.
- Empower loan record key renamed `LOANS` to `LOAN`.

### Fixed
- Fixed-width layouts rebuilt from vendor spec sheets so every vendor covers its full record width.
  - Empower: 18 reports / 433 fields, LONBAL and VEST added, PARTS 9 to 47 fields, four lengths corrected.
  - ADP: PH 24 to 90 fields, PF 10 to 14, IN 13 to 28, LH 15 to 24, LF 8 to 11. Sign columns kept, so negative balances no longer read as positive.
  - Nationwide: 18 fields added to PT, 3 loan flags to LN, 1 field to PR, one MT length corrected. Newport verified unchanged.
- Ascensus header aliases so "Social Security Number" anchors tabs.
- Ascensus filename rule tightened so "Deconversion File" no longer matches Principal.

## [0.2.0] - 2026-07-07

Commits `3a34c42`, `1586478`.

### Added
- Workbook Console workspace under version control.

### Removed
- Manual app-version snapshots (preserved in the initial commit).

## [0.1.0] - 2026-06

Reconstructed from the `archive/app-versions` snapshots in the initial commit. Each entry is the change a "before-..." snapshot was taken for. Dates are approximate.

### Added
- Export template shape and XML workbook format (2026-06-10).
- Mapping template validator, source mapping surface validation, and `.xlsm` mapping files (2026-06-10).
- Fidelity summary tabs, one row per SSN (2026-06-18).
- Loan source record lines and loan source SSN (2026-06-18).
- Newport, Empower and ADP summary additions; vendor summary tabs (2026-06-19).
- Vendor file picker mode (2026-06-19).

### Changed
- Report row layout and report width autofit (2026-06-10).
- Export uses the current plan name; mapping upload made optional in the UI (2026-06-10).

### Fixed
- Fidelity record resolver regression (2026-06-10).
