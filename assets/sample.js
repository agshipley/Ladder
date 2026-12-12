/* Sample company for the public site and demo.
   Example Co. is invented. Every document name, figure and finding below is illustrative.
   Area ids and names follow reference-model/CRITERIA-SCHEMA.yaml (v1.5, 83 areas).
   State labels follow board/src/state-colors.ts. */
(function () {
  "use strict";

  var STATES = {
    in:     { label: "In place",           gloss: "Evidence found, with citations." },
    work:   { label: "Needs work",         gloss: "It exists but falls short of the reference." },
    miss:   { label: "Missing",            gloss: "Ladder looked for it and did not find it." },
    unseen: { label: "We couldn't see it", gloss: "The source is not connected, so the area is left unscored." },
    na:     { label: "Doesn't apply",      gloss: "The area is conditional and the condition is not met." },
    held:   { label: "Held separately",    gloss: "Kept outside the brain by policy." },
    fyi:    { label: "FYI",                gloss: "Reported for context and not scored." }
  };

  /* [id, name, state, one-line finding] */
  var FUNCTIONS = [
    { key: "GTM", name: "Go-to-market", areas: [
      ["GTM-07", "ICP", "work", "A one-line customer description appears in the fundraising deck. No firmographic definition, persona, or buying trigger is written down."],
      ["GTM-08", "Positioning thesis", "in", "A written positioning statement names the category, the alternative, and the reason to choose the product."],
      ["GTM-09", "Market sizing and competitive landscape", "in", "The fundraising deck sizes the market with stated sources and compares four named competitors."],
      ["GTM-10", "Marketing and demand assets", "work", "A website and two case studies exist. No plan or channel record shows how demand is generated."],
      ["GTM-11", "Pipeline system of record", "work", "The pipeline is maintained by hand in a spreadsheet, and two copies of the file exist."],
      ["GTM-12", "Scheduling infrastructure", "work", "Calls are booked from individual calendars. Nothing ties a booked call to a deal."],
      ["GTM-13", "Sales motion and qualification", "work", "Deal stages are named in the pipeline spreadsheet. No document says what qualifies a deal to move between them."],
      ["GTM-14", "Pipeline review and forecast cadence", "work", "A weekly review is described in a kickoff deck. No dated review notes were found."],
      ["GTM-15", "Talk track", "miss", "No written pitch, demo flow, or proof points were found. Sales calls are recorded but not transcribed, so they could not be used as source material."],
      ["GTM-16", "Sales enablement collateral", "work", "A sales deck and a pricing sheet exist. No objection handling or competitive notes were found."],
      ["GTM-17", "Win/loss and churn-reason capture", "miss", "Closed-lost deals carry no recorded reason. No churn notes were found."],
      ["GTM-18", "Onboarding and success milestones", "work", "A customer kickoff checklist exists. No milestones define when a customer counts as onboarded."],
      ["GTM-19", "Support handling", "unseen", "Support runs in Slack, which is not connected. This area is not scored."],
      ["GTM-20", "Metrics definitions", "miss", "No document defines recurring revenue, what counts toward CAC, or how retention is computed."],
      ["GTM-21", "KPI tracking", "work", "Monthly board slides report revenue and pipeline. The definitions behind the figures change from month to month."],
      ["GTM-22", "Segmented targets and funnel model", "work", "Quarterly targets exist as a single company number. They are not broken down by segment or funnel stage."]
    ]},
    { key: "LEGAL", name: "Legal", areas: [
      ["LEGAL-01", "Entity, formation and good standing", "in", "Formation documents and current good-standing certificates are on file."],
      ["LEGAL-02", "Corporate action record", "in", "Board consents cover each major corporate action since formation."],
      ["LEGAL-03", "Financing closing sets", "in", "Complete closing sets are filed for both financing rounds."],
      ["LEGAL-04", "Securities-law compliance", "in", "Securities filings for both rounds are on file."],
      ["LEGAL-05", "IP legal paperwork", "in", "Invention assignment agreements are signed for every employee and contractor on the roster."],
      ["LEGAL-06", "Employment and contractor paperwork", "work", "Offer letters are filed for employees. Agreements were not found for three of nine contractors."],
      ["LEGAL-07", "Executed contracts", "in", "Signed customer and vendor contracts are filed with their amendments."],
      ["LEGAL-08", "Litigation, disputes and claims", "held", "Dispute materials are kept outside the brain by policy. Ladder generates nothing in this area."],
      ["LEGAL-09", "Privacy and data protection", "work", "A privacy policy is published. No record maps what personal data the product holds."],
      ["LEGAL-10", "Website, accessibility and marketing compliance", "miss", "No review of the website's terms, accessibility, or email marketing practices was found."]
    ]},
    { key: "OPS", name: "Operations", areas: [
      ["OPS-01", "Ownership and accountability map", "miss", "No document records who owns which function, system, or recurring obligation."],
      ["OPS-02", "Management operating rhythm", "work", "A weekly leadership meeting has agendas for some weeks. Decisions are not recorded consistently."],
      ["OPS-03", "Goal-setting and review cadence", "work", "Annual goals are written down. No record shows them being reviewed during the year."],
      ["OPS-04", "Documented core processes", "miss", "No runbooks were found for the processes the company repeats, including customer onboarding and employee offboarding."],
      ["OPS-05", "Vendor and procurement management", "work", "Vendor contracts are filed. No inventory lists vendors with owners, costs, and renewal dates."],
      ["OPS-06", "Internal tooling, IT and access", "work", "An access list exists for the main systems. No record shows access being removed when people leave."],
      ["OPS-07", "Project and change management", "in", "Projects run from a shared tracker with owners, dates, and a written approval step for changes."],
      ["OPS-08", "Physical operations", "na", "The company has no physical product, inventory, or facilities."],
      ["OPS-09", "Quality management", "in", "Release checklists and reviews of customer-reported issues are recorded each month."]
    ]},
    { key: "ENG", name: "Engineering", areas: [
      ["ENG-01", "Architecture and technical decisions", "in", "Design documents and decision records in the wiki cover the main systems."],
      ["ENG-02", "Code and development practice", "unseen", "The code repository is not connected. This area is not scored."],
      ["ENG-03", "CI/CD and deploy", "unseen", "The code repository and its pipeline configuration are not connected. This area is not scored."],
      ["ENG-04", "Reliability and incidents", "work", "Two incident write-ups exist. No on-call arrangement or severity scale is written down."],
      ["ENG-05", "Product infrastructure", "unseen", "Infrastructure configuration lives in the code repository, which is not connected. This area is not scored."],
      ["ENG-06", "Data and continuity", "work", "A backup policy is written. No record shows a restore being tested."],
      ["ENG-07", "Dependencies", "unseen", "Dependency records live in the code repository, which is not connected. This area is not scored."],
      ["ENG-08", "Knowledge transfer and developer docs", "work", "A setup guide exists for new engineers. It refers to tools the team no longer uses."]
    ]},
    { key: "FIN", name: "Finance", areas: [
      ["FIN-01", "Bookkeeping, close and the finance stack", "in", "Books are closed monthly in the accounting system, with reconciliations on file."],
      ["FIN-02", "Financial reporting and P&L analysis", "in", "Monthly statements are produced with written variance notes."],
      ["FIN-03", "Budget and financial plan", "work", "An annual budget exists. No record shows it compared against actual results."],
      ["FIN-04", "Financial model", "work", "Two versions of the model are in use. Nothing in the brain shows which is current."],
      ["FIN-05", "Treasury and cash management", "in", "Cash balances and a written policy on where cash is held are on file."],
      ["FIN-06", "Income and franchise tax", "in", "Returns are filed and a named preparer is recorded for each year."],
      ["FIN-07", "Payroll and information returns", "in", "Payroll runs through a provider and year-end forms are on file."],
      ["FIN-08", "Sales-tax nexus", "miss", "No record shows that anyone has asked where the company owes sales tax."]
    ]},
    { key: "PEOPLE", name: "People", areas: [
      ["PEOPLE-01", "Talent acquisition and retention", "in", "Role descriptions, an interview plan, and offer templates are in use."],
      ["PEOPLE-02", "Compensation", "work", "Salary bands exist for engineering. Pay in other functions is set case by case."],
      ["PEOPLE-03", "Onboarding", "miss", "No onboarding plan or checklist was found."],
      ["PEOPLE-04", "Performance and feedback", "work", "A review template exists. Completed reviews were found for one of the last three cycles."],
      ["PEOPLE-05", "Org design and structure", "in", "A current org chart shows reporting lines for every role."],
      ["PEOPLE-06", "Culture", "in", "Written values are referenced in hiring and review documents."],
      ["PEOPLE-07", "Benefits", "in", "A benefits summary is given to candidates with each offer."],
      ["PEOPLE-08", "Employee handbook and HR policies", "work", "A handbook exists. It has not been updated since the company became remote."]
    ]},
    { key: "CAP", name: "Capital", areas: [
      ["CAP-01", "Capital strategy and plan", "work", "Runway is tracked in the financial model. No written plan states what the next round must prove."],
      ["CAP-02", "Cap table and securities record", "in", "A current fully diluted cap table reconciles to the stock ledger."],
      ["CAP-03", "Equity plan and grant administration", "work", "The equity plan and grant approvals are on file. No written process covers how grants are requested and recorded."],
      ["CAP-04", "Valuation record", "in", "A current independent valuation report is on file."],
      ["CAP-05", "Financing instruments record", "in", "Executed instruments are filed for every line on the cap table."],
      ["CAP-06", "Fundraising motion and materials", "in", "A current deck, data room index, and investor list are maintained."],
      ["CAP-07", "Investor relations and reporting", "work", "Investor updates were sent for five of the last twelve months."]
    ]},
    { key: "PRODUCT", name: "Product", areas: [
      ["PRODUCT-01", "Roadmap and prioritization", "work", "A roadmap exists in the wiki and was last updated five months ago. No record shows how items are prioritized."],
      ["PRODUCT-02", "Specs and development process", "in", "Feature specs follow a shared template and link to release notes."],
      ["PRODUCT-03", "User research and discovery", "work", "Interview notes exist for eleven customers. The most recent is from last spring."],
      ["PRODUCT-04", "Product-market-fit evidence", "work", "Retention figures appear in board decks. No written assessment draws them together."],
      ["PRODUCT-05", "Product metrics and analytics", "miss", "No document defines the product's core usage metrics, and no usage reporting was found."],
      ["PRODUCT-06", "Product strategy and defensibility", "in", "A strategy memo states where the product competes and what makes it hard to copy."]
    ]},
    { key: "AIOPS", name: "AI operations", areas: [
      ["AIOPS-01", "AI-use footprint and inventory", "miss", "No list records which AI tools are in use or what they are used for."],
      ["AIOPS-02", "Communicated stance and governed use", "miss", "No written guidance tells employees how AI tools may be used with company or customer data."],
      ["AIOPS-03", "Automation in operation", "work", "One automated workflow is described in the wiki. No owner or check on its output is recorded."],
      ["AIOPS-04", "Working governance", "miss", "No record assigns responsibility for decisions about AI use."],
      ["AIOPS-05", "Outcome awareness", "fyi", "This area is informational and is not scored."]
    ]},
    { key: "COMP", name: "Compliance", areas: [
      ["COMP-01", "Security assurance and certification posture", "work", "Security policies are written. No audit or attestation has been started."],
      ["COMP-02", "Corporate risk insurance", "in", "Current policies and certificates of insurance are on file."],
      ["COMP-03", "Vendor security-risk posture", "miss", "No record shows vendors being reviewed for security before they receive company data."]
    ]},
    { key: "VIS", name: "Vision", areas: [
      ["VIS-01", "Mission and enterprise identity", "in", "A mission statement is written and appears consistently across company documents."],
      ["VIS-02", "Long-range positioning strategy", "work", "The fundraising deck describes a three-year direction. No internal document develops it."],
      ["VIS-03", "Company-level goals", "work", "Annual goals are listed without measures or owners."]
    ]}
  ];

  /* Full detail for the areas the demo walks through. */
  var DETAIL = {
    "GTM-20": {
      found: "No document defines recurring revenue, what counts toward CAC, or how net and gross retention are computed. Three different figures for average contract value appear in the brain. Each rests on a different definition that is never stated.",
      sources: ["Board Deck 2026-01.pdf", "Pricing and packaging.xlsx", "Model v5 FINAL v2.xlsx"],
      expected: ["A definition of recurring revenue", "What counts toward CAC", "How net and gross revenue retention are computed"],
      kind: "A document, with a decision inside it",
      does: "Ladder drafts the definitions from the company's own material and marks the open choice as Decision required.",
      green: "A person approves the draft and it joins the brain.",
      action: true
    },
    "GTM-11": {
      found: "The pipeline is maintained by hand in a spreadsheet that records deals, stages and owners. Two copies of the file exist, and nothing in the brain shows which is current. No written rule says who follows up when a new lead arrives.",
      sources: ["Model v5 FINAL v2.xlsx", "Model v5 FINAL.xlsx"],
      expected: ["One view of every active deal with stage, owner, value, and next step", "A defined path for incoming leads"],
      kind: "A system",
      does: "Ladder recommends the kind of system and lays out its structure from the spreadsheet.",
      green: "The system exists and the records have moved into it."
    },
    "GTM-14": {
      found: "A slide in the sales kickoff deck describes a weekly pipeline review. No dated review notes or recurring review records appear in the brain.",
      sources: ["Sales Kickoff 2026.pdf"],
      expected: ["Dated notes from pipeline reviews", "A recurring review record"],
      kind: "A routine",
      does: "Ladder supplies a review template, a checklist and a cadence.",
      green: "Dated review notes start appearing in material added to the brain later."
    },
    "ENG-03": {
      found: "The code repository and its pipeline configuration are not connected. Ladder cannot tell whether the practice exists, so the area is not scored.",
      sources: [],
      expected: [],
      kind: "Not a gap",
      does: "The board lists the repository among the sources it could not see.",
      green: "The repository, or an export of its pipeline configuration and deploy history, is connected and the area is read."
    },
    "CAP-02": {
      found: "A current fully diluted cap table reconciles to the stock ledger. Each issuance and grant traces to a board consent, and an executed instrument sits behind every line.",
      sources: ["Cap table export 2026-10.xlsx", "Stock ledger.xlsx", "Board consents 2024 to 2026 (14 files)"],
      expected: [],
      kind: "",
      does: "",
      green: ""
    }
  };

  var SOURCES = [
    { name: "Google Drive", what: "Documents, decks, and spreadsheets", status: "in", count: 338 },
    { name: "Notion", what: "Wiki export", status: "in", count: 61 },
    { name: "QuickBooks", what: "Exported financial reports", status: "in", count: 13 },
    { name: "Sales call recordings", what: "Video files, not transcribed", status: "out", count: 0 },
    { name: "Slack", what: "Messages and threads", status: "out", count: 0 },
    { name: "Code repository", what: "Source code and pipeline configuration", status: "out", count: 0 }
  ];

  var QUERY = {
    q: "What is our average contract value?",
    lead: "Your documents give three figures.",
    answers: [
      { value: "$48,000", basis: "Annual contract value at signing, including one-time fees", where: "slide 9", doc: "Board Deck 2026-01.pdf" },
      { value: "$41,500", basis: "Annual recurring list price, before discounts", where: "Summary tab", doc: "Pricing and packaging.xlsx" },
      { value: "$36,200", basis: "Annual recurring revenue booked on the 27 closed-won deals", where: "computed from the Deals tab", doc: "Model v5 FINAL v2.xlsx" }
    ],
    close: "The three sources define contract value differently, and nothing in your documents says which definition the company uses."
  };

  var MENU = [
    { name: "Meeting and call capture", disposition: "Available", tone: "in",
      note: "Calls can go into the brain now, but syncing them to a CRM waits on a pipeline system of record.", refs: [] },
    { name: "Bill payment and ledger sync", disposition: "Available", tone: "in",
      note: "Both areas it depends on are in place.", refs: ["FIN-01", "OPS-07"] },
    { name: "Inbound lead handling", disposition: "Not yet", tone: "work",
      note: "Two areas need work first.", refs: ["GTM-07", "GTM-11"] }
  ];

  /* Three kinds of question for the home page. All invented, and consistent with the findings above. */
  var ASK = [
    { tab: "Find", q: "What should I know before my board meeting tomorrow?",
      lead: "Three things have changed since the January deck, and one of them contradicts it.",
      rows: [
        { main: "Revenue is ahead of plan.", sub: "October closed at $84,000, up 6% from September.", src: ["Monthly P&L 2026-10.xlsx", "Board Deck 2026-01.pdf, slide 4"] },
        { main: "Your largest account is up for renewal.", sub: "Corvane renews January 15, and either side can give notice until November 16.", src: ["Corvane MSA 2025.pdf, section 9"] },
        { main: "The deck and the model disagree on contract value.", sub: "The deck says $48,000, and the model computes $36,200 from the 27 closed deals.", src: ["Board Deck 2026-01.pdf, slide 9", "Model v5 FINAL v2.xlsx"] }
      ],
      close: "Settle the definition of contract value before the meeting. A director who reads both documents will ask." },
    { tab: "Connect", q: "Which of our customers should we be worried about, and why?",
      lead: "Two accounts show warning signs across contracts, invoices and onboarding records.",
      rows: [
        { main: "Pellam Health", sub: "renews February 28, paid its last two invoices late and never finished onboarding.", src: ["Pellam order form 2025.pdf", "QuickBooks, receivables aging", "Pellam kickoff checklist.docx"] },
        { main: "Mapleridge Supply", sub: "renews March 20, and its amendment cut the seat count by a third.", src: ["Mapleridge MSA and amendment 1.pdf"] },
        { main: "Corvane Logistics", sub: "looks healthy. It is the largest account, its onboarding is complete and its case study is published.", src: ["Corvane kickoff checklist.docx", "Case study, Corvane.pdf"] }
      ],
      close: "Start with Pellam. The customer notes name no owner for the account." },
    { tab: "Draft", q: "Draft next quarter's operating plan from our budget, our roadmap and what we told the board.",
      lead: "Here is a first draft, built from the October board deck, the budget and the product roadmap.",
      draft: "Q1 operating plan. Three commitments to the board are still open: a SOC 2 report by March, two engineering hires and a pricing change. The budget covers both hires. The roadmap puts the pricing change behind the billing rebuild, and nobody is assigned to the rebuild until the second hire starts. Recommended order: hire first, rebuild billing second, change pricing third.",
      src: ["Board Deck 2026-10.pdf", "Budget 2026.xlsx", "Product roadmap (Notion)", "Monthly P&L 2026-10.xlsx"],
      close: "No document names an owner for the SOC 2 work, so the plan marks it as unassigned." }
  ];

  var areas = [];
  var byId = {};
  FUNCTIONS.forEach(function (f) {
    f.areas = f.areas.map(function (a) {
      var o = { id: a[0], name: a[1], state: a[2], note: a[3], fn: f.name, fnKey: f.key };
      areas.push(o); byId[o.id] = o; return o;
    });
  });

  function counts(list) {
    var c = { in: 0, work: 0, miss: 0, unseen: 0, notscored: 0 };
    (list || areas).forEach(function (a) {
      if (a.state === "na" || a.state === "held" || a.state === "fyi") c.notscored++;
      else c[a.state]++;
    });
    return c;
  }

  window.LADDER_SAMPLE = {
    company: "Example Co.",
    documents: SOURCES.reduce(function (n, s) { return n + s.count; }, 0),
    STATES: STATES, FUNCTIONS: FUNCTIONS, DETAIL: DETAIL, SOURCES: SOURCES, QUERY: QUERY, MENU: MENU, ASK: ASK,
    areas: areas, byId: byId, counts: counts
  };
})();
