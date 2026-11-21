"""Builds a made-up merger compare in the same layout as the real ones.

Run: python make-practice-merger-compare.py
Writes Practice merger compare.docx here; save-as-PDF is done through Word.
"""
import os
from docx import Document
from docx.enum.section import WD_ORIENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

HERE = os.path.dirname(os.path.abspath(__file__))
ON, OFF = "☒", "☐"
RED = "C00000"


def shade(cell, color):
    tc = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), color)
    tc.append(shd)


def repeat_header(row):
    tr = row._tr.get_or_add_trPr()
    el = OxmlElement("w:tblHeader")
    el.set(qn("w:val"), "true")
    tr.append(el)


def run(p, text, bold=False, color=None, size=7.5, small_caps=False):
    r = p.add_run(text)
    r.font.name = "Arial"
    r.font.size = Pt(size)
    r.bold = bold
    r.font.small_caps = small_caps
    if color:
        r.font.color.rgb = RGBColor.from_string(color)
    return r


def box(p, checked):
    r = p.add_run(ON if checked else OFF)
    r.font.name = "MS Gothic"
    r._element.rPr.rFonts.set(qn("w:eastAsia"), "MS Gothic")
    r.font.size = Pt(7.5)


def fill(cell, lines, color=None):
    """lines: str, or list of str / list of (checked, text) option tuples on one line."""
    cell.paragraphs[0].text = ""
    first = True
    for line in lines:
        p = cell.paragraphs[0] if first else cell.add_paragraph()
        first = False
        p.paragraph_format.space_after = Pt(0)
        p.paragraph_format.space_before = Pt(0)
        if line == "":
            continue
        if isinstance(line, str):
            bold = line.endswith(":") or line.endswith("?")
            run(p, line, bold=bold, color=color)
        else:
            for i, (checked, text) in enumerate(line):
                if i:
                    run(p, "   ")
                box(p, checked)
                run(p, " " + text, color=color)


def opts(*pairs):
    return [[p] for p in pairs]


ROWS = [
    ("1. Account Number/Affiliate", ["TA012345"], ["TA012345 / 00099"],
     ["All unrelated adopting Participating Employers will have the same account number with a different affiliate #."], ["Effective 1/1/2027 the Surviving Plan will add the Merging Plan Sponsor."], ["N/A"]),
    ("2. Plan Name", ["The Practice Group Retirement Plan", "", "AA IIA Pg 3"], ["Harbor View Academy 403(b) Plan", "", "AA Pg 2"],
     ["One plan document will be maintained."], ["The Surviving Plan Name will prevail."], ["N/A"]),
    ("9. Contribution Types Provided Under the Plan",
     ["Contribution Types:", *opts((True, "Elective Deferrals"), (True, "Roth Elective Deferrals"), (True, "Matching Contributions"), (False, "Nonelective"), (True, "Rollover Contributions")), "AA IVA Pg 9"],
     ["Contribution Types:", *opts((True, "Elective Deferrals"), (False, "Roth Elective Deferrals"), (True, "Rollover Contributions"), (True, "Match #1"), (False, "Match #2"), (True, "Nonelective #1"), (False, "Mandatory Pre-Tax Contributions"), (True, "Other: Frozen Voluntary After-Tax Contributions (Appendix A)")), "AA Pg 6"],
     ["Each Adopting Employer may elect contribution types."], ["Surviving Plan provision will prevail"], [*opts((True, "Elective Deferrals"), (True, "Match #1"))]),
    ("10. Eligibility",
     ["Employee Sources: Age 21; Service N/A", "Employer Sources: Age 21; Service 1 Year", "", "Method for determining service:", *opts((False, "N/A"), (True, "Elapsed Time"), (False, "1,000 Hours / Employment Year"))],
     ["Eligibility Requirements:", "Employee Sources: Age N/A; Service N/A", "Employer Sources: Nonelective, Match", "Age: 21", "Service: 1 Year", "",
      "Method for determining service:", *opts((False, "N/A"), (False, "Elapsed Time"), (True, "1,000 Hours / Employment Year"), (False, "____ Hours per Plan Year")), "",
      "Hours of Service Definition:", [(True, "Actual Hours"), (False, "Equivalency Method")], "",
      "Excluded Groups:", "Employee Sources:",
      *opts((True, "Students performing services described in Section 3121(b)(10) (all EE sources)"), (False, "Employees who normally work fewer than 20 hours per week")),
      "Employer Sources:",
      *opts((True, "Students performing services described in Section 3121(b)(10) (all ER sources)"),
            (True, "Employees who normally work fewer than 20 hours per week, based on Plan Year (all ER sources)"),
            (False, "Leased Employees")), "",
      "Waive participation?", [(False, "Yes"), (True, "No")], "AA Pg 7"],
     ["Eligibility may vary by Adopting Employer."], ["N/A"], ["Employer Sources: Age 21, 1 Year"]),
    ("11. Entry Date",
     [*opts((True, "Immediate"), (False, "1st day of the month on or next following"))],
     ["Entry Date:", *opts((False, "Immediate"), (True, "1st day of the plan quarter on or next following (all sources)"), (False, "Semi-annual"))],
     ["Entry date may vary."], ["N/A"], [*opts((True, "Immediate (EE)"))]),
    ("14. Automatic Elective Deferrals",
     [*opts((False, "N/A"), (True, "EACA"), (False, "QACA"))],
     [*opts((False, "N/A"), (True, "ACA"), (False, "EACA"), (False, "QACA")), "Default percentage: 3%", "Pre-enactment plan?", [(True, "Yes"), (False, "No")]],
     ["Plans established before December 29, 2022 are not required to add an EACA."], ["N/A"], [*opts((True, "EACA 2.5%"))]),
    ("20. Matching Contributions",
     [*opts((False, "N/A"), (True, "Discretionary"))],
     [*opts((False, "N/A"), (True, "Fixed Match: 50% of deferrals up to 6% of Compensation")), "Computation Period: Payroll-based"],
     ["May vary by Adopting Employer."], ["N/A"], ["N/A"]),
    ("30. Vesting", ["KEY 1: 100% Immediate - All Contributions"],
     ["Vesting Schedule:", "KEY 1: 100% Immediate - Elective Deferrals, Rollover", "KEY 2: 6 Year Graded - Match #1", "KEY 3: 3 Year Cliff - Nonelective #1", "",
      "Computation Method:", *opts((False, "N/A"), (True, "Plan Year"), (False, "Elapsed Time")),
      "100% vest upon:", *opts((True, "Death"), (True, "Disability"), (False, "N/A"))],
     ["Protected benefit."], ["N/A"], ["N/A"]),
    ("38. Loans", [*opts((False, "N/A"), (True, "Loans permitted"))],
     [*opts((False, "N/A")), "Minimum loan: $1,000", "Maximum loan: $50,000", "Loans available from:", *opts((False, "All sources"), (True, "Specific sources only: Employee Deferral Accounts")), "Maximum number of loans: 2"],
     ["CONFIRM missing loan provisions"], ["N/A"], ["Coupon Repayment"]),
    ("40. Compensation",
     ["Definition:", *opts((True, "W-2"), (False, "6041/6051"))],
     ["Definition:", *opts((False, "W-2"), (True, "3401(a) Wages"), (False, "6041/6051"), (False, "415 Safe Harbor")),
      "Computation period:", *opts((True, "While a Participant"), (False, "Plan Year")),
      "Exclusions:", *opts((True, "Overtime (all sources)"), (False, "Bonuses"), (True, "Commissions (all ER sources)"))],
     ["Must be the same across all entities."], ["Surviving Plan provision will prevail"], ["6041/6051 excluding overtime"]),
    ("44. ACP Testing Election", [*opts((False, "Not subject to ACP"), (True, "Current Year"))],
     [*opts((True, "Not subject to ACP"), (False, "Current Year"), (False, "Prior Year"))],
     ["Must be the same across all entities."], ["Surviving Plan provision will prevail"], ["N/A"]),
]

MAPPING_HEAD = ["Current Source", "W/D Rules (Current)", "Vesting Schedule (Current)", "Transamerica Statement Name* (Report Output Tab)",
                "W/D Rules (New)", "Vesting Schedule (New)", "Freq. of Contrib.", "New Source", "Active or Frozen"]
MAPPING = [
    ["Employee Deferral", "Age 59 ½, Loans, Hardship", "100% Immediate", "Employee Pre-tax", "Age 59 ½, Loans, Hardship", "100% Immediate", "Payroll", "No", "Active"],
    ["Employer Match Account", "Age 59 ½", "6 Year Graded", "Employer Match", "Age 59 ½", "6 Year Graded", "Payroll", "No", "Active"],
    ["Profit Sharing", "Age 59 ½", "3 Year Cliff", "Employer Nonelective", "Age 59 ½", "3 Year Cliff", "Annual", "No", "Active"],
    ["Voluntary After-tax", "Anytime, Hardship", "100% Immediate", "Prior Employee After-tax", "Anytime, Hardship", "100% Immediate", "Payroll", "No", "Frozen"],
    ["Rollover", "Anytime, Loans, Hardship", "100% Immediate", "Rollover", "Anytime, Loans, Hardship", "100% Immediate", "As Needed", "No", "Active"],
    ["", "", "", "Roth Rollover", "Age 59 ½, Loans, Hardship", "100% Immediate", "As Needed", "No", "Active"],
    ["", "", "", "", "", "", "", "", ""],
    ["N/A", "", "", "Unclaimed Benefit", "Anytime, No Loans", "100%", "N/A", "N/A", "Active"],
]


def build(path):
    doc = Document()
    sec = doc.sections[0]
    sec.orientation = WD_ORIENT.LANDSCAPE
    sec.page_width, sec.page_height = Inches(11), Inches(8.5)
    for side in ("left_margin", "right_margin", "top_margin", "bottom_margin"):
        setattr(sec, side, Inches(0.5))
    hp = sec.header.paragraphs[0]
    run(hp, "Docusign Envelope ID: 00000000-PRAC-TICE-0000-000000000000", size=7)

    widths = [Inches(1.0)] + [Inches(1.8)] * 5
    table = doc.add_table(rows=1, cols=6)
    table.style = "Table Grid"
    table.autofit = False
    heads = ["", "“Practice Group”\nSurviving Plan", "“Harbor View Academy”\nMerging Plan", "Comments", "Requested Changes/Confirms", "Adopting Employer\nSeparate Elections"]
    hrow = table.rows[0]
    repeat_header(hrow)
    for cell, text, w in zip(hrow.cells, heads, widths):
        cell.width = w
        shade(cell, RED)
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        for i, part in enumerate(text.split("\n")):
            if i:
                p = cell.add_paragraph()
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            run(p, part, bold=True, color="FFFFFF", size=9)
    for label, surv, merg, comm, req, sep in ROWS:
        cells = table.add_row().cells
        for c, w in zip(cells, widths):
            c.width = w
        fill(cells[0], [label])
        fill(cells[1], surv, color="1F4E99")
        fill(cells[2], merg, color="1F4E99")
        fill(cells[3], comm, color="1F4E99")
        fill(cells[4], req)
        fill(cells[5], sep)

    p = doc.add_paragraph()
    run(p, "COMMENT: Separate Adopting Employer elections previously added to the Surviving Plan are described in the applicable Participation Agreements.", color=RED)

    m = doc.add_table(rows=3 + len(MAPPING), cols=9)
    m.style = "Table Grid"
    title = m.rows[0].cells[0].merge(m.rows[0].cells[8])
    shade(title, RED)
    tp = title.paragraphs[0]
    tp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run(tp, "Source Mapping", bold=True, color="FFFFFF", size=14)
    run(m.rows[1].cells[0].paragraphs[0], "Date of Last Update:", bold=True)
    note = m.rows[1].cells[3].merge(m.rows[1].cells[8])
    run(note.paragraphs[0], "*Deferral sources should be 20 characters or less. If more than 20 characters, then a custom OBF is required.", bold=True)
    for cell, text in zip(m.rows[2].cells, MAPPING_HEAD):
        shade(cell, "D9D9D9")
        cell.paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
        run(cell.paragraphs[0], text, bold=True, small_caps=True, size=8)
    for row, values in zip(m.rows[3:], MAPPING):
        for cell, text in zip(row.cells, values):
            run(cell.paragraphs[0], text, size=8)
    p = doc.add_paragraph()
    run(p, "Additional Comments:", bold=True)
    doc.save(path)


if __name__ == "__main__":
    out = os.path.join(HERE, "Practice merger compare.docx")
    build(out)
    print(out)
