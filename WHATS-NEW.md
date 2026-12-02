# What's new

A plain-language history of the app, newest first. Each update has a version number. A bigger first number means a bigger change.

## Newest changes

These are in the app now and haven't been given a version number yet.

### New
- **Current elections for cash conversions.** On the Files step, upload the system's elections workbook (or drop it in with everything else). The Fund Management Calendar then splits each person's balance, loans left out, by their current elections and adds it up by fund. Anyone with a balance but no elections is listed in red, so you know who to add to the system; they're left out of the calendar for you to enter by hand. When the mapping file's TOA tab has amounts too, a switch on the calendar picks TOA or Cash conversion.
- **Cash conversions.** A mapping file with no fund mapping (one "Cash Conversion" cell, or the TOA pasted in) no longer fails. The app says "No fund mapping found, cash conversion assumed" and skips the fund checks.
- **Fund Management Calendar entry.** Once the mapping file is loaded, a Fund Management Calendar sheet lists each new fund with its descriptor code and amount, read from the TOA tab (the columns are found wherever they sit), ready for the team calendar. Click Copy rows and paste it straight in. Add your name under Settings so the Event column reads CTS - your name; the sheet reminds you if it's missing.
- **Clear sign your files loaded.** When your files finish loading, a green check shows how many files were read and how many sheets are ready, with a link straight to the reports.
- **Alight extra reports.** Drop the Employment History, Prior Year Closing Balance and Required Minimum Distribution workbooks with the Alight files. You get an Employment History sheet (hire, term, rehire and death dates), a Prior Year sheet (SSN and total), and a filled-in RMD template.
- **More Alight sheets.** CIT Balances, CIT Elections and a new Employment Status sheet that shows each person's status history (so rehires are clear) and original hire date.
- **Copy the totals into Excel.** Source totals and Fund totals each have a Copy button. It copies the code, description and total as a table that pastes straight into Excel, with codes kept exactly as shown.
- **Alight source and fund names.** When the Data Dictionary is dropped in, Alight's Source totals and Fund totals show each code's name, taken from the ACCT and FUND tabs.
- **Export progress window.** While exporting, a small window says what's happening: getting the sheets ready, then how many files are saved so far. No more blurry screen with no message.
- **Milliman and CUNA CIT Balances.** Milliman and CUNA now get a CIT Balances sheet and file: each person's balance by source and fund. For CUNA the balances come from the T957, the same as everywhere else in the app. The loan fund is left out.
- **Case number and plan name at the top.** Both now sit in the top bar on every step, so you can fill them in or fix them from Review or Export. They stay in step with the boxes on the Files step.
- **Descriptions next to codes.** When your files include the Participant Valuation Summary (the 957 report), Source totals and Fund totals on Review show each code with its description and amount. Funds show their ticker whenever any of your files gives one, and the fund name only when none does. The Fund and Source Breakdown sheet gets a Name column too. This works for Milliman, CUNA, Insperity, One America, Ameritas, ADP, Paychex, Voya and Alerus.
- **Three simple steps.** The app is now laid out as Files, Review and Export. Files is where you load everything and fix anything the app needs from you. Review shows the totals and lets you flip through each sheet. Export gives you a short checklist, then saves the workbook. Settings, What's new and the vendor guide slide in from the side.
- **TIAA CIT Elections.** Load TIAA's allocation file (ALLOC) and you get a CIT Elections sheet: each person's fund and source, with the allocation as a percent (0.6 shows as 60).
- **TIAA key file.** The key file now comes through in full: type, code, description and ticker. Source names and fund tickers from it show next to their codes on the Fund and Source Breakdown and on the TIAA tabs.
- **American Funds loans.** American Funds files now get a Loan Header and a Loan Source sheet. Each loan gets an index, and its money by source is matched to the right loan. A loan marked as deemed gets its last payment date as the default date.
- **Fidelity Census.** A Census sheet with one row per person: name, dates, employee number, address lines, city, state, zip (with the extra four digits when the file has them) and email.
- **Fidelity YTD.** YTD now has a column for each source's year-to-date contributions, instead of all the amounts squeezed into one cell.
- **BPAS Roth Basis.** Roth money now comes from the annual financial file, added up over all years. Roth rollover gets its own column. The first year comes from the Roth first contribution date when the file has one.
- **BPAS Prior Year.** A Prior Year sheet with last year's hours and pay for each person, wherever the BPAS files have them.
- **Ameritas Loan Source.** Ameritas now gets a Loan Source sheet, with each loan's money by source and its loan index from the Loan Header. When someone has two open loans, each source is shared between them by the size of each loan.
- **Ameritas YTD.** A YTD sheet with one row per person and a column for each source's contributions this year. The loan fund is left out.
- **Alerus YTD.** Alerus now gets a YTD sheet, built from the contributions file. One row per person, with a calendar year and a plan year column for each money type.
- **ADP Roth rollover without the mapping file.** Load the ADP R957 report with the extract. The app reads the source names from it, so it knows which source is Roth rollover and fills the Roth Rollover column on Roth Basis. A mapping file, if loaded, still wins.
- **Lincoln Financial.** Lincoln is now a data source. Drop its reports and fixed-width files together and the app picks it up on its own. You get the standard conversion sheets, both loan sheets, Roth Basis and YTD. If the plan gets one dividend for a whole fund, it is shared out by balance and shown on a Dividend sheet.
- **Insperity.** Insperity is now a data source. Drop the DECON workbook, the valuation summary (RPT-957) and the loan report (RPT-985) together, and the app picks it up on its own. Balances, elections and census come from the DECON workbook, and the app checks them against the valuation summary's conversion amounts. You also get both loan sheets, Prior Year, the loan reports and CIT sheets. The loan sheets come from the DECON workbook's loan lines and its LOAN INVESTMENT fund lines, and the app checks them against the loan report. The census includes the rehire date.
- **American Trust.** American Trust is now a data source. Drop its report files together (transfer out, YTD contributions, source vesting, Roth tax year, investment elections, loan extract and census) and the app picks it up on its own. Balances come from the transfer-out file, with the amounts turned positive. The app checks them against the wire total and tells you if they don't match. You also get Roth Basis, YTD, Vesting, both loan sheets and CIT Elections. Paid-off loans are left out. Money types show by their number, not their name. If the transfer file has one dividend for a whole fund, it is shared out to everyone in that fund by the size of their balance, added to their balance, and shown on a Dividend sheet.
- **CUNA.** CUNA is now a data source. Drop the EXPORT file and the T957 report, then pick CUNA as the source. Its files look just like Milliman's, so the app can't tell them apart on its own. Each fund balance is taken straight from the T957. If a person's fund isn't on the T957, the app tells you which ones.
- **Principal RIS extra tabs.** Some Principal files have tabs set up like Account Value Data but named after the plan's own options. The app now finds them by their columns, whatever they're called. Each one gets its own sheet, named after the tab, with just the SSN, source, fund and balance.
- **Principal RIS Roth Basis.** Roth money comes from the Gross Contributions tab, "Since Issue" lines only. Roth and Roth rollover go in separate columns, and the first year comes from the Basic Data tab. Everyone with a Roth first contribution date is listed, even with no Roth money yet.
- **Principal RIS loans.** You now get a Loan Header from the Loan Data tab and a Loan Source from the Loan Split tab. If a loan's sources don't add up to its balance, the difference is shared out evenly and listed on a separate Loan Source Check sheet.
- **Forfeiture and holding accounts.** Principal accounts that hold forfeitures, suspense or holding money are now listed with their amounts, on the summary and on the Fund and Source Breakdown sheet.
- **Mapping on the overview.** The overview now has a Mapping section. It shows which mapping file is loaded and whether it checks out, with buttons to upload, replace or review it.
- **TIAA Roth Basis.** Roth Basis now comes from TIAA's Indicative file: one line per person with Roth money, with the Social Security Number. If you load the mapping file, the Roth balance is split into regular Roth and Roth rollover. Without it, a note on the parse summary reminds you to add it.
- **TIAA Loan Header and Loan Source.** TIAA loans now get the same two loan sheets as other vendors. The header comes from the loans file. Paid-off loans are left out, and the loan index counts 1, 2, 3 down the list. A loan with a status shows its inactive date and balance as the default. The source split comes from the loan fund file.
- **Alight Deferrals sheet.** The app turns the Contribution Rate Elections file into one row per person, with an Amount, Percent and Begin Date column for each source code.
- **Vendor reports.** Open Vendor reports from the workspace menu and choose a vendor to see what files to look for and which reports are available.
- **John Hancock EHCD Loan Source.** The app now builds the Loan Source sheet from the Administrative Report. It takes the loan fund's lines and splits each loan by Portion.
- **Case overview.** See your source files, case details, available worksheets and review messages together. Use the workspace menu to move between them as you prepare your export.
- **Save case summary.** Download the case details, totals, mapping status and worksheet names as a short text file for handoff.
- **DC Summary from the Plan Review Document.** Load a Plan Review Document and get one clean table of how the plan is set up: eligibility, vesting, contributions, loans and more. Useful when the plan isn't built in the system yet.
- **DC Summary from the Onboarding Package too.** Load an Onboarding Package and the same table fills in from its tabs, including Source Mapping and Loan Information. Where the new plan differs from the old one, the old answer is shown next to it.
- **What's new.** This page. The app now keeps a running history of every update.
- **Updated training video** showing all of version 1.0.
- **Milliman codes spelled out.** Milliman files are full of short codes. Each coded column now has a column next to it that says what the code means, so you don't have to look it up.
- **Milliman balance check.** If you have Milliman's balance report, drop it in with the export. The app tells you whether the totals match by fund and by source. It's optional.
- **Save file outline.** When a file shows warnings, you can save a picture of its shape to send for troubleshooting. Every letter is written as A and every digit as 9, so it holds no real names or numbers. A big file takes a moment, and a link to the finished outline stays on screen in case the save doesn't start by itself.
- **Empower source and fund names.** Load Empower's summary file along with the data file. The Fund and Source Breakdown sheet now shows the name of each source and fund next to its code. The names come from Appendix C and D at the end of the summary file.
- **Loan sources are checked against the loan.** For every vendor that gives a loan balance by source, the app now adds up each loan's sources and compares them with the balance on the Loan Header. If they don't match, the numbers are left exactly as the vendor sent them, and the loan is listed on a new tab called Loan Source Check, which says how far off it is. If every loan matches, the tab doesn't appear. Empower is the one exception: its sources are worked out by the app, so they are adjusted to match instead.
- **Loan Header and Loan Source come out ready to import.** When you save each supporting sheet as its own file, Loan Header and Loan Source are now saved as text files with a pipe ( | ) between the columns. The column names stay on the first line. No more saving as CSV and swapping the commas in Notepad. The Loan Source tab has only the import columns. Anything the app wants to tell you about a loan is on the Loan Source Check tab instead.
- **Empower year-to-date contributions.** Empower sends a contributions record that the app used to skip. It now reads it and gives you a YTD Contributions sheet: one line per person, with a column for each source.
- **John Hancock loans.** The Loan Details tab in John Hancock's discontinuance file is now turned into a Loan Header and a Loan Source sheet. The header adds up each loan's sources to get its outstanding balance. John Hancock sends those amounts as negatives, so the app shows them as positives.
- **Milliman balances from the price file.** Milliman's export holds share counts, not dollar balances. Drop Milliman's price file in with the export and the app multiplies each fund's shares by its price to get the balance. Those balances are used everywhere, including the check against the balance report. The fund names from the price file show on the Fund and Source Breakdown sheet. If the price file is missing, or a fund has no price, the app says so plainly.
- **Milliman loans.** Drop Milliman's loan report (the Employee Loan Payment Schedule) in with the export, or add it afterward. You get a Loan Header, a sheet with one line per loan, and a sheet with every scheduled payment. The Loan Source comes from the export's loan balance lines: each source's original amount less what has been paid back. If a loan's sources don't add up to its balance on the Loan Header, the Loan Source Check tab says by how much.
- **Voya ADP.** Drop in Voya ADP's dcfile and you get Participant Info, Fund Balance, Loan Header, Loan Source, the conversion amounts, each loan's highest balance in the last 12 months and year-to-date contributions. Add the ADPCONRPT spreadsheet too and the app checks the balances against it by fund and by source. Codes such as payment frequency and loan status stay exactly as Voya wrote them.
- **BPAS.** Drop in BPAS's deconversion spreadsheets and you get Fund Balance, YTD Contributions, Loan Header and Loan Source, plus a tab for each spreadsheet as it came in. Only open loans go on the Loan Header. The loading note tells you if any of the nine spreadsheets are missing.
- **John Hancock EHCD Template.** Drop in the EHCD Template workbook and you get Fund Balance, Loan Header, Deferrals, Roth Basis, Prior Year and CIT Elections, plus a tab for each sheet in the workbook. Headers split over several rows are read as one. When two columns share a header, such as the fund name and the percent on the elections tab, each gets its proper name from John Hancock's file guide. CIT Elections leaves out each election set's TOTAL line. Codes such as payment frequency stay exactly as John Hancock wrote them. The loading note tells you which sheets are missing.
- **Alerus balance check.** Drop in Alerus's Participant Valuation Summary with the other files, as a PDF or a text file. Its year-end balances show on their own tab, and the app checks each person's balance against the BALALLOC file. It tells you who doesn't match. The forfeiture account is only on the summary, so the app names it and its amount instead of calling it a mismatch.
- **One America valuation summary.** Drop in One America's Participant Valuation Summary text file and you get balances by person, fund and source, plus elections. The activity codes beside each amount, such as D for dividend or X for transfer, come through exactly as One America wrote them, and so does each person's status code. The Plan Data and Plan Record Key files are accepted and kept for reference, but not read yet.
- **Voya Omni files.** Voya's Omni files that end in _tabbed.txt now load under Voya. You get the usual sheets plus a tab for each file. Fund balances are worked out as shares times price, plus any cash. The app checks the loans two ways: against the Loan By Balance by Source report, and against each loan's balance on the loan header. It tells you if anything is off. The Auto Enrollment and Allocation Model reports are set aside for now, and the app says so.
- **Voya Omni Summary and Valsum.** Drop in the plan's Summary workbook and the app uses its prices for the fund balances, with every decimal, not just the two Excel shows. It then checks the balances against the Summary fund by fund and against the wire's account balance total. Drop in the Valsum too and the app checks each person's balance against it. Each check tells you whether it passed or who is off.

- **Source names on year-to-date sheets.** When a mapping file is loaded, the year-to-date sheets show the Transamerica source name instead of the vendor's code. This covers Ascensus and Empower. Balance sheets still show the codes.
- **Ascensus Deferrals, one row per person.** Each person gets one row, with a column for each money type showing their contribution rate. With a mapping file, the columns use the source names.

### Better
- **Clearer totals check.** The tables that compare the vendor's summary with the participant records use the normal app font, line up, and say plainly where each number comes from: Vendor's summary, Participant records and Difference.
- **Extra sources on the mapping are now a warning.** A Source Mapping row with no SRC I and nothing filled in from E to J is flagged as an unmapped extra source instead of failing the check. If E to J have entries but SRC I is blank, it still fails.
- **#N/A ref numbers are now a warning.** A TR Ref No of #N/A on Fund Mapping is treated as blank, with a warning that the lookup likely came out wrong.
- **Alight YTD and Deferrals read by name.** YTD now shows each person's year-to-date contributions by source name and one total for hours. Deferral columns use the source name instead of its number.
- **Cleaner totals on Review.** The Not in grand total box is gone, so Participants, Grand total and Lines read line up evenly.
- **Faster export.** Saving is about twice as fast on big files. The full workbook now arrives first, and the other files follow right after.
- **Clear mapping check.** Once the mapping workbook is checked, Files shows a big green check with the file name. Clicking it no longer opens the file picker. Use Replace mapping to load a different one.
- **Scroll through the sheets on Review.** Arrows on each side of the sheet tabs move through them, and the mouse wheel scrolls them too. The tabs now line up with Checks and Breakdown.
- **One balance sheet, not two.** The Balance Export sheet is gone for every vendor. CIT Balances has the same numbers, so it was a repeat.
- **Loan fund left off CIT Balances.** For every vendor, the loan fund no longer shows up on CIT Balances. Loan money stays on Loan Source.
- **TIAA loan interest rates as percents.** The Loan Header now shows 8.5 instead of 0.085.
- **Fidelity Loan Header.** Final Payment Due Date is now filled in from the loan's final payment date.
- **Fidelity Prior Year removed.** Fidelity no longer gets a Prior Year sheet.
- **BPAS YTD.** YTD now has a column for each source. When the source file has year-to-date contributions, they come from there.
- **BPAS loans.** The Loan Header no longer has a Status column. For a defaulted or deemed loan that still has a balance, the default date is the loan inactive date and the deemed amount is the balance. Loan Source now reads the source from the last character of the fund id and splits each loan's balance across its sources so the pieces add up exactly.
- **Ameritas Roth Basis** shows the first Roth year only, not the full date.
- **Ameritas CIT Elections** leave out funds with a 0% election.
- **Alerus loans.** Paid-off loans are left off the Loan Header, and the interest rate reads as a percent (5.25, not 0.05). Loan Source now has the loan index, and each loan's Loan Fund money is split by source, using each loan's share of what the person owes.
- **Nationwide and American Funds Prior Year.** Each person now gets one Prior Year amount: their money types added together.
- **Nationwide and American Funds deferrals.** Deferral percents now read as percents. A 5.5% deferral shows 5.5, not 0.055.
- **Nationwide and American Funds first contribution date.** Roth Basis now shows just the year.
- **American Funds Deferrals sheet.** American Funds now gets a Deferrals sheet, like Nationwide.
- **John Hancock Deferrals, trimmed.** When the file has the deferral supplement, the Deferrals sheet shows just the Social Security Number, the deferral and Roth percents, the flat-dollar deferral and the Roth amount. Nothing else.
- **John Hancock positive totals.** On a discontinuance file the Fund and Source Breakdown and CONV FILE now show balances as positive numbers.
- **John Hancock Loan Header.** The Loan Status column is gone.
- **Principal in-kind transfers.** Funds moving over in kind now show up in the conversion file and the CIT balances. They are marked as in-kind and kept out of the wire amount.
- **Principal dates and interest rates.** Every date now comes out as a real date, including ones written like 1/15/2024. Interest rates are rounded to two decimals.
- **Principal non-qual deferrals.** The Deferrals sheet is now one line per person. Each kind of pay (base salary, bonus and so on) gets its own column with the person's latest election. If anyone elects a dollar amount instead of a percent, that pay type gets a separate dollar column.
- **Source hierarchy can go as high as you need.** Column M on the mapping takes any whole number, and two sources can share a number.
- **No more mapping header warnings.** The app no longer complains about column names on the mapping. It only checks what is in the rows.
- **Replace files keeps your case.** Replace files now clears only the vendor files. The case number, plan name and mapping stay put.
- **Exports go to Downloads unless you pick a folder.** The app no longer remembers the last save folder or the extra-files box after it closes, and the save message names the folder more clearly.
- **John Hancock Administrative Report in Excel.** Drop it as the Excel file you get. You no longer have to save it as a CSV first.
- **John Hancock loan payment.** On the discontinuance file, the Loan Header's payment amount now comes from Last Payment on the loan summary tab.
- **Empower fund totals line up.** Some Empower files add a 1 to the end of each fund code. The app now drops that 1, so the totals check matches each fund to the summary instead of listing it twice.
- **Ascensus YTD has one row per person.** Each money type gets two columns, one for calendar year to date and one for plan year to date, for example "01 - YTD" and "01 - Plan YTD".
- **CONV FILE totals are rounded to cents.** Every Total on the CONV FILE sheet now has at most 2 decimal places.
- **Voya Omni tabbed files can have any name.** The app now tells a tabbed file by what is inside it, not by its exact name. A file named PF.txt or "Price tabbed.txt" reads the same as the usual long name, as long as the report (PF, LH, Price and so on) is somewhere in the name.
- **Empower sheets are one line per person.**
  - Deferrals: each deferral type gets its own Percent and Amount columns (Before, Roth, After). The default flag, increase rate and next scheduled change come from the Before election only. Percent and Amount show the rate in effect today. A raise scheduled for later doesn't replace it; it only fills in the increase rate and the date of the next change.
  - YTD Contributions: one column per source (such as BTK, ERM and RTH) with the year's total.
  - YTD: each person's most recent hours.
  - Prior Year: last year's hours and pay.
  - Years of Service: now a sheet of its own.
- **Upload files come out named and shaped the way the upload system wants.** When you save each supporting sheet as its own file:
  - CIT Balances is a text file named like CIT_BALANCE_670024_00001_Standard.txt. Every column keeps its set width, so it lines up for the upload.
  - Loan Header and Loan Source are named like CITS Loan Header 670024_00001.txt.
  - The CONV file is now a text file too, named like CONV_FILE_670024_00001.txt.
  - Elections is a text file named like TOELECTIONS - 670024_00001.txt.
- **CIT Balances shows the region.** A new Region column says TDA for case numbers that start with T, and CORP for everything else.
- **Elections has a new layout.** It's now Social Security Number, Fund, Source, Percentage and Default Indicator, with N in the last column on every line.
- **Good news no longer looks like a warning.** When a loan report reads cleanly, the app notes how many loans it read and that every payment schedule adds up. Those two notes used to turn the Discarded lines count red. They are still listed, but the count stays at zero unless something needs a look.
- Studio uses one built-in font family across screens. Case numbers and codes have evenly spaced characters so they are easier to check.
- The workspace menu has larger illustrated icons. To open a merger compare, drop its PDF into Studio.
- **Empower and Milliman load times.** Large files do less work preparing balances and summary sheets. After loading, Source files shows how long each step took so you can tell where a slow case spent its time.
- **Large files open faster.** Studio reads just the rows it needs for each supporting-sheet preview. Show All and Excel exports still include every row. Studio also checks a workbook’s tab names without unpacking every sheet to identify Principal files.
- The overview banner now shows the plan name, case number and file and worksheet counts against an engraved pattern.
- **Totals that don't match are now hard to miss.** When a vendor's totals don't match what the app added up, a red bar appears above the report and says what is off. One click takes you to the numbers. Before, this was tucked away in the Summary tab.
- **Milliman reads more than one file.** Drop several Milliman files at once, or add one later, and they are all read together.
- **The file outline shows more.** When a file's lines run longer than the app expects, the outline now maps out where each column sits. For Milliman it also counts how many funds agree with the balance report. Still no real names or numbers in it.
- **Big files load faster.** After reading a file, the app was quietly building the whole Excel export just to show the preview. It now builds only what the preview shows. A large test file loads about a third faster. The export itself is the same.
- **957 Prior Year takes the text version of the report.** It used to recognise the 957 only as a PDF. Now you can drop in the text file the vendor sends. Milliman sends theirs with a .t957 ending, and it works as it is. No renaming.
- **Saving to your own folder shows its progress.** The export window counts the files off as they land ("3 of 10 files saved so far..."), so you can see it working instead of a plain "Saving...".
- **Big Excel files open much faster.** Some workbooks carry formatting far below the last row of data. The app used to crawl through every one of those empty rows. A test price file like that now opens about nine times faster. This helps every vendor that sends Excel files.
- **Milliman funds with no price get one from the balance report.** If the price file leaves out a fund, and you also loaded the balance report, the app works the price out from the report and fills in the balances. It tells you which funds it did this for. Their balances add up to the report's total to the cent. Those funds can't be double-checked against the report, since the report is where their numbers came from.
- **Milliman's loan fund is counted again.** A fund that holds dollars but no shares, like the loan fund, has nothing to multiply by a price. The app now uses the dollar amount the export gives for it, so it adds up and matches the balance report. The app names the funds it did this for.
- **Load times name the slowest file.** When a load is slow, the load times now say which file took longest to read.
- **A shorter DC Summary from the Plan Review Document.** About thirty fields the team doesn't need are left off, such as Plan Number, Plan Year, the compensation details, catch-up contributions and Minimum Loan Amount. What's left is the part you use.

### Fixed
- **Empower summary totals.** Some funds and sources in the Empower summary file were read as 0.00, so the totals check flagged them as off. The app now reads the right column every time.
- **Partial Empower files.** Empower files with extra words in front of the name (like a PARTIAL extract for one division) are now recognized instead of showing "Vendor Not Recognized".
- **Zero balances ignored.** Sources or funds that add up to zero in the vendor file no longer show as missing from the mapping file.
- **No more wrapped text when pasting.** Copied totals now paste into Excel without wrap text turned on.
- **Case details lined up.** Case number, plan name and vendor now sit in three even boxes across the Files step. The plan name box no longer runs into the vendor box.
- **Case number added after loading.** If you typed the case number after loading the files, the sheets on Review showed a blank Case Number. They now fill in as soon as you finish typing it.
- **TIAA CIT Balances.** This sheet came out empty. It now fills from the ACCUM file's transfer amount, by fund code and source.
- **TIAA SSNs on Prior Year.** Prior Year (and the other automatic TIAA sheets) now fill in the Social Security Number.
- **Principal SSNs on every sheet.** Some Principal files name the SSN column differently on each tab, leave its header blank, or leave it off and only give an ID number. The app now finds the SSN anyway, and fills it in through the ID number or name when a tab doesn't have one. Loan Source, Prior Year, CIT Balances, CIT Elections and Roth Basis all get SSNs again. The load notes say how each tab's SSNs were found, or list the tab's column names if they couldn't be.
- **Principal loan dates.** Loan Start Date is found under more names (issue, disbursement, effective, and short forms like "Dt"). The Loan Header now ends with Final Payment Due Date, from the maturity or payoff date. When the loan tabs spell their column names a little differently, the Loan Header is still filled in past the index.
- **Principal Loan Source.** Each source's amount is the loan balance times that source's split. Source codes and loan index now fill in even when the loan split tab numbers loans differently.
- **Principal Roth Basis.** Roth Basis shows the amounts, not just the year. Roth money is also found when Gross Contributions has a column per money type instead of a type column. If no Roth is found, the notes list that tab's column names.
- **BPAS default date.** It was picking up the last payment date. It now uses the loan inactive date.
- **BPAS loan index.** Loan Source now shows the same loan index as the Loan Header.
- **Ameritas census, missing address.** When a person has no address on file, their contribution line no longer ends up in the City column. City, state and zip are left blank.
- **Ameritas Other column.** It now shows one plain number per row, with minuses where the report shows them, instead of amounts with code letters strung together.
- **Alerus dates.** Dates on every Alerus tab now read MM/DD/YYYY instead of showing as numbers.
- **CIT Balances for Nationwide and American Funds.** CIT Balances now shows each person's balance. Before, American Funds' came out empty and Nationwide had none.
- **ADP amounts and percents.** Amounts and percents on the participant, loan and highest-loan-balance records were 100 times too big. They now read right: a deferral of 0600 is 6%. Fund balances were already right and haven't changed.
- **ADP highest-loan-balance date.** The trade date (for example 2409) now reads as month and year: 09/2024.
- **ADP Loan Source.** Each line now shows one amount: the original loan amount, less the principal and interest repaid.
- **ADP Deferrals.** The sheet is now one clean row per person: Before-Tax, After-Tax and Roth deferral percent.
- **ADP R957 stays ADP.** Loading the ADP R957 report no longer switches the source to Milliman.
- **John Hancock CIT Balances.** This sheet was switched on but never came out for John Hancock. It now does.
- **John Hancock Social Security Numbers and loan payments.** Roth Basis and YTD now show each person's Social Security Number, and the Loan Header picks up the last payment from the Loan Summary tab, even when John Hancock words those columns differently.
- **Principal non-qual Social Security Numbers.** The Deferrals and CIT sheets showed blank Social Security Numbers for the non-qual Principal file. They now come through.
- **Drag and drop after the first files.** You can now drop more files, or a mapping, anywhere on the page after the first set is loaded.
- **TIAA Indicative dates and zeros.** Contribution dates that showed as numbers like 20261113.00 now show as dates. Values that are all zeros, like no years of service, are left blank.
- **Dates show as dates.** Dates on the Loan Header and the other sheets showed as long numbers on screen. They now show as normal dates, like 1/15/2024. TIAA dates also come out as real dates in the export, and its empty dates are left blank.
- **TIAA amounts with commas.** TIAA writes bigger amounts like 1,102.99. Those used to come through as text with a warning on each one. They now come through as numbers.
- **TIAA fund totals as a CSV.** The fund totals report is picked up when it comes as a .CSV file, not only as a spreadsheet.
- **TIAA codes without the = sign.** Fund and source codes showed with an = in front, like =F. The = is gone now.
- **TIAA loans tab.** The loans tab started with a row of field codes like LH300, which also set off warnings. That row is skipped now.
- **TIAA Original Status is optional.** The app no longer waits on the ORIGSTAT file, since TIAA doesn't always send it. It is still read when it comes.
- **Alight source code column.** On the Contribution Rate Elections tab, the source code column was wrongly called Contribution Rate. It is now Source Code.
- **Opens properly from email.** The copy sent to work came through with some symbols turned into question marks, which left the screen grey and half-built. The app no longer uses any symbols email can damage.
- **Onboarding Packages open in Plan Documents.** Add an Onboarding Package to see its DC Summary, including the Source Mapping details.
- **Voya Omni checks both participant lists.** The balance check flags people who appear in only one report and shows any balance differences for people in both.
- **John Hancock balances from the Administrative Report.** They came out as 0. They now show each fund's ending balance, with the loan fund left out.
- **John Hancock loans from the Loan Transfer Details tab.** Real discontinuance files call the loan tab Loan Transfer Details. The app now builds the Loan Header and Loan Source sheets from it, the same as from a tab called Loan Details.
- **Empower fund codes keep their last character.** Fund codes were cut short by one letter, so TGT2050 showed as TGT205. They now come through in full on every sheet.
- **Mapping file can go in with Add files.** If you added the mapping workbook with Add files, or dragged it onto your files, the app mistook it for a vendor file. Your vendor files showed "Vendor Not Recognized" and the reports went away. Now the app spots the mapping workbook, sends it to the mapping check, and leaves your vendor files as they were.
- **TRUE and FALSE stay TRUE and FALSE.** In Excel files, cells that said TRUE or FALSE were coming through as 1 and 0. They now read the way Excel shows them. This applies to every vendor.
- **A full Milliman set is recognized, 957 included.** Dropping the export, price file, balance report, loan report and 957 together brought up "Vendor Not Recognized". The 957 now goes in with the rest, and its yearly totals show up as one more tab in the same workbook. A 957 dropped by itself still works the way it did. Its "as of" date and "check passed" notes no longer turn the Discarded lines count red.
- **Milliman Annual Financials read right further along the line.** Newer Milliman exports slip one extra character in front of each amount from the 17th one on. Usually it's a blank, sometimes a letter like A. The app was reading it as part of the number, so those columns came out wrong and every line raised a warning. It now skips that character and reads each amount from where it really sits. Real Milliman lines go on much further than the layout the app has, so the rest of each line still isn't read. The app notes this when it happens.
- **Vesting schedules from the Plan Review Document now read properly.** The vesting schedule could come out as one long run of text. The app now gives one line for each contribution type, with the schedule it uses and the percent for each year. For example: Matching Contribution #1, Option 6: 0% / 20% / 40% / 60% / 80% / 100%.
- **Empower loan sources now add up to the loan.** Empower gives each source a percent of the loan, and the pieces didn't always add back up to the outstanding principal on the Loan Header. Some loans were off by pennies, some by a couple of dollars. The Loan Header is treated as the right number. When a loan's sources are off, the difference is shared evenly across that loan's sources so they match. Every row that was changed is listed on the Loan Source Check tab with how much was added or taken off. If nothing needed fixing, the tab doesn't appear.
- **Milliman dates were losing their last digit.** In some Milliman files, dates came through one digit short and showed up as warnings. They now read as proper dates.
- **Milliman files no longer warn about short lines for no reason.** Milliman leaves off the blank space at the end of each line, and the app was counting every one as a warning. It now warns only when a line is really cut off.
- **Milliman files dropped with a price file are now recognized.** Dropping the export and the price file together could bring up "Vendor Not Recognized". The app now knows the price file by what is inside it, whatever it is called.
- **Milliman 957 totals were coming out too high.** Under each person, Milliman prints two extra tables: one of share counts and one of cost. The app was adding those in as if they were dollars. It now passes over them.
- **Big plan totals on a 957 are read.** When a total is long enough to print touching the letter beside it, the app missed it and the check against the plan total could fail for no reason.
- **Alerus loan codes stay as written.** The Loan Header was changing Alerus's payment frequency and loan status codes into words. They now come through exactly as Alerus wrote them.
- **The One America summary is recognized as One America.** Its file name looked like an Ameritas file too, so the app couldn't decide and read it the wrong way. It now goes straight to One America.
- **An Alerus summary added later stays with Alerus.** Adding the Valuation Summary after the other Alerus files used to start a different vendor. It now joins the files already loaded.
- **The app tells you when it couldn't use your folder.** If the browser won't let the app save into the folder you chose, the files go to Downloads. The export window now says so, where before it didn't mention it.
- **Ascensus is now checked on a practice file.** A made-up Ascensus conversion file, built from the screens you shared, now runs through the app with every check. It turned up three problems, now fixed. The SSN was blank on both CIT tabs. Deferrals showed after-tax amounts instead of each person's contribution rate. Prior Year had balances run together with semicolons. Deferrals now lists each person's rate by money type. Prior Year now holds only the prior-year columns from the Indicative tab.

## Version 1.0 — November 16, 2026
**Workbook Studio becomes the official team app.**

### New
- **One app for everyone.** Workbook Studio is now the single app the team uses.
- **Practice copy** with a made-up case already loaded, for training and demos.
- **Merger compare.** Turn a merger compare PDF into a spreadsheet in one step. The file never leaves your computer.
- **Plan documents.** Drop in a plan document and the app pulls out the key plan details for you.
- **OneAmerica FINAL workbooks** can now be read, with a warning if the loan numbers don't add up.
- **How it's read.** See exactly where each column comes from in the vendor's file.

### Better
- **Every update is now checked automatically** against sample files for every vendor, so a fix for one vendor can't quietly break another.

## Version 0.11 — November 16, 2026
**More control over exports.**

### New
- **Save sheets as separate files.** Each supporting sheet can save as its own file, next to the full workbook.
- **Pick your save folder.** Choose where exports go, and the app remembers it.
- **Loan reports for Alerus and Ameritas.**

## Version 0.10 — November 9, 2026
**Alerus is added.**

### New
- **Alerus files** can now be read, with the clean-up done for you (leading zeros, blank dates, code descriptions).

### Fixed
- Alight files sent one per record type now read correctly.
- Roth basis numbers are corrected for vendors that send their own.

## Version 0.9 — November 6, 2026
**Prior-year totals.**

### New
- **957 Prior Year.** Read the 957 valuation PDF and get each person's yearly totals, checked against the plan total.
- **Roth rollover split** in the Roth Basis sheet.

## Version 0.8 — November 2, 2026
**Smoother loading and a fuller preview.**

### New
- **Empower Roth Basis.**
- **Add more files any time** without losing the ones already loaded.
- **The preview shows everything** that will be in the export.

### Better
- Fund codes now match across every sheet.
- The breakdown shows sources and funds side by side.
- Paychex loans are listed once per person and loan.

## Version 0.7 — October 29, 2026
**Smarter mapping checks.**

### New
- **Conversion type.** Export asks whether it's Cash, Mapping, Transfer in kind, or a mix, and builds the right sheets.
- **Split funds.** A fund going to several new funds is divided correctly, down to the penny.
- **Older Excel mapping files** (.xls) are accepted.

### Better
- **Mapping checks look at the actual data,** not just the headings, and explain what's wrong.
- **A fund missing from the mapping now stops you** instead of quietly going to cash.
- The fund picker is clearer about what still needs attention.

## Version 0.6 — October 23, 2026
**Alight is added.**

### New
- **Alight files** can be read, with names filled in from Alight's data dictionary and a count check.

## Version 0.5 — October 17–19, 2026
**The Data Parser App.**

### New
- **A Title Page** listing everything in the workbook.

### Better
- **Case number and plan name are required** before export, and case numbers follow the house format.
- **Skipped lines are explained,** so you know what was set aside and why.

### Fixed
- Title Page headings no longer get cut off in Excel.

## Version 0.4 — October 16, 2026
**Roth basis and rollovers.**

### New
- **Roth Basis sheet** for Ascensus.
- **Special Rollover Breakout** for Fidelity.

## Version 0.3 — August 14–16, 2026
**Five more vendors and more complete files.**

### New
- **American Funds, Voya, TIAA, John Hancock and Principal** can be read.

### Fixed
- **Empower, ADP and Nationwide were missing columns.** Every column is now read, and ADP negative balances show correctly.

### Better
- A cleaner look across the app.

## Version 0.2 — July 7, 2026
**Version history begins.** From here on, every change is saved and tracked.

## Version 0.1 — June 2026
**The first builds.**

### New
- Export into the Transamerica workbook.
- Mapping file checks.
- Summary tabs for Fidelity, Newport, Empower and ADP.
- Drop a vendor's whole set of files at once.
