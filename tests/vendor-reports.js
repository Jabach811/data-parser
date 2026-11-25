const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

module.exports = async function checkVendorReports(browser, root) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  try {
    await page.goto(pathToFileURL(path.join(root, "Workbook Studio.html")).href);
    const directory = page.locator(".case-nav").getByRole("button", { name: "Vendor reports" });
    assert.equal(await directory.count(), 1, "Vendor reports should be available before loading files.");
    await directory.focus();
    await directory.press("Enter");
    const catalog = page.getByRole("region", { name: "Vendor reports" });
    assert(await catalog.isVisible());
    assert.equal(await directory.getAttribute("aria-current"), "page");

    const vendor = catalog.getByLabel("Vendor or source");
    const filter = catalog.getByLabel("Find files or reports");
    const inputList = catalog.getByRole("list", { name: "Input files" });
    const reportList = catalog.getByRole("list", { name: "Available reports" });
    const expectedKeys = await page.locator("#dataSourceSelect option").evaluateAll(
      (options) => options.filter((option) => option.value && !option.disabled).map((option) => option.value).sort()
    );
    const keys = await vendor.locator("option").evaluateAll((options) => options.map((option) => option.value).sort());
    assert.deepEqual(keys, expectedKeys);
    for (const key of keys) {
      await vendor.selectOption(key);
      assert(await inputList.getByRole("listitem").count() > 0, key + " should show input files.");
      assert(await reportList.getByRole("listitem").count() > 0, key + " should show available reports.");
    }

    await vendor.selectOption("VOYA");
    assert.match(await inputList.innerText(), /_Valsum\.TXT/i);
    assert.match(await reportList.textContent(), /957 Participant Totals/);
    await filter.fill("valsUM");
    assert.match(await inputList.innerText(), /_Valsum\.TXT/i);
    assert.doesNotMatch(await inputList.innerText(), /Loan Payment Schedule/);
    await filter.fill("no such report or file");
    assert.match(await catalog.getByRole("status").innerText(), /No matching files or reports/);
    await filter.fill("");
    assert.match(await inputList.innerText(), /Loan Payment Schedule/i);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

    await page.locator(".case-nav").getByRole("button", { name: "Overview", exact: true }).click();
    await page.setInputFiles("#fileInput", path.join(root, "Test Samples/Vendor Files/fidelity/FIDELITY_special_rollover_mock.txt"));
    await page.waitForSelector('#loadingBox[data-loading-state="complete"]', { state: "attached" });
    await directory.click();
    await vendor.selectOption("EMPOWER");
    assert.match(await reportList.textContent(), /Year-to-date contributions/i);
    assert.equal(await page.locator("#dataSourceSelect").inputValue(), "FIDELITY");
    await page.locator(".case-nav").getByRole("button", { name: "Worksheets" }).click();
    assert(await catalog.isHidden());
    assert(await page.locator("#reportOutputs table").first().isVisible());
  } finally {
    await page.close();
  }
};
