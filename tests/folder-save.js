const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

// Saving to a chosen folder: the files are written one at a time, the dialog counts them off, and every file lands.
module.exports = async function checkFolderSave(browser, root) {
  // The browser's stand-in folder only exists on a web address, so the app is served for this one check.
  const server = http.createServer((request, response) => {
    response.setHeader("Content-Type", "text/html; charset=utf-8");
    fs.createReadStream(path.join(root, "Workbook Studio.html")).pipe(response);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const appUrl = "http://localhost:" + server.address().port + "/";
  const page = await browser.newPage();
  try {
    await page.addInitScript(() => {
      // A stand-in folder where every file is slow to finish, the way a virus scan makes it on a real one.
      window.folderSave = { open: 0, mostOpenAtOnce: 0, messages: [] };
      const createWritable = FileSystemFileHandle.prototype.createWritable;
      FileSystemFileHandle.prototype.createWritable = async function () {
        const writable = await createWritable.apply(this, arguments);
        window.folderSave.open += 1;
        window.folderSave.mostOpenAtOnce = Math.max(window.folderSave.mostOpenAtOnce, window.folderSave.open);
        return writable;
      };
      const close = FileSystemWritableFileStream.prototype.close;
      FileSystemWritableFileStream.prototype.close = async function () {
        await new Promise((resolve) => setTimeout(resolve, 100));
        await close.apply(this, arguments);
        window.folderSave.open -= 1;
      };
      window.showDirectoryPicker = () => navigator.storage.getDirectory();
    });
    await page.goto(appUrl);
    await page.fill("#caseNumberInput", "AB1234567890");
    await page.fill("#planNameInput", "Test Plan");
    await page.setInputFiles("#fileInput", path.join(root, "Test Samples/Vendor Files/nationwide/NWI_vendor_summary_test.txt"));
    await page.waitForFunction(() => document.getElementById("loadingBox").getAttribute("data-loading-state") === "complete");
    await page.$eval("#exportWorkbookBtn", (b) => b.click());
    await page.waitForTimeout(300);
    if (await page.$("#dpcConvDialog[open]")) {
      await page.click("#dpcConvDialog [data-cv=skip]");
    }
    await page.waitForSelector("#dpcExportDialog[open]");
    await page.check("#dpcExportSeparate");
    await page.click("#dpcExportFolderPick");
    await page.waitForFunction(() => /Change folder/.test(document.getElementById("dpcExportFolderPick").textContent));
    await page.evaluate(() => {
      const detail = document.getElementById("dpcExportMappingDetail");
      new MutationObserver(() => window.folderSave.messages.push(detail.textContent)).observe(detail, { childList: true, characterData: true, subtree: true });
    });
    await page.click((await page.isDisabled("#dpcExportConfirm")) ? "#dpcExportOverride" : "#dpcExportConfirm");
    await page.waitForFunction(() => /saved to|sent to Downloads|Save failed/.test(document.getElementById("dpcExportMappingDetail").textContent));
    const result = await page.evaluate(async () => {
      const files = [];
      for await (const [name, handle] of (await navigator.storage.getDirectory()).entries()) {
        const file = await handle.getFile();
        files.push({ name, size: file.size, text: /\.txt$/.test(name) ? await file.text() : "" });
      }
      return Object.assign({ files }, window.folderSave);
    });
    const last = result.messages[result.messages.length - 1];
    const count = Number((last.match(/^(\d+) files saved to/) || [])[1]);
    assert(count > 1, "The export should report several files saved to the folder, but said: " + last);
    assert.equal(result.files.length, count, "Every reported file should be in the folder.");
    assert(result.files.every((file) => /\.(xlsx|txt)$/.test(file.name) && file.size > 0), "Every saved file should be a workbook or a text file with something in it.");
    // The two loan sheets are import files: pipe-delimited text with the column names on the first line.
    const textFiles = result.files.filter((file) => /\.txt$/.test(file.name));
    const linesOf = (sheet) => {
      const file = textFiles.find((entry) => entry.name === "CITS " + sheet + " AB12345_67890.txt");
      assert(file, sheet + " should be saved as text. Saved: " + result.files.map((entry) => entry.name).join(", "));
      const fileLines = file.text.split("\r\n");
      assert.equal(fileLines.pop(), "", "The " + sheet + " text file should end with a line break.");
      return fileLines;
    };
    assert.equal(textFiles.length, 2, "Loan Header and Loan Source should be the only sheets saved as text. Saved: " + result.files.map((file) => file.name).join(", "));
    const lines = linesOf("Loan Source");
    assert.equal(lines[0], "Social Security Number|Index|Money Type Code|Outstanding Amount by Money Type");
    assert(lines.length > 1 && lines.slice(1).every((line) => /^\d{9}\|\d+\|[^|]+\|-?\d+\.\d{2}$/.test(line)), "Every Loan Source line should be SSN, index, source and an amount with two decimals. It was: " + lines.join(" / "));
    // Blank cells keep their place, so every loan lines up under the column names.
    const headerLines = linesOf("Loan Header");
    assert.equal(headerLines[0], "Social Security Number|Index|Original Loan Amount|Loan Start Date|Loan Payment Frequency Code|Scheduled Payment Amount|Outstanding Principal Amount|Default Date|Deemed Amount|Annual Interest Rate|Loan Maturity Date");
    assert.deepEqual(headerLines.slice(1), ["111223333|1|1000.00|2/1/2023||50.00|950.00||0.00|5.25|"]);
    // Writing them side by side froze the export on a network drive at work, so they go one at a time.
    assert.equal(result.mostOpenAtOnce, 1, "The files should be written one after another, not side by side.");
    assert(result.messages.includes(count - 1 + " of " + count + " files saved so far..."), "The dialog should count the files off as they finish. It showed: " + result.messages.join(" | "));
  } finally {
    await page.close();
    server.close();
  }
};
