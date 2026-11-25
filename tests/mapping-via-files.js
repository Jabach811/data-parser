const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const XLSX = require("xlsx");

// Add files routes an Onboarding Package to Plan Documents and a mapping workbook
// to the mapping slot while keeping the loaded vendor reports.
module.exports = async function checkMappingViaFiles(browser, root) {
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet([["Filter", "Prior Source Code"], ["CIT", "A"]]), "Source Mapping");
  const mapping = { name: "mapping.xlsx", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", buffer: XLSX.write(book, { type: "buffer", bookType: "xlsx" }) };
  const page = await browser.newPage();
  try {
    const app = pathToFileURL(path.join(root, "Workbook Studio.html")).href;
    await page.goto(app);
    const onboarding = "Practice Onboarding Package.xlsx";
    await page.setInputFiles("#fileInput", path.join(root, "Test Samples/Plan Review Documents", onboarding));
    await page.waitForFunction((name) => {
      return document.getElementById("loadingBox").dataset.loadingState === "complete" ||
        document.getElementById("dpcMappingFileState").textContent.includes(name);
    }, onboarding);
    assert.doesNotMatch(await page.textContent("#dpcMappingFileState"), /Practice Onboarding Package/, "The Onboarding Package belongs in Plan Documents.");
    assert.match(await page.textContent("#reportOutputs"), /DC Summary/);
    assert.match(await page.textContent("#reportOutputs"), /Harbor View Practice Group 401\(k\) Plan/);

    await page.goto(app);
    await page.setInputFiles("#fileInput", path.join(root, "Test Samples/Vendor Files/fidelity/FIDELITY_special_rollover_mock.txt"));
    await page.waitForSelector('#loadingBox[data-loading-state="complete"]', { state: "attached" });
    const reports = await page.locator("#reportOutputs table").count();
    assert(reports > 0, "the vendor file should give reports");
    await page.setInputFiles("#fileInput", mapping);
    await page.waitForFunction(() => /mapping\.xlsx/.test(document.getElementById("dpcMappingFileState").textContent));
    await page.waitForFunction(() => !document.getElementById("mappingImportBtn").classList.contains("is-validating"));
    assert.equal((await page.textContent("#errorText")).trim(), "");
    assert.equal(await page.$eval("#loadingBox", (n) => n.dataset.loadingState), "complete");
    assert.equal(await page.locator("#reportOutputs table").count(), reports);
    assert.doesNotMatch(await page.textContent("#mappingImportBtn strong"), /Upload Mapping File/);
  } finally {
    await page.close();
  }
};
