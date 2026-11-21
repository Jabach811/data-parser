const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

module.exports = async function checkCaseOverview(browser, root) {
  const page = await browser.newPage({ acceptDownloads: true });
  try {
    await page.goto(pathToFileURL(path.join(root, "Workbook Studio.html")).href);
    const saveSummary = page.locator("#case-save-summary");
    assert(await saveSummary.isHidden());
    await page.fill("#planNameInput", "Practice handoff");
    await page.setInputFiles("#fileInput", path.join(root, "Test Samples/Vendor Files/fidelity/FIDELITY_special_rollover_mock.txt"));
    await saveSummary.waitFor({ state: "visible" });
    await page.locator(".case-nav [data-ms-target=mapping]").click();
    // Supply a corrupt workbook in memory so this test does not rely on a local mapping-file collection.
    await page.setInputFiles("#mappingFileInput", { name: "broken.xlsx", mimeType: "application/octet-stream", buffer: Buffer.from("invalid workbook") });
    await page.locator("#mappingValidationPanel .mp-header-status", { hasText: "Not Validated" }).waitFor();
    await page.locator(".case-nav [data-ms-target=overview]").click();
    assert.equal(await page.locator("#case-overview-title").innerText(), "Practice handoff");
    const decision = page.locator(".case-review-item", { hasText: "Mapping review" });
    assert.match(await decision.innerText(), /mapping invalid/i);
    const [download] = await Promise.all([page.waitForEvent("download"), saveSummary.click()]);
    const text = await fs.readFile(await download.path(), "utf8");
    assert.match(text, /Plan: Practice handoff/);
    assert.match(text, /Grand total: 27,560\.85/);
    assert.match(text, /Mapping: Mapping invalid/i);
    assert.match(text, /77 - Balances/);
    assert.doesNotMatch(text, /310000001/);
  } finally {
    await page.close();
  }
};
