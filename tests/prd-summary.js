const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const XLSX = require("xlsx");

// The DC Summary from a Plan Review Document: the vesting choices are read and the fields the team left off stay off.
module.exports = async function checkPrdSummary(browser, root) {
  const page = await browser.newPage({ acceptDownloads: true });
  try {
    await page.goto(pathToFileURL(path.join(root, "Workbook Studio.html")).href);
    await page.fill("#caseNumberInput", "AB1234567890");
    await page.fill("#planNameInput", "Test Plan");
    await page.setInputFiles("#fileInput", path.join(root, "Test Samples/Plan Review Documents/Practice PRD.docx"));
    await page.waitForFunction(() => document.getElementById("loadingBox").getAttribute("data-loading-state") === "complete");
    await page.$eval("#exportWorkbookBtn", (b) => b.click());
    await page.waitForTimeout(300);
    if (await page.$("#dpcConvDialog[open]")) {
      await page.click("#dpcConvDialog [data-cv=skip]");
    }
    await page.waitForSelector("#dpcExportDialog[open]");
    await page.uncheck("#dpcExportSeparate");
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.click((await page.isDisabled("#dpcExportConfirm")) ? "#dpcExportOverride" : "#dpcExportConfirm")
    ]);
    const workbook = XLSX.read(fs.readFileSync(await download.path()), { type: "buffer" });
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets.DCSUMMARY, { header: 1, defval: "" }).slice(1);
    const fields = rows.map((row) => row[1]);
    const answer = (field) => (rows.find((row) => row[1] === field) || [])[2];

    // The number beside each contribution type picks one of the numbered schedules in the grid above it.
    assert.deepEqual(rows.filter((row) => /vesting schedule/i.test(row[1])).map((row) => [row[1], row[2]]), [
      ["Vesting schedule - Matching Contribution #1", "Option 6: 0% / 20% / 40% / 60% / 80% / 100%"],
      ["Vesting schedule - Nonelective Contribution", "Option 5: 20% / 40% / 60% / 80% / 100% / 100%"],
      ["Vesting schedule - Other: Prior QNEC", "Option 1: 100% immediate"]
    ]);

    const leftOut = ["Current Document Type", "Plan Number", "Plan Year", "Limitation Year", "Effective Date - Existing Plans",
      "Plan Administrator", "Waiver of Eligibility Requirements (Open Enrollment)", "Service with Unrelated Predecessor Employers",
      "Compensation Determination Period", "Compensation for Initial Year of Participation", "Compensation Dollar Limitation",
      "Deemed Section 125 Compensation", "Compensation Exclusions", "Post-Severance Compensation Exclusions",
      "Elective Deferrals (Pre-tax)", "Effective Date for Elective Deferrals", "Irregular Pay", "Age 50 Catch-up Contributions",
      "Higher Catch-Up limit applies", "Coverage for New Employees", "Permissible Withdrawals under EACA",
      "QACA Default Elective Deferral Percentage", "Permissible Withdrawals under QACA", "Minimum Loan Amount",
      "Coronavirus-Related Loan Relief", "Effective Date", ""];
    assert.deepEqual(leftOut.filter((field) => fields.includes(field)), [], "These fields should be left off the DC Summary.");

    assert.equal(answer("Effective Date with Transamerica"), "1/1/2027");
    assert.equal(answer("Roth 401(k) Deferrals"), "Yes");
    assert.match(answer("Escalation in Automatic Percentage for ACA or EACA"), /^Annual increase/);
    assert.equal(answer("Escalation in Qualified Percentage for QACA"), "N/A - the plan is not a QACA");
    assert.match(answer("Contribution types in the plan"), /^Elective Deferrals \(Active\)/);
    assert.equal(rows.length, 32, "The practice PRD should give 32 DC Summary rows. Fields: " + fields.join(", "));
  } finally {
    await page.close();
  }
};
