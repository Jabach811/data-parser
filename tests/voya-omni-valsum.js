const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

// A participant balance check must cover both files, even when none of their IDs match.
module.exports = async function checkVoyaOmniValsum(browser, root) {
  const app = pathToFileURL(path.join(root, "Workbook Studio.html")).href;
  const dir = path.join(root, "Test Samples/Vendor Files/voya");
  const pfName = "999999_PF_11132026_tabbed.txt";
  const reports = ["999999_DR_11132026_tabbed.txt", "999999_Summary_11132026.xlsx", "999999_Valsum.TXT"].map((name) => ({
    name, mimeType: "application/octet-stream", buffer: fs.readFileSync(path.join(dir, name))
  }));
  const [header, ...lines] = fs.readFileSync(path.join(dir, pfName), "utf8").split(/\r?\n/);
  const rows = lines.filter((line) => line.trim()).map((line) => line.split("\t"));
  const idColumn = header.split("\t").indexOf("Part_Num");
  const cashColumn = header.split("\t").indexOf("Univ_Cash");
  assert(idColumn >= 0 && cashColumn >= 0, "The Voya fixture must contain participant IDs and cash balances.");

  async function messagesFor(changeRow) {
    const page = await browser.newPage();
    try {
      const pf = [header, ...rows.map((row, index) => changeRow(row.slice(), index).join("\t"))].join("\r\n");
      await page.goto(app);
      await page.setInputFiles("#fileInput", [
        { name: pfName, mimeType: "text/plain", buffer: Buffer.from(pf) },
        ...reports
      ]);
      await page.waitForSelector('#loadingBox[data-loading-state="complete"]', { state: "attached" });
      return await page.locator("#discardText .discard-main").filter({ hasText: /^Omni Valsum:/ }).allTextContents();
    } finally {
      await page.close();
    }
  }

  const matching = await messagesFor((row) => row);
  assert.match(matching.join(" "), /check passed.*all 3 participant/);

  const firstId = rows[0][idColumn];
  const changeFirstId = (row) => {
    if (row[idColumn] === firstId) {
      row[idColumn] = "8" + row[idColumn].slice(1);
    }
    return row;
  };
  const partial = await messagesFor(changeFirstId);
  assert.doesNotMatch(partial.join(" "), /check passed/);
  assert.match(partial.join(" "), /1 only in PF and 1 only in Valsum/);

  const firstOtherRow = rows.findIndex((row) => row[idColumn] !== firstId);
  const partialWithBalanceDifference = await messagesFor((row, index) => {
    if (index === firstOtherRow) {
      row[cashColumn] = String(Number(row[cashColumn]) + 1);
    }
    return changeFirstId(row);
  });
  assert.match(partialWithBalanceDifference.join(" "), /1 only in PF and 1 only in Valsum/);
  assert.match(partialWithBalanceDifference.join(" "), /ending balance differ for 1 of 2 participant/);

  const disjoint = await messagesFor((row) => {
    row[idColumn] = "8" + row[idColumn].slice(1);
    return row;
  });
  assert.doesNotMatch(disjoint.join(" "), /check passed/);
  assert.match(disjoint.join(" "), /3 only in PF and 3 only in Valsum.*No participants matched/);
};
