"""Sentence-fluency pass on the Ladder site copy, 2026-12-11.
Every replacement is an exact string and must match the stated number of times.
The Thinking page (can-your-company-be-read.html) is not opened."""
import sys, io

ROOT = "/home/claude/work/Ladder/site/"

EDITS = {
"index.html": [
 # hero lede, meta description and og:description
 ("Ladder brings the expertise of an experienced executive team to your startup.",
  "Ladder brings the expertise of a senior executive team to your startup.", 3),
 ("<p>With the brain connected, Claude and ChatGPT work from your own customers, contracts and decisions. Any agent or workflow you build starts from the same context.</p>",
  "<p>Once the brain is connected, Claude and ChatGPT know your customers, your contracts and your decisions, and any agent or workflow you build starts from the same context.</p>", 1),
 ("<p>Ladder carries what an experienced executive brings to every core function: go-to-market, product, operations, people, legal, capital, finance, engineering, AI operations, compliance and vision. It reads your company against that, shows what is in place and what is missing, and drafts what it can for you to approve.</p>",
  "<p>Ladder carries the standards that experienced executives bring to each core function: go-to-market, product, operations, people, legal, capital, finance, engineering, AI operations, compliance and vision. It reads your company against those standards, shows you what is in place and what is missing, and drafts what it can for you to approve.</p>", 1),
 ("<dd>It exists and falls short.</dd>", "<dd>It exists but falls short.</dd>", 1),
 ("<p>Once a function has what it should have, some of its work can be improved or handed to AI. Ladder shows you which, checked against your own board, and helps where you want it.</p>",
  "<p>Once a function has what it needs in place, some of its work can be improved with AI or handed over to it. Ladder shows you which work is ready, based on what it found in your company, and helps you automate it where you choose.</p>", 1),
 ("<span>The monthly close, the board numbers and the ledger kept in step.</span>",
  "<span>Books closed each month, board numbers prepared and the ledger kept current.</span>", 1),
 ("<span>Contracts filed, with their dates and obligations tracked.</span>",
  "<span>Contracts filed, key dates tracked and obligations kept in view.</span>", 1),
 ('<div class="setup-head">What setting it up asks of you</div>',
  '<div class="setup-head">Who does what</div>', 1),
 ("<li>Approve access to the places your company's knowledge lives.</li>",
  "<li>Approve access to the places where your company's knowledge lives.</li>", 1),
 ("Anything it drafts is labeled as generated, and the board can be limited to your own material.",
  "Anything it drafts is labeled as generated, and you can have your company assessed on your original material alone.", 1),
 ("Documents that need a lawyer's or an HR review wait until that review is recorded.",
  "Documents that need review by a lawyer or by HR wait until that review is recorded.", 1),
 ('are in a <a href="https://github.com/agshipley/Ladder">public repository</a>. No customer material is in it.',
  'are in a <a href="https://github.com/agshipley/Ladder">public repository</a>. It contains no customer material.', 1),
 ('<p class="fineprint">The research method, the checks on every draft and the kinds of gap Ladder closes are in the <a href="docs.html">docs</a>.</p>',
  '<p class="fineprint">The <a href="docs.html">docs</a> cover the research method, the checks on every draft and the kinds of gap Ladder closes.</p>', 1),
 ('<p class="feature-d">The essay behind Ladder, and a test any company can run on itself.</p>',
  '<p class="feature-d">The argument behind Ladder, and a test any company can run on itself.</p>', 1),
 ('href="can-your-company-be-read.html">Read the essay</a>',
  'href="can-your-company-be-read.html">Read more</a>', 1),
],
"demo.html": [
 ("<p>Example Co. is invented: a seed-stage B2B software company. The verdicts and the checks on each draft are the ones the product uses.</p>",
  "<p>Example Co. is an invented seed-stage B2B software company. The verdicts and the checks on each draft are the same ones the product uses.</p>", 1),
],
"docs.html": [
 ("how a draft gets made and how your material is handled.",
  "how a draft is made and how your material is handled.", 1),
 ("<p>The list for each function was researched before it was written. It draws on the law where the law sets a requirement, on the standard documents that investors and companies transact on, on the methods practitioners in each function use, and on security frameworks such as SOC 2. It was then tested against the documents of a real seed-stage company.</p>",
  "<p>The list of what each function should have was researched before it was written. It draws on the law where the law sets a requirement, on the standard documents that investors and companies use, on the methods that practitioners in each function follow, and on security frameworks such as SOC 2. It was then tested against real company documents.</p>", 1),
 ("<p>It is written for seed-stage B2B software companies in the United States, so a young company is measured against what a company of its age should have.</p>",
  "<p>The list is written for seed-stage B2B software companies in the United States, so a young company is measured against what a company of its age should have.</p>", 1),
 ("<b>A separate AI reviewer reads it as the person who will receive it.</b> It is given nothing but the finished document, and anything that reader would not accept is sent back.",
  "<b>A separate AI reviewer reads the draft as its recipient would.</b> The reviewer is given nothing but the finished document, and anything a recipient would not accept is sent back.", 1),
 ("Drafts are approved one at a time, and documents that need a lawyer's or an HR review wait for it.",
  "Drafts are approved one at a time, and documents that need review by a lawyer or by HR wait for it.", 1),
 ("<h3>Four kinds of gap, each closed its own way</h3>",
  "<h3>Four kinds of gap, each closed in its own way</h3>", 1),
 ("<p>Ladder drafts it from your own material. A person approves it before it counts.</p>",
  "<p>Ladder drafts it from your own material, and a person approves it before it counts.</p>", 1),
 ("<p>Ladder supplies the template and the cadence. The board changes when later material shows the routine running.</p>",
  "<p>Ladder supplies the template and the cadence, and counts the routine as running once later material shows it.</p>", 1),
],
"assets/sample.js": [
 # the three sample answers on the home page
 ('{ main: "Revenue is ahead of plan", sub: "October closed at $84,000, up 6% on September",',
  '{ main: "Revenue is ahead of plan.", sub: "October closed at $84,000, up 6% from September.",', 1),
 ('{ main: "Your largest account is up for renewal", sub: "Corvane renews January 15, and either side can give notice until November 16",',
  '{ main: "Your largest account is up for renewal.", sub: "Corvane renews January 15, and either side can give notice until November 16.",', 1),
 ('{ main: "The deck and the model disagree on contract value", sub: "the deck says $48,000 and the model computes $36,200 from the 27 closed deals",',
  '{ main: "The deck and the model disagree on contract value.", sub: "The deck says $48,000, and the model computes $36,200 from the 27 closed deals.",', 1),
 ('close: "Settle the contract value definition before the meeting. A director who reads both documents will ask." },',
  'close: "Settle the definition of contract value before the meeting. A director who reads both documents will ask." },', 1),
 ('sub: "renews February 28, paid its last two invoices late and never finished onboarding",',
  'sub: "renews February 28, paid its last two invoices late and never finished onboarding.",', 1),
 ('sub: "renews March 20, and its amendment cut the seat count by a third",',
  'sub: "renews March 20, and its amendment cut the seat count by a third.",', 1),
 ('{ main: "Corvane Logistics looks healthy", sub: "largest account, onboarding complete, published case study",',
  '{ main: "Corvane Logistics", sub: "looks healthy. It is the largest account, its onboarding is complete and its case study is published.",', 1),
 ('lead: "Here is a first draft. It joins the October board deck, the budget and the product roadmap.",',
  'lead: "Here is a first draft, built from the October board deck, the budget and the product roadmap.",', 1),
 ('close: "No document names an owner for the SOC 2 work. The plan marks it as unassigned." }',
  'close: "No document names an owner for the SOC 2 work, so the plan marks it as unassigned." }', 1),
 # automation menu
 ('note: "Calls can go into the brain now. Syncing them to a CRM waits on a pipeline system of record.",',
  'note: "Calls can go into the brain now, but syncing them to a CRM waits on a pipeline system of record.",', 1),
 # demo answer
 ('close: "The three sources define contract value differently. Nothing in your documents says which definition the company uses."',
  'close: "The three sources define contract value differently, and nothing in your documents says which definition the company uses."', 1),
 # findings
 ('"No document defines recurring revenue, the contents of CAC, or how retention is computed."',
  '"No document defines recurring revenue, what counts toward CAC, or how retention is computed."', 1),
 ('"Monthly board slides report revenue and pipeline. The figures change definition between months."',
  '"Monthly board slides report revenue and pipeline. The definitions behind the figures change from month to month."', 1),
 ('"Salary bands exist for engineering. Other functions are set case by case."',
  '"Salary bands exist for engineering. Pay in other functions is set case by case."', 1),
 ('found: "No document defines recurring revenue, what is counted inside CAC, or how net and gross retention are computed.',
  'found: "No document defines recurring revenue, what counts toward CAC, or how net and gross retention are computed.', 1),
 ('"What is counted inside CAC"', '"What counts toward CAC"', 1),
 ('found: "The pipeline is maintained by hand in a spreadsheet. Deals, stages, and owners are recorded. Two copies of the file exist and nothing in the brain shows which is current. No written rule says who follows up when a new lead arrives.",',
  'found: "The pipeline is maintained by hand in a spreadsheet that records deals, stages and owners. Two copies of the file exist, and nothing in the brain shows which is current. No written rule says who follows up when a new lead arrives.",', 1),
 ('does: "Ladder recommends the class of system and seeds its structure from the spreadsheet.",',
  'does: "Ladder recommends the kind of system and lays out its structure from the spreadsheet.",', 1),
 ('does: "Ladder supplies the scaffold: a review template, a checklist, and a cadence.",',
  'does: "Ladder supplies a review template, a checklist and a cadence.",', 1),
],
"assets/demo.js": [
 ("Example Co. approved access to three of the places its knowledge lives, and Ladder built the brain from them. Three other sources are not connected yet, and the board will say so.",
  "Example Co. approved access to three of the places where its knowledge lives, and Ladder built the brain from them. Three other sources are not yet connected, and Ladder will say so when it assesses the company.", 1),
 ("can ask Claude or ChatGPT about the company and get an answer from its own material. This answer also shows why a brain is only the first stage. The company uses three definitions of contract value, and the brain cannot say which is right.",
  "can ask Claude or ChatGPT about the company and get an answer drawn from its own material. This answer also shows why a brain is only the first stage: the company uses three definitions of contract value, and the brain cannot say which is right.", 1),
 ("Metrics definitions is missing, so Ladder drafts it from Example Co.'s own material.",
  "Example Co. has no written metrics definitions, so Ladder drafts them from the company's own material.", 1),
 ("Once the draft is approved, the document joins the brain and the area is read again on the next board run. The other two areas stay where they are until the system exists and the routine leaves a trail. The board also decides what the company is ready to automate.",
  "Once the draft is approved, the document joins the brain, and the area is read again the next time the board is run. The other two areas shown below stay where they are until the system exists and the routine leaves a record. The board also determines what the company is ready to automate.", 1),
 ('" documents are in the brain. Where the evidence for an area would sit in a source that is not connected, the board reports that it could not see it and leaves the area unscored.</p>"',
  '" documents are in the brain. When the evidence for an area would be in a source that is not connected, Ladder says it could not see the area and leaves it unscored.</p>"', 1),
 ("All three citations are accurate. They show that each document was read faithfully. They cannot show which document describes the company.",
  "All three citations are accurate. Accurate citations show that each document was read faithfully, but they cannot show which document describes the company.", 1),
 ("Every quoted attribution appears word for word in its source.",
  "Every quotation appears word for word in its source.", 1),
 (". The area is read again on the next board run. In this example it comes back In place.</p>",
  ". The area is read again the next time the board is run, and in this example it comes back In place.</p>", 1),
 ('<span class="fb-note">Stage 3. A few items.</span>',
  '<span class="fb-note">Stage 3, a few examples</span>', 1),
 ("<p>To see this on your own company, get in touch.</p>",
  "<p>To see Ladder at work on your own company, get in touch.</p>", 1),
],
}

bad = 0
out = {}
for rel, edits in EDITS.items():
    s = io.open(ROOT + rel, encoding="utf-8").read()
    for old, new, n in edits:
        c = s.count(old)
        if c != n:
            print("MISMATCH", rel, "expected", n, "found", c, "::", old[:70])
            bad += 1
            continue
        s = s.replace(old, new)
    out[rel] = s
if bad:
    sys.exit("nothing written: %d mismatches" % bad)
for rel, s in out.items():
    io.open(ROOT + rel, "w", encoding="utf-8").write(s)
    print("written", rel, len(EDITS[rel]), "edits")
