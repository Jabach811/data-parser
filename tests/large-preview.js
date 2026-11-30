const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

module.exports = async function checkLargePreview(browser, root) {
  const page = await browser.newPage();
  try {
    // Record the number of generated worksheet rows sent to the browser's XML reader.
    await page.addInitScript(() => {
      window.largestPreviewRead = 0;
      const parse = DOMParser.prototype.parseFromString;
      DOMParser.prototype.parseFromString = function (xml, type) {
        if (xml.includes("<sheetData>")) {
          window.largestPreviewRead = Math.max(window.largestPreviewRead, (xml.match(/<row\b/g) || []).length);
        }
        return parse.call(this, xml, type);
      };
    });
    await page.goto(pathToFileURL(path.join(root, "Workbook Studio.html")).href);
    const sample = await fs.readFile(path.join(root, "Test Samples/Vendor Files/fidelity/FIDELITY_special_rollover_mock.txt"), "utf8");
    const blocks = Array.from({ length: 8 }, (_, i) => sample.trimEnd().replace(/31000000([1-4])/g, (_, digit) => String(900000000 + i * 4 + Number(digit))));
    await page.setInputFiles("#fileInput", { name: "FIDELITY_preview.txt", mimeType: "text/plain", buffer: Buffer.from(blocks.join("\n")) });
    await page.waitForSelector('#loadingBox[data-loading-state="complete"]', { state: "attached" });
    assert(await page.evaluate(() => window.largestPreviewRead <= 11), "Collapsed previews should read only the header and ten rows.");
    await page.locator("[data-ts-step=review]").click();
    for (const sheet of ["Roth Basis"]) {
      await page.locator("#dpcTabs .tab", { hasText: sheet }).click();
      const card = page.locator(`[data-report-card="sheet:${sheet}"]`);
      const count = Number((await card.locator(".muted").innerText()).match(/Showing 10 of ([\d,]+)/)[1].replace(/,/g, ""));
      assert(count > 10);
      const firstTen = await card.locator("tbody tr").allTextContents();
      assert.equal(firstTen.length, 10);
      await card.getByText("Show All", { exact: true }).click();
      assert.equal(await card.locator("tbody tr").count(), count);
      assert.deepEqual((await card.locator("tbody tr").allTextContents()).slice(0, 10), firstTen);
      await card.getByText("Show Less", { exact: true }).click();
      assert.deepEqual(await card.locator("tbody tr").allTextContents(), firstTen);
    }
  } finally {
    await page.close();
  }
};
