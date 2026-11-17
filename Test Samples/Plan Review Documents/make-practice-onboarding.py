"""Builds a made-up Onboarding Package workbook in the same layout as the real ones.

Run: python make-practice-onboarding.py
Writes Practice Onboarding Package.xlsx here. Every name and number in it is invented.
Dates are real Excel dates and percentages real percent cells, as in the live files.
The Loan Information tab is a guess: no screenshot of a real one exists yet.
"""
import os
from datetime import datetime
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill

HERE = os.path.dirname(os.path.abspath(__file__))
YELLOW = PatternFill("solid", fgColor="FFFF00")
WRAP = Alignment(wrap_text=True, vertical="top")
BOLD = Font(bold=True)
PLAN = "Harbor View Practice Group 401(k) Plan"
EMPLOYER = "Harbor View Practice Group LLC"


def put(ws, row, values, start=1, bold=False, fill=None):
    for i, value in enumerate(values):
        if value is None:
            continue
        cell = ws.cell(row=row, column=start + i, value=value)
        cell.alignment = WRAP
        if isinstance(value, datetime):
            cell.number_format = "m/d/yyyy"
        if isinstance(value, float) and value <= 1:
            cell.number_format = "0%"
        if bold:
            cell.font = BOLD
        if fill:
            cell.fill = fill


def contacts(wb):
    ws = wb.create_sheet("Contacts")
    rows = [
        ("Company Name:", "Participating Employer"),
        ("Company Name:", "Transamerica Fiduciary Services"),
        ("Plan Name:", PLAN),
        ("Participating Employer Name:", EMPLOYER),
        ("Participating Employer Effective Date:", datetime(2026, 7, 1)),
        ("Account #", "TA099999"),
        ("Affiliate #:", "00001"),
        ("I. Employer Information", None),
        ("Participating Employer Name:", EMPLOYER),
        ("Participating Employer Address:", "PO Box 100, Harbor View, FL 32000"),
        ("Participating Employer EIN:", "00-0000001"),
        ("Participating Employer Fiscal Year End:", "31-Dec"),
        ("Participating Employer Primary Contact Name:", "Pat Rivera"),
        ("II. Advisor Information", None),
        ("Advisory Firm Name:", "Sample Advisors"),
    ]
    for r, row in enumerate(rows, start=1):
        put(ws, r, row, bold=row[1] is None)


def toa(wb):
    ws = wb.create_sheet("TOA")
    put(ws, 2, ["Transfer of Assets Agreement"], start=7, bold=True)
    put(ws, 3, ["Account Name:", "Practice PEP - " + EMPLOYER])


def provisions(wb):
    ws = wb.create_sheet("Plan Provisions")
    put(ws, 2, ["", "= master-level provision, non-variable to adopters"], start=2)
    put(ws, 3, ["", "= adopter may over-ride master election via Appendix F to their AAA"], start=2)
    put(ws, 5, ["Master Adoption Agreement", "Plan provision sections as found in master-level Adoption Agreement (\"AA\")",
                None, None, "Adopter's elections in their prior plan document",
                "Adopter elections in Practice PEP at Transamerica (apply to this adopter)", "Notes"], start=2, bold=True)
    rows = [
        ("1", "Type of Plan", "401(k)", "401(k)", "", True),
        ("2", "Effective Date of Plan/Elective Contributions", datetime(2010, 1, 1), datetime(2010, 1, 1), "", True),
        ("3", "Plan Year", "1/1 - 12/31", "1/1 - 12/31", "", True),
        ("5", "Service with Other Employers (\"predecessor service\")",
         "Bayside Dental, Inc. - employees actively working on the acquisition effective date",
         "Bayside Dental, Inc. - employees actively working on the acquisition effective date", "", False),
        ("5", "Service with Other Employers (\"predecessor service\") Cont.",
         "Coastal Ortho LLC - employees actively working on the acquisition effective date",
         "Coastal Ortho LLC - employees actively working on the acquisition effective date", "", False),
        ("6a", "Eligibility Exclusions",
         "Employees covered by a CBA\nLeased Employees\nNonresident aliens",
         "Employees covered by a CBA\nLeased Employees\nNonresident aliens\nIndependent Contractors", "*change", False),
        ("6b", "Age/service", "Age 21\n3 months of service", "Age 21\n3 months of service", "", False),
        ("7", "Entry Date", "The first day of each month coinciding with or next following",
         "The first day of each month coinciding with or next following", "", False),
        ("6c", "Eligibility Computation Period (elapsed time / employment year switching to plan year (hours))",
         "Employment Year", "Employment Year", "", False),
        ("6d", "Eligibility Service Crediting Method - Actual hours or elapsed time", "Elapsed Time", "Elapsed Time", "", False),
        ("9a", "Compensation Definition", "W-2", "W-2", "", False),
        ("9c", "Compensation exclusions", "Reimbursements or other expense allowances, fringe benefits, moving expenses",
         "Reimbursements or other expense allowances, fringe benefits, moving expenses", "", False),
        ("9d", "Compensation period (while a participant/entire plan year)", "While a Participant", "While a Participant", "", False),
        ("9e", "Top paid group election", "Yes", "Yes", "", False),
        ("10a", "Deferral limit", "Up to 80%", "Up to 80%", "", False),
        ("10b", "Bonus Election", "None", "None", "", False),
        ("10c", "Separate deferral election for HCEs", "None", "None", "", False),
        ("10d", "Age 50 catch up", "Permitted", "Permitted", "", True),
        ("10e", "Roth Contributions", "Permitted", "Permitted", "", False),
        ("10f", "Modification and reinstatements to deferrals", "each payroll period", "each payroll period", "", False),
        ("10g", "Automatic Enrollment", "No", "Yes", "*change", False),
        ("10g2", "Type of automatic enrollment", "N/A", "EACA", "*change", False),
        ("10g3", "Effective date of auto enrollment provision", "N/A", datetime(2026, 7, 1), "", False),
        ("10g4", "Coverage group(s)", "N/A", "New hires only", "", False),
        ("10g5", "Default %", "N/A", 0.04, "", False),
        ("10g6", "90 day refund", "N/A", "Permitted", "", False),
        ("10h1", "Automatic Increase", "N/A", "1% each year", "", False),
        ("10h2", "Timing of Increase", "N/A", "Each January 1", "", False),
        ("BPD", "Wait Period for Initial Escalation", "N/A", "First plan year after enrollment", "", True),
        ("10h7", "Hardship withdrawal from elective deferrals", "Permitted\n$500 minimum", "Permitted\nNo minimum", "*Change", False),
        ("Appendix E", "Voluntary after tax", "Frozen", "Frozen", "", False),
        ("11a", "Matching contribution formula", "Discretionary", "Discretionary", "", False),
        ("11a7", "Matching contribution funding frequency", "Annual", "Annual", "", False),
        ("11a8", "True-up", "Yes", "Yes", "", False),
        ("11a9", "Match on Catch-up", "Permitted", "Permitted", "", False),
        ("12a", "Non-Matching Contributions", "None", "None", "", False),
        ("12a7", "Prevailing wage", "Not Permitted", "Not Permitted", "", False),
        ("13a", "Safe harbor match formula", "N/A", "N/A", "", False),
        ("13c", "QACA match formula", "N/A", "N/A", "", False),
        ("13e", "Safe harbor nonelective", "N/A", "N/A", "", False),
        ("13g", "QACA vesting", "N/A", "N/A", "", False),
        ("13h", "ACP test safe harbor vesting", "N/A", "N/A", "", False),
        ("14a", "ADP/ACP Testing Elections", "Current year", "Current year", "", False),
        ("16", "Vesting of Matching and Non Matching",
         "1 year = 25%\n2 year = 50%\n3 year = 75%\n4 year = 100%\n100% vested upon death and disability",
         "1 year = 25%\n2 year = 50%\n3 year = 75%\n4 year = 100%\n100% vested upon death and disability", "", False),
        ("16a", "Vesting Computation Period (elapsed time / plan year (hours))", "Elapsed Time", "Elapsed Time", "", False),
        ("16b", "Vesting Service Crediting Method - Actual hours or elapsed", "Elapsed Time", "Elapsed Time", "", False),
        ("18", "Top Heavy vesting", "6-year graded", "6-year graded", "", False),
        ("19", "NRA/NRD", "60", "60", "", False),
        ("20", "ERA/ERD", "Age 55 and completes 6 years of vesting service", "Age 55 and completes 6 years of vesting service", "", False),
        ("21a-e", "Allocation requirements for matching, non-matching contributions and forfeitures", "N/A", "N/A", "", False),
        ("21f-g", "Forfeiture allocation", "Pay Plan Expenses/Reduce Employer Contributions", "Pay Plan Expenses/Reduce Employer Contributions", "", True),
        ("22a", "Rollovers permitted from", "All eligible plan types and Roth", "All eligible plan types and Roth, including after-tax", "*change", True),
        ("26", "Participant Loans", "Permitted", "Permitted", "", False),
        ("27", "Required Minimum Distributions", "Later of age 73 or retirement (except 5% owners)",
         "Later of age 73 or retirement (except 5% owners)", "", True),
        ("32", "Participating Employer EIN", "00-0000001", "00-0000001", "", False),
        ("", "Additional Participating Employers Name\nEIN\nOriginal Participation Date\nRelated/Unrelated",
         "Bayside Dental, Inc., 00-0000002", "Bayside Dental, Inc., 00-0000002", "", False),
    ]
    for r, (section, label, prior, ta, note, master) in enumerate(rows, start=6):
        put(ws, r, [section, label, None, None, prior, ta, note], start=2, fill=YELLOW if master else None)
    put(ws, 6 + len(rows) + 1, ["HISTORICAL PROVISIONS:"], start=2, bold=True)
    ws.column_dimensions["D"].hidden = True
    ws.column_dimensions["E"].hidden = True


def loans(wb):
    ws = wb.create_sheet("Loan Information")
    rows = [
        ("Company Name:", EMPLOYER),
        ("Contract #/Affiliate #:", "TA099999-00001"),
        ("Loan Information", None),
        ("Number of loans allowed", "2"),
        ("Minimum loan amount", "$1,000"),
        ("Loan repayment frequency", "Per payroll"),
        ("Loan origination fee", "$75"),
        ("Will loans be transferring?", "Yes"),
    ]
    for r, row in enumerate(rows, start=1):
        put(ws, r, row, bold=row[1] is None)


def source_mapping(wb):
    ws = wb.create_sheet("Source Mapping")
    put(ws, 1, ["Source Mapping"], start=4, bold=True)
    put(ws, 2, ["Plan Name:", None, EMPLOYER], bold=True)
    put(ws, 3, ["Plan Number:", None, "TA099999"], bold=True)
    put(ws, 4, ["Affiliate Number:", None, "00001"], bold=True)
    put(ws, 5, ["Date of Last Update: 5/20", None, "*Deferral sources should be 20 characters or less."])
    put(ws, 6, ["Current Information at Prior Recordkeeper", None, None, "Information at Transamerica"], bold=True)
    put(ws, 7, ["Source Name", "In-Service W/D rules", "Vesting Schedule", "Source Statement Name",
                "In-Service W/D rules", "Vesting Schedule", "Frequency of Contribution", "Active or Frozen"], bold=True)
    rows = [
        ("EMPLOYEE DEFERRAL", "In Service 59.5, Loans, Hardships", 1.0, "Employee Pre-Tax", "In Service 59.5, Loans, Hardships", 1.0, "Payroll", "Active"),
        ("ROTH DEFERRAL", "In Service 59.5, Loans, Hardships", 1.0, "Employee Roth", "In Service 59.5, Loans, Hardships", 1.0, "Payroll", "Active"),
        ("ROLLOVER", "Anytime", 1.0, "Rollover", "Anytime", 1.0, "Payroll", "Active"),
        ("AFTER-TAX ROLLOVER", "Anytime", 1.0, "Rollover After-Tax", "Anytime", 1.0, None, "FROZEN"),
        ("EMPLOYER MATCH", "In Service 59.5, Loans, Hardships", "4 Year Graded", "Discretionary Employer Match",
         "In Service 59.5, Loans, Hardships", "4 Year Graded", "Annual", "Active"),
        ("PRIOR PROFIT SHARING", "In Service 59.5, Loans", "6 Year Graded", "Prior Profit Sharing",
         "In Service 59.5, Loans, Hardships", "4 Year Graded", None, "FROZEN"),
        (None, None, None, "Employer QMAC", None, 1.0, None, "Active"),
    ]
    for r, row in enumerate(rows, start=8):
        put(ws, r, row)


def transition(wb):
    ws = wb.create_sheet("Transition Communications")
    put(ws, 2, [None, "Please provide answers in this column only"])
    rows = [
        ("Contract #", "TA099999", ""),
        ("Affiliate #", "00001", ""),
        ("Is this a takeover plan or start up?", "Takeover", ""),
        ("Employer name", EMPLOYER, ""),
        ("Name of Prior Recordkeeper", "Sample Recordkeeper", ""),
        ("What is the asset transfer strategy?", "Cash to QDIA", "Please indicate the strategy"),
        ("Is anyone being auto-enrolled or re-enrolled at transition? If so, explain how this is being handled.", "No",
         "Provide the deferral percentage, last day to make changes, and date of first payroll."),
        ("Are there any reregistrations?", "No", ""),
        ("Is there a put?", "No", ""),
        ("Name of fund involved in the put:", "N/A", ""),
        ("Is the fund moving to Transamerica or staying with the prior vendor during the put?", "N/A", ""),
        ("Does the takeover plan contain illiquid assets?", "No", ""),
        ("Will deferral elections be mapped?", "Yes, mapping deferrals", ""),
        ("Will allocations map?", "No", ""),
        ("Will assets map?", "No", ""),
        ("Effective date", datetime(2026, 7, 1), "Please check to make sure date is not a holiday or weekend"),
        ("Blackout start date", "6/30 at 4 pm EST", ""),
        ("Liquidation Date", datetime(2026, 6, 30), ""),
        ("Asset Transfer date", datetime(2026, 7, 1), ""),
        ("Go Live-week ending date", datetime(2026, 7, 17), ""),
        ("First payroll with Transamerica", datetime(2026, 7, 15), "ex: first/last payroll of [month]"),
        ("Limited access start date", datetime(2026, 6, 17), ""),
        ("Limited access end date and time", datetime(2026, 6, 26), ""),
        ("What type of deferrals are allowed?", "% only, whole only", "Whole dollars, partial dollars, whole percentage, partial percentage?"),
        ("What is the default fund?", "Target date series", ""),
        ("Does the prior plan allow loans? Are any transferring?", "Yes and yes", ""),
        ("Does the plan allow for loans?", "Yes", ""),
        ("Does the plan have auto enroll?", "Yes", ""),
        ("Does the plan have auto escalation?", "Yes", ""),
        ("Does the plan allow auto increase?", "Yes", "Plan design (involuntary)\nSet by the participant (voluntary)"),
        ("Are we outsourcing eligibility?", "Yes", ""),
        ("Are we outsourcing enrollments?", "Yes", ""),
        ("Does the plan allow for Roth contributions?", "Yes", ""),
    ]
    for r, row in enumerate(rows, start=3):
        put(ws, r, row)


def conversion(wb):
    ws = wb.create_sheet("Conversion Information")
    put(ws, 1, ["Company Name:", EMPLOYER, "Participating Employer Level Election", "Comments"])
    put(ws, 3, ["III. Takeover Information"], bold=True)
    put(ws, 4, [None, "Prior Record Keeper", "Sample Recordkeeper"])
    put(ws, 5, [None, "Name of Prior Recordkeeper Contact", "Chris Sample"])


def payroll(wb):
    ws = wb.create_sheet("Payroll Information")
    put(ws, 3, ["Company Name: " + EMPLOYER, "Participating Employer Level Election", "Comments"])
    put(ws, 14, ["Payroll System", "Sample Payroll Co"])
    put(ws, 16, ["Payroll Frequency", "Bi-weekly"])
    put(ws, 26, ["IV. Deferral Elections (%, $, whole, partial)", "Full % only"])


def outsourcing(wb):
    ws = wb.create_sheet("Outsourcing Services")
    put(ws, 1, ["VII. Outsourcing Services", "Master Election", "Adopter Election", "Comments"], bold=True)
    rows = [
        ("Eligibility", "Yes", "Yes", ""),
        ("Adminstrative Wait Period-New hires", "45 days", "Eligibility is 3 months - 45 day wait does not apply", "Variable based on eligibility requirements"),
        ("Adminstrative Wait Period-Rehires", "45 days", "applies to all adopters", ""),
        ("Online enrollment", "Yes", "Yes", "Online enrollment is required."),
        ("Beneficiary", "Yes", "Yes", ""),
        ("Deferral tracking", "Yes-$/% whole and partial", "% only, whole only", "Level 3"),
        ("Catch up Election", "No-one election applies spillover will be catch up", "No-one election applies spillover will be catch up", ""),
        ("Bonus Election", "Yes-$/% whole and partial", "None", "Auto enrollment / auto escalation applies to the bonus election"),
        ("Vesting", "Yes", "Yes", ""),
        ("Loans", "Yes", "Yes", ""),
        ("Required minimum distributions", "Yes", "Yes", ""),
        ("QDROs", "Yes", "Yes", ""),
        ("Escalation", "Yes - standard services", "Yes", "Standard default date = 01/01"),
        ("Auto Increase", "Yes", "Yes", ""),
        ("Participant Controlled Marital Status", "E-delivery", "E-delivery", ""),
        ("Automated rehire functionality?", "Yes", "Yes", ""),
    ]
    for r, row in enumerate(rows, start=2):
        put(ws, r, row, fill=None)
        if row[2]:
            ws.cell(row=r, column=3).fill = YELLOW


def main():
    wb = Workbook()
    wb.remove(wb.active)
    contacts(wb)
    toa(wb)
    provisions(wb)
    loans(wb)
    source_mapping(wb)
    transition(wb)
    conversion(wb)
    payroll(wb)
    outsourcing(wb)
    path = os.path.join(HERE, "Practice Onboarding Package.xlsx")
    wb.save(path)
    print("Wrote", path)


if __name__ == "__main__":
    main()
