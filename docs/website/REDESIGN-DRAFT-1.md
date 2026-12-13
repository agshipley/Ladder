# Ladder website: redesign, draft 3

Written 2026-12-11 by the copy thread. This file replaces the notes on drafts 1 and 2, which Andrew rejected. Status: published. Andrew reviewed the preview at 17:01 Pacific, ordered two changes and the Documentation page, and ordered it pushed. The published branch `website-live` is at `d1e664a`, made from the site files in `website` commit `8905cb0`. VERIFIED: `gh run list -R agshipley/Ladder` shows GitHub's build of `website-live` as completed with the result "success" at 01:08 UTC on December 12, which is 17:08 Pacific on December 11, and a fetch of `https://ladderai.co/index.html` at about 17:07 Pacific returned the new headline. Later commits on `website` change only this record.

Tags: VERIFIED means a file was read or a call was made in this thread, and the evidence is named. REPORTED means it comes from a document or from Andrew. UNVERIFIED means it was not checked.

## 1. Where the draft is

| Item | State |
|---|---|
| Files | Pushed to branch `website` of `agshipley/Ladder`, on top of the build thread's `318a002`. Branch `main` was not touched. Push access was refused at 14:20 and granted at 17:05 after Andrew's instruction |
| Private preview | `https://claude.ai/artifact/5VAkbBTcGCt5FUNXNEyuGx` ("Ladder website, redesign draft 1", slug `245363c9-ee19-421c-ba5e-32769d5d0e9d`). The earlier preview "Ladder website draft" was left alone and still matches the live site |
| Changed files | `site/index.html` (rewritten), `site/assets/site.css`, `site/assets/site.js`, `site/assets/sample.js`, `site/assets/demo.js`, `site/demo.html`, `site/docs.html` (new), the font preload line and the navigation label in `site/404.html` and `site/can-your-company-be-read.html`, `docs/website/make-preview.py` |
| Fonts | `instrument-sans-latin-wght-normal.woff2` added to `site/assets/fonts/` (SIL Open Font License, from the `@fontsource-variable/instrument-sans` package). `public-sans-latin-wght-normal.woff2` removed |
| Essay page | The essay text is unchanged. VERIFIED: `git diff 7ebc684 -- site/can-your-company-be-read.html` shows three changed lines: the font preload and the two navigation links that read "Essay" and now read "Docs" |

## 2. What Andrew said

All from 2026-12-11, Pacific time, word for word.

13:43, on the first version: not reproduced here.

14:04: "the memory layer is the brain, it's what we've done for VV, for RG, for TBC. It's the thing that is most immediately valuable to most clients and it replicates offers they get from other providers. The three stages are what separate Ladder from just an external brain function, but the way it is presented in the current draft communicates NONE of this. Moreover, the maturity analysis is presented as counterintuitive and disorganized (83 areas? that just sounds sloppy and communicates nothing). Overall this is a design task. I'm not a web developer. I'm not a copywriter. I'm not a marketing expert. I've provided examples, but to do that work well you need to REALLY understand both Ladder's current value props, and to understand that we are also presenting what Ladder *could be* as it grows. We are a tech startup, not an insurance firm or a medical clinic"

14:24, on three questions: "1. yes, 2. it is on a schedule determined by the client on a case by case basis depending ont heir needs 3. I hate the word "several" but the brain is running at companies. This should be marketing startup 101, how do you present compelling traction when your traction is still suspect."

14:27: "I don't like the blue background very much but I don't necessarily hate it."

14:31: "The BRAIN is an INCREDIBLY IMPORTANT value add in and of itself, it is what allows a company to use its current AI tooling effectively. It is the context layer. It is what allows the creation of specialized harnesses."

14:33: "NOBODY CAN HAND AN AI COMPLETE CONTEXT EVERY TIME."

14:44: "The brain is the FIRST STEP, it is ESSENTIAL. But it does not tell you ANYTHING about ANYTHING, it is JUST a context layer. That in of itself is a dime a fucking dozen out there from dozens of other startups. What does a three person team with no CMO do with a context layer when they're designing their GTM strategy? They can run better searches, that's it. What does Ladder do? We ARE your CMO, in the sense that we tell you what you SHOULD HAVE, and then we help you create it. And we do that across ALL CORE BUSINESS FUNCTIONS. And if THAT were not enough, we then assist you in enhancing or automating those processes where appropriate and desired."

14:49: "I want the entire fucking website to SING when I get back. You've got an hour, use the fucking time. DO NOT CUT CORNERS. DO NOT RUSH. DO NOT RELY ON YOUR OWN ASSUMPTIONS. THINK, DESIGN, RESEARCH, DRAW ON EXAMPLES."

17:01, on the preview: "I can see some obvious issues here. Why are you advertising that certain functions are in pilot? Why would you advertise that we have only a few customers? Otherwise I think you're on the right track. With that said, I want this done, NOW."

17:02: "why would you say "essay"? Documentation perhaps, with a doc or two from github or github readme esque."

17:28: "DO NOT CREATE ANY FIRST HIRE PRICING ON THIS SITE".

17:34, on the contact button that read "Email hello@ladderai.co": "have you EVER seen the email stated on a button before?" and "We were and ARE ahead of MULTIPLE... YC companies. And your lack of fucking imagination is treating this fucking race car like a lawnmower. I wanted basic fucking design and marketing functionality".

## 3. What the page argues

Sections 3 to 5 are Claude's design. None of it is Andrew's position until he says so.

1. Ladder is the senior hire a small team does not have. It tells the team what it should have in each function and helps create it. This is the headline.
2. It does that in three stages, and each runs on the one before. The stages are named for what Ladder does: it learns the company, it tells the company what it should have and helps create it, it helps automate what is ready.
3. The brain is stage one. The page says it is essential, says what it does for the AI tools a team already uses, and says that on its own it only answers what it is asked.
4. Stage two is the centerpiece. The board is shown by function. A visitor picks a function and sees its areas and what is missing.
5. Stage three is presented as what Ladder helps a company automate, with the sales loop labeled as designed.

Page order: headline and the three stages as rising steps; why a small team needs this; one section per stage; how material is handled; questions founders ask; the cold-read test; contact.

## 4. What the design draws on

| Source | What was taken from it |
|---|---|
| Julian Shapiro, landing page guide (julian.com) | The headline has to say what is sold to someone who reads only that line. The line under it says how. Then add a hook that handles an objection |
| Harry Dry, Marketing Examples landing page guide | Above the fold: the value, how it is created, a visual, proof, one next step |
| Demand Curve, above-the-fold playbook and teardowns | Say who the product is for. Handle the main objection early. Show the product, not an illustration |
| Studio Huncho survey of 50 B2B AI startup homepages | Most use a light hero. About a third show the product in the hero. Proof appears within the first two sections |
| Pilot (pilot.com) | Sells expertise a founder lacks, in the founder's own terms |
| Vanta (vanta.com) | The closest structural analogue: connect, see the gaps against a standard, fix them, automate |
| Scripted and Simplified "AI CMO" pages | The "CMO you could not hire" framing exists for one function. Ladder's claim covers every function and rests on a researched list |
| The repository: `reference-model/TAXONOMY.md`, `RESEARCH-PROTOCOL.md`, `gtm/BRIEF.md`, `GENERATION-STANDARD.md`, `board/display-names.ts` | What Ladder knows in each function, where it comes from, and what a draft goes through |

## 5. Design decisions

- Light hero. The blue hero of draft 1 and the navy hero of draft 2 are gone. Navy remains only on the contact band.
- The three stages sit in the hero as rising steps. The stage-two step is the solid one, because it is the claim in the headline. Each step carries a line or two of product from the sample company.
- No stage carries a status label. The labels "In production", "In pilot" and "In development" and the sentence under each were removed on Andrew's instruction of 17:01. Rule for later edits: the site does not state a build status for a stage.
- The site does not list or count customers and carries no traction line. The list of three customer sectors was removed on the 17:01 instruction. The line that replaced it ("In production at companies today, working from more than 9,000 pages of their own material") was removed from the hero and the Memory section after Andrew objected to it at 17:28 Pacific.
- Contact band, changed at 17:36 Pacific after Andrew objected to it at 17:33: the button reads "Get in touch" where it read "Email hello@ladderai.co", and the sentence asking the visitor to describe their company is gone. The address stays as a small line under the buttons for visitors whose mail program does not open.
- Added at 17:38 Pacific, after the 17:34 message (published branch `website-live` at `a7d1870`, GitHub build "success" at 01:38 UTC). A positioning section replaces "A small team has gaps nobody on it can see": "A company brain knows your company. Ladder also knows how companies are built", with three questions (what the sales process looks like, what it should look like, what to do next). A navy section after stage three: "AI can do the work. Ladder shows whether the company changed", comparing a test suite for code with the board for a company. Both draw on Andrew's 14:44 positioning and on sections 2 and 3 of the strategy document he pasted at 17:24.
- Marketing basics added at the same time: a link preview image (`site/assets/og.png`) with the tags that make it show when the link is shared, a page title that carries the headline, a current description, `site/sitemap.xml` and a Sitemap line in `robots.txt`.
- Cleaned at the same time: the footer reads "© 2026 Ladder" (the sentence about cookies and analytics is gone) and its last link reads "GitHub"; sample panels are labeled "Sample data"; the note under the hero steps is gone; the Docs page header reads "Ladder on GitHub" where it showed the account name.
- Test for every element from here on, in Andrew's words of 17:34: "have you EVER seen" it on a company site before.
- Rebuilt and published at 17:45 Pacific (published branch `website-live` at `8d3c8ae`, GitHub build "success" at 01:45 UTC) on Andrew's instruction of 17:40 ("implement, push it") from the eight-point review he pasted. Hero: navy background, new supporting sentence ("Ladder brings the expertise of an experienced executive team to your startup..."), buttons "See Ladder in action" and "Book a demo", and the three steps now tell one sales story (why deals are lost, a better sales operation, a sales operation that learns). Brain panel: three new questions that combine sources and end in a next step. Board: full content width. Leverage: one sales scenario, end to end. Home page cut to seven sections: hero, memory, maturity, leverage, getting started, trust, contact, plus a link to the essay. The method, the checks on a draft and the kinds of gap moved to the Docs page. The questions section, the cold-read exercise and the two sections added at 17:38 came off the home page. Navigation: Product, Demo, Thinking (the essay), Docs, Book a demo. Closing: "Build the company you want to become." The link preview image is navy with a board crop.
- Corrected and published at 17:52 Pacific (published branch `website-live` at `1e072a2`, GitHub build "success" at 01:52 UTC). Andrew, 17:47: "Now our ENTIRE fucking first page sounds like a fucking AI GTM enabelment tool?" and 17:49: "take what you can from the most recent update but revert it generally. This was a serious mistake." The sales story is gone from the site. The three hero cards follow the mockup he sent: a brain for the entire company (customers, financials, contracts, product, people, decisions), executive expertise across every function (six functions with bars), an increasingly autonomous business (financial reporting, customer management, contract administration, business processes). No sample company appears in the hero. The brain panel's third example is an operating plan drawn from the budget, the roadmap and the board deck. The board opens on Operations. The leverage section shows the automation menu and four areas of the business in place of the sales scenario. Kept from the 17:45 update: navy hero, the supporting sentence, the buttons, the full-width board, the seven-section page, the navigation, the closing and the link preview image.
- Rule for later edits, from the correction he pasted at 17:49: the home page establishes breadth before any single application. Memory is institutional intelligence, maturity is company building, leverage is business-wide automation. Individual use cases belong lower on the page and in the demo.
- Home links, fixed and published at 18:01 Pacific (published branch `website-live` at `315e1f5`) after Andrew asked why the home page showed at `index.html`: links to the home page point at the site root, so the address bar reads `ladderai.co/`. The preview copy still names `index.html`.
- "Book a demo" opens an email with a filled-in subject and three prompts. A booking page needs a calendar link from Andrew.
- No pricing and no first-hire offer on the site. Andrew, 17:28 Pacific: "DO NOT CREATE ANY FIRST HIRE PRICING ON THIS SITE".
- Hedging labels removed at 17:22 Pacific under the same rule (published branch `website-live` at `f8b86f5`, GitHub build "success" at 01:22 UTC): "as designed" on the sales loop (now "Where this leads: the sales loop"), "The screens are simplified" on the demo, "Ladder is set up one company at a time" in the contact band, and the "No." that opened the answer on replacing a hire.
- The navigation reads "Docs" where it read "Essay". `docs.html` lists the README and the reference model taxonomy on GitHub and the essay page.
- The board is shown as a function explorer: eleven functions on the left, each with its row of small squares, and the chosen function's areas on the right. The number 83 is not in any visible text.
- Typeface: Instrument Sans for the page. Spectral stays for the essay page and the cold-read questions. IBM Plex Mono stays for file names.
- The essay quotation that draft 1 used in the Memory section is removed.
- A questions section answers the four objections a founder is most likely to raise.
- Demo: steps are Connect, The brain, What is missing, Creating it, What changed. The last step now shows the automation menu.

## 6. Claims on the home page and what each rests on

| Claim | Class | Tag and evidence |
|---|---|---|
| "The CMO, CFO and COO your company doesn't have yet" and "does what a senior hire in each function would do first" | Characterization | REPORTED: Andrew, 14:44 ("We ARE your CMO, in the sense that we tell you what you SHOULD HAVE, and then we help you create it"). The questions section says plainly that it does not replace the hire |
| Ladder shows what a well-run company at your stage has in place, in every core function | Assertion | REPORTED: `README.md` lines 68 to 82; `reference-model/TAXONOMY.md` section 1. The eleven function names are VERIFIED against `README.md` lines 72 to 79 |
| The go-to-market examples (ideal customer profile, positioning thesis, sales motion and qualification, talk track, metric definitions, win and loss capture) | Figure | VERIFIED: `board/display-names.ts`, GTM-07, 08, 13, 15, 17, 20 |
| It helps you create what is missing, from your own material, with a person approving each draft | Assertion | REPORTED: `README.md` lines 96 to 159; `reference-model/GENERATION-STANDARD.md` |
| Where the list comes from: law, standard documents, practitioner methods, security frameworks, tested against a real company's documents | Assertion | REPORTED: `reference-model/RESEARCH-PROTOCOL.md` section 2; `reference-model/gtm/BRIEF.md` section 1; `README.md` lines 184 to 199 |
| Written for seed-stage B2B software companies in the United States | Boundary | REPORTED: `reference-model/TAXONOMY.md` header; `README.md` line 53 |
| What a draft goes through (four steps) | Assertion | REPORTED: `reference-model/GENERATION-STANDARD.md`; `README.md` lines 129 to 159 |
| The brain is built from Drive, Notion, Slack, HubSpot, email, meeting transcripts and AI chat history | Assertion | REPORTED: `remote-ingestion-demo-protocol.md`; project memory. Not checked against each instance. HubSpot added at 18:32 Pacific on Andrew's instruction of 18:31 ("add hubspot/crm to this"), and cut to the one word at 19:00 on his instruction of 18:59 ("Don't say Hubspot or another crm. Just say Hubspot") |
| Setup asks the company to approve access and add a connector | Commitment | RULED by Andrew, 14:24 |
| New material is added "on a schedule you set" | Commitment | RULED by Andrew, 14:24 |
| "Plenty of products stop there" | Characterization | REPORTED: Andrew, 14:44 |
| Leverage: what is ready is checked against the board, and Ladder helps where the company wants it | Assertion | REPORTED: `README.md` lines 108 to 125 for the check; Andrew, 14:44, for the help. The page no longer says that running automations inside a company's tools is not built. `README.md` line 36 says it is not |
| The sales loop | Roadmap | REPORTED: `Ladder-Product-Concept.md` section 3. Labeled "Where this leads", and the paragraph beside it calls it the destination |
| How material is handled (four points) | Assertion | REPORTED: `README.md` lines 163 to 178 |
| "Company brains are becoming standard equipment" | Characterization | REPORTED: Andrew, 14:44 ("a dime a fucking dozen out there from dozens of other startups"). VERIFIED at 17:25: Hyperspell is listed in Y Combinator's directory as a memory layer for AI agents, and the Flybridge essay "The 10x Organization: Building Your Company's AI Brain" exists |
| The board "reads the company again after the work is done, and an area moves only when the evidence in the company's own material supports it" | Assertion | REPORTED: `README.md` ("a completed plan does not count as an implemented practice"); the gap-class doctrine in project memory |
| "Most business work has no equivalent" to a test suite | Characterization | UNVERIFIED as a general claim. Scoped with "most" |
| Everything about Example Co. | Invented | Each panel is labeled "Sample data" |

What the page does not claim: named customers, a customer count or results; that Ladder replaces a hire; live syncing; that the board fits other sectors or stages; a price.

## 7. Open, and Andrew's call

1. The headline names three titles. If a different three, or none, is wanted, it is one line.
2. Whether to say that the brain runs on gbrain, the open-source engine published by Y Combinator's chief executive. It is the cheapest credible proof available. It also ties the page to an engine the roadmap plans to replace.
3. A sentence from a client would be the strongest proof on the page.
4. There is no price and no statement of how long setup takes. Neither is in the record.

## 8. Not done

- `README.md` on branch `main`: the sections "What's working today?" and "What's proven and what isn't" were removed on Andrew's instruction of 17:12 Pacific (commits `342c1ac` and `39ed695`). The copy of the README on branch `website` is unchanged and is not linked from the site.
- Still in that README and Andrew's call: the "Current maturity" column of the table under "Technical and deployment overview", which states build status for each layer.
- `SPEC.md` still describes the first version.
- A recorded demo and a screen reader check are still open. The site has no analytics and no contact form or booking link. The contact button opens an email.
- Rendering was checked in headless Chrome at 1440 and 390 pixels wide, with no console errors and no sideways scroll, on the home page, the demo, the documentation page and the not-found page.

## 8a. The essay, conformed to the site

Changed at 21:35 Pacific on Andrew's instruction of 21:27: "take another look at the actual "essay" 'can your company be read', it needs to be slighly conformed to what Ladder now is on the website. It mentions a 30 person company, that's not what we're doing". This is the first change to the essay's own text since it was published.

| Where | Before | After |
|---|---|---|
| "The second problem", second paragraph | "Picture a thirty-person company that has done the assembly." | "Picture a seed-stage startup that has done the assembly." |
| "The second problem", first paragraph | "Companies that do this get a real improvement." | "That is a company brain, and companies that build one get a real improvement." |
| Strip under the notes (page furniture, not essay text) | "The Ladder demo follows a sample company from its scattered documents to a graded board." Buttons "See the demo" and "What Ladder does" | "Ladder is built on this argument." followed by the site's supporting sentence. Buttons "See Ladder in action" and "Book a demo" |
| Demo page introduction | "a thirty-person B2B software company with a seed round behind it" | "a seed-stage B2B software company" |

Sequence on the first round: the edits above were published before Andrew's 21:29 message ("tell me what you propose doing before you do anything") was seen, rolled back when it was, and restored on his 21:30 message ("push what you had before then we'll figure it out").

Second round, published at 21:35 Pacific (published branch `website-live` at `43d250b`, GitHub build "success" at 05:35 UTC) on Andrew's instruction of 21:33 ("make all of those changes"), given in answer to a list of the five places the essay still differed from the site:

| Where | Change |
|---|---|
| "The problem", all four paragraphs | The opening speaks to startups: a founder who pastes call notes into a chatbot, and the AI the company needs across sales, finance, hiring and operations. "Nobody can paste a whole company into a prompt" replaces the analyst who supplies her own context. The MIT and S&P figures stay, introduced as what larger companies further down the same road have measured. The section ends "A startup has the same problem at a smaller size." |
| "The second problem", the contract-value example | The pricing sheet is kept by "one founder" where it was "the sales lead", and "One has been quoting the deck, another has been quoting the sheet" replaces the CEO and the sales lead |
| New section, "Two kinds of knowledge", before "Four kinds of gap" | Three paragraphs: a complete record says what a company has and nothing about what it should have; that knowledge is the expertise an experienced head of a function brings; a young company rarely has that person in every function |
| "Four kinds of gap", first sentence | "When a company makes that comparison" replaces "When a company takes this seriously and compares what it has against what a company at its stage should have" |
| "Four kinds of gap", new last paragraph | Automation: an AI agent can take over only work that is already defined, and giving routine work to AI follows closing the gaps |
| "The cold-read test", questions two, four and five | Money ("How much money does the company have, how fast is it spending it, and what is the spending meant to achieve?"), ownership ("Who is responsible for what, and what breaks in the first week if the most tenured operator quits?") and product ("What is the company building next, and what did it decide not to build?") replace the deal walk and the pipeline question |
| Page description | "Why that keeps AI from helping run a company" replaces "Why that explains the failure of enterprise AI" |

The Google Doc copy (`1TjtQ1rJnPGA2RZwEM2CNI5lJ3vFO9RkDHH16c3eFQhs`) carries both rounds. VERIFIED at 21:38 Pacific: a paragraph-by-paragraph comparison of the Doc with the site's essay found no differences across 41 paragraphs.

## 9. LinkedIn page

Changed on 2026-12-11 at about 18:20 Pacific on Andrew's instruction of 18:14: "link this up on the ladder linkedin page and professionakize the ladder linkedin page. This is your last task for the day, don;'t ask me for help, use your own judgement".

The page is `linkedin.com/company/ladder-ai-enablement` (company id `144238420`). VERIFIED in the member view of the page after saving:

| Field | Before | After |
|---|---|---|
| Banner | LinkedIn's default | Navy banner with the site headline and `ladderai.co` (`docs/website/linkedin/ladder-linkedin-banner.png`, built from `banner.html` in the same folder) |
| Tagline | "AI enablement for SME/early-stage companies" | "The CMO, CFO and COO your company doesn't have yet." |
| Overview | Empty | The site's supporting sentence, one line for each stage from the hero cards, the "company brain" line, and the site address |
| Website | Empty | `https://ladderai.co` |
| Specialties | None | Company brain, Executive expertise, Company building, Operational maturity, AI automation |
| Custom button | "Visit website" with no address to open | "Visit website" opens `https://ladderai.co`. It sits under the header's More menu because the Message button holds the first place |

Left as they were: the logo, the page name, the public address (`ladder-ai-enablement`), the industry (Software Development), the company size (0-1 employees), the company type, the Message button, and the empty phone and year fields. No post was published.

## 10. Sentence fluency pass on the site copy

Andrew's instruction of 22:05 Pacific on 2026-12-11: "leave it as is, I'll review tomorrow. do a pass for sentence fluency on all the copy on the website (not the essay. also we probably shouldn't call it an essay)".

Status: published at 22:33 Pacific on Andrew's instruction of 22:33 ("yeah push everything, publish"). The site edits are commit `9009742` on branch `website`, and the published branch `website-live` is at `9a3f2c0`. VERIFIED: `gh run list -R agshipley/Ladder` shows GitHub's build of `9a3f2c0` as completed with the result "success" at 06:33 UTC on December 12, and a fetch of `https://ladderai.co/index.html` at about 22:35 Pacific returned the new supporting sentence, the button "Read more" and the panel heading "Who does what". Sequence: Claude's auto mode permission check refused the first push at about 22:13 Pacific, because the 22:05 message did not say to publish. The edits went to the private preview at 22:16 (version `1797056162-dd2f`) and Andrew was asked. Every edit is in the table below and in `docs/website/fluency-pass-2026-12-11.py`.

Reading taken: "sentence fluency" means how each sentence reads. Positioning, structure and layout were not changed.

| Item | State |
|---|---|
| Scope | 53 edits in `site/index.html`, `site/demo.html`, `site/docs.html`, `site/assets/sample.js` and `site/assets/demo.js` |
| Thinking page | Not changed. VERIFIED: `git diff --stat 33264a5 9009742 -- site/can-your-company-be-read.html` prints nothing |
| Left alone by Claude's choice | The headline, the three hero cards and the closing band, which came from Andrew's mockup and from the review he ordered implemented. The not-found page needed nothing |
| The word "essay" | The home page called the Thinking page an essay in two places. It now reads "The argument behind Ladder, and a test any company can run on itself." with the button "Read more". "Argument" is the word that page uses about itself ("Ladder is built on this argument."). The choice of word is Claude's and open to overrule. VERIFIED: a search of the home, demo, docs and not-found pages and the three scripts finds no "essay" |
| One change that is not a fluency change | Docs, The method: "tested against the documents of a real seed-stage company" now reads "tested against real company documents". The earlier wording showed that the test used one company, which falls under Andrew's rule of 17:01 |
| LinkedIn | The page's overview still carries the earlier supporting sentence ("an experienced executive team"). Not changed |
| Checks | VERIFIED with `docs/website/shoot.py` at 1440 and 390 pixels wide: no console errors and no sideways scroll on the home page (heights 6510 and 9986), the docs page (1840 and 3047) and demo steps 1, 2, 4 and 5. `node --check` passes on `site.js`, `demo.js` and `sample.js`. No dash or arrow characters in the changed files |

| Where | Was | Now |
|---|---|---|
| Home, hero supporting sentence (also the page description and the link-preview description) | Ladder brings the expertise of an experienced executive team to your startup. | Ladder brings the expertise of a senior executive team to your startup. |
| Home, Stage 1 (Memory), second paragraph | With the brain connected, Claude and ChatGPT work from your own customers, contracts and decisions. Any agent or workflow you build starts from the same context. | Once the brain is connected, Claude and ChatGPT know your customers, your contracts and your decisions, and any agent or workflow you build starts from the same context. |
| Home, Stage 2 (Maturity), paragraph | Ladder carries what an experienced executive brings to every core function: go-to-market, product, operations, people, legal, capital, finance, engineering, AI operations, compliance and vision. It reads your company against that, shows what is in place and what is missing, and drafts what it can for you to approve. | Ladder carries the standards that experienced executives bring to each core function: go-to-market, product, operations, people, legal, capital, finance, engineering, AI operations, compliance and vision. It reads your company against those standards, shows you what is in place and what is missing, and drafts what it can for you to approve. |
| Home, verdict key, "Needs work" | It exists and falls short. | It exists but falls short. |
| Home, Stage 3 (Leverage), first paragraph | Once a function has what it should have, some of its work can be improved or handed to AI. Ladder shows you which, checked against your own board, and helps where you want it. | Once a function has what it needs in place, some of its work can be improved with AI or handed over to it. Ladder shows you which work is ready, based on what it found in your company, and helps you automate it where you choose. |
| Home, Stage 3, "Financial reporting" | The monthly close, the board numbers and the ledger kept in step. | Books closed each month, board numbers prepared and the ledger kept current. |
| Home, Stage 3, "Contract administration" | Contracts filed, with their dates and obligations tracked. | Contracts filed, key dates tracked and obligations kept in view. |
| Home, Getting started, panel heading | What setting it up asks of you | Who does what |
| Home, Getting started, first item under "You" | Approve access to the places your company's knowledge lives. | Approve access to the places where your company's knowledge lives. |
| Home, How your material is handled, second point | Anything it drafts is labeled as generated, and the board can be limited to your own material. | Anything it drafts is labeled as generated, and you can have your company assessed on your original material alone. |
| Home, How your material is handled, third point | Documents that need a lawyer's or an HR review wait until that review is recorded. | Documents that need review by a lawyer or by HR wait until that review is recorded. |
| Home, How your material is handled, fourth point | The model, the criteria and the code are in a public repository. No customer material is in it. | The model, the criteria and the code are in a public repository. It contains no customer material. |
| Home, How your material is handled, closing line | The research method, the checks on every draft and the kinds of gap Ladder closes are in the docs. | The docs cover the research method, the checks on every draft and the kinds of gap Ladder closes. |
| Home, Thinking strip, description | The essay behind Ladder, and a test any company can run on itself. | The argument behind Ladder, and a test any company can run on itself. |
| Home, Thinking strip, button | Read the essay | Read more |
| Demo, introduction | Example Co. is invented: a seed-stage B2B software company. The verdicts and the checks on each draft are the ones the product uses. | Example Co. is an invented seed-stage B2B software company. The verdicts and the checks on each draft are the same ones the product uses. |
| Docs, "Overview" row | how a draft gets made and how your material is handled. | how a draft is made and how your material is handled. |
| Docs, The method, first paragraph | The list for each function was researched before it was written. It draws on the law where the law sets a requirement, on the standard documents that investors and companies transact on, on the methods practitioners in each function use, and on security frameworks such as SOC 2. It was then tested against the documents of a real seed-stage company. | The list of what each function should have was researched before it was written. It draws on the law where the law sets a requirement, on the standard documents that investors and companies use, on the methods that practitioners in each function follow, and on security frameworks such as SOC 2. It was then tested against real company documents. |
| Docs, The method, second paragraph | It is written for seed-stage B2B software companies in the United States, so a young company is measured against what a company of its age should have. | The list is written for seed-stage B2B software companies in the United States, so a young company is measured against what a company of its age should have. |
| Docs, checks on a draft, third | A separate AI reviewer reads it as the person who will receive it. It is given nothing but the finished document, and anything that reader would not accept is sent back. | A separate AI reviewer reads the draft as its recipient would. The reviewer is given nothing but the finished document, and anything a recipient would not accept is sent back. |
| Docs, checks on a draft, fourth | Drafts are approved one at a time, and documents that need a lawyer's or an HR review wait for it. | Drafts are approved one at a time, and documents that need review by a lawyer or by HR wait for it. |
| Docs, heading over the four kinds of gap | Four kinds of gap, each closed its own way | Four kinds of gap, each closed in its own way |
| Docs, "A missing document" | Ladder drafts it from your own material. A person approves it before it counts. | Ladder drafts it from your own material, and a person approves it before it counts. |
| Docs, "A routine that does not run" | Ladder supplies the template and the cadence. The board changes when later material shows the routine running. | Ladder supplies the template and the cadence, and counts the routine as running once later material shows it. |
| Home, sample answer "Find", first row | Revenue is ahead of plan October closed at $84,000, up 6% on September | Revenue is ahead of plan. October closed at $84,000, up 6% from September. |
| Home, sample answer "Find", second row | Your largest account is up for renewal Corvane renews January 15, and either side can give notice until November 16 | Your largest account is up for renewal. Corvane renews January 15, and either side can give notice until November 16. |
| Home, sample answer "Find", third row | The deck and the model disagree on contract value the deck says $48,000 and the model computes $36,200 from the 27 closed deals | The deck and the model disagree on contract value. The deck says $48,000, and the model computes $36,200 from the 27 closed deals. |
| Home, sample answer "Find", closing line | Settle the contract value definition before the meeting. A director who reads both documents will ask. | Settle the definition of contract value before the meeting. A director who reads both documents will ask. |
| Home, sample answer "Connect", first row | renews February 28, paid its last two invoices late and never finished onboarding | renews February 28, paid its last two invoices late and never finished onboarding. |
| Home, sample answer "Connect", second row | renews March 20, and its amendment cut the seat count by a third | renews March 20, and its amendment cut the seat count by a third. |
| Home, sample answer "Connect", third row | Corvane Logistics looks healthy largest account, onboarding complete, published case study | Corvane Logistics looks healthy. It is the largest account, its onboarding is complete and its case study is published. |
| Home, sample answer "Draft", opening line | Here is a first draft. It joins the October board deck, the budget and the product roadmap. | Here is a first draft, built from the October board deck, the budget and the product roadmap. |
| Home, sample answer "Draft", closing line | No document names an owner for the SOC 2 work. The plan marks it as unassigned. | No document names an owner for the SOC 2 work, so the plan marks it as unassigned. |
| Home and demo, automation menu, "Meeting and call capture" | Calls can go into the brain now. Syncing them to a CRM waits on a pipeline system of record. | Calls can go into the brain now, but syncing them to a CRM waits on a pipeline system of record. |
| Demo step 2, closing line of the answer | The three sources define contract value differently. Nothing in your documents says which definition the company uses. | The three sources define contract value differently, and nothing in your documents says which definition the company uses. |
| Sample finding, Metrics definitions | No document defines recurring revenue, the contents of CAC, or how retention is computed. | No document defines recurring revenue, what counts toward CAC, or how retention is computed. |
| Sample finding, KPI tracking | Monthly board slides report revenue and pipeline. The figures change definition between months. | Monthly board slides report revenue and pipeline. The definitions behind the figures change from month to month. |
| Sample finding, Compensation | Salary bands exist for engineering. Other functions are set case by case. | Salary bands exist for engineering. Pay in other functions is set case by case. |
| Demo step 3, Metrics definitions, "What we found" | No document defines recurring revenue, what is counted inside CAC, or how net and gross retention are computed. | No document defines recurring revenue, what counts toward CAC, or how net and gross retention are computed. |
| Demo step 3, Metrics definitions, "Expected but not found" | What is counted inside CAC | What counts toward CAC |
| Demo step 3, Pipeline system of record, "What we found" | The pipeline is maintained by hand in a spreadsheet. Deals, stages, and owners are recorded. Two copies of the file exist and nothing in the brain shows which is current. No written rule says who follows up when a new lead arrives. | The pipeline is maintained by hand in a spreadsheet that records deals, stages and owners. Two copies of the file exist, and nothing in the brain shows which is current. No written rule says who follows up when a new lead arrives. |
| Demo step 3, Pipeline system of record, "What Ladder does" | Ladder recommends the class of system and seeds its structure from the spreadsheet. | Ladder recommends the kind of system and lays out its structure from the spreadsheet. |
| Demo step 3, Pipeline review and forecast cadence, "What Ladder does" | Ladder supplies the scaffold: a review template, a checklist, and a cadence. | Ladder supplies a review template, a checklist and a cadence. |
| Demo step 1, narration | Example Co. approved access to three of the places its knowledge lives, and Ladder built the brain from them. Three other sources are not connected yet, and the board will say so. | Example Co. approved access to three of the places where its knowledge lives, and Ladder built the brain from them. Three other sources are not yet connected, and Ladder will say so when it assesses the company. |
| Demo step 2, narration | can ask Claude or ChatGPT about the company and get an answer from its own material. This answer also shows why a brain is only the first stage. The company uses three definitions of contract value, and the brain cannot say which is right. | can ask Claude or ChatGPT about the company and get an answer drawn from its own material. This answer also shows why a brain is only the first stage: the company uses three definitions of contract value, and the brain cannot say which is right. |
| Demo step 4, narration | Metrics definitions is missing, so Ladder drafts it from Example Co.'s own material. | Example Co. has no written metrics definitions, so Ladder drafts them from the company's own material. |
| Demo step 5, narration | Once the draft is approved, the document joins the brain and the area is read again on the next board run. The other two areas stay where they are until the system exists and the routine leaves a trail. The board also decides what the company is ready to automate. | Once the draft is approved, the document joins the brain, and the area is read again the next time the board is run. The other two areas shown below stay where they are until the system exists and the routine leaves a record. The board also determines what the company is ready to automate. |
| Demo step 1, line under the sources | documents are in the brain. Where the evidence for an area would sit in a source that is not connected, the board reports that it could not see it and leaves the area unscored. | documents are in the brain. When the evidence for an area would be in a source that is not connected, Ladder says it could not see the area and leaves it unscored. |
| Demo step 2, line under the answer | All three citations are accurate. They show that each document was read faithfully. They cannot show which document describes the company. | All three citations are accurate. Accurate citations show that each document was read faithfully, but they cannot show which document describes the company. |
| Demo step 4, check "Citations are true" | Every quoted attribution appears word for word in its source. | Every quotation appears word for word in its source. |
| Demo step 5, "Metrics definitions" card | The area is read again on the next board run. In this example it comes back In place. | The area is read again the next time the board is run, and in this example it comes back In place. |
| Demo step 5, note on the automation panel | Stage 3. A few items. | Stage 3, a few examples |
| Demo step 5, closing line | To see this on your own company, get in touch. | To see Ladder at work on your own company, get in touch. |

## 11. "Thinking" relabeled "Our Thesis"

Andrew's instruction of 09:51 Pacific on 2026-12-13: "Let's refer to this as a White Paper moving forward and label it "Our Thesis" on the website".

Status: published at 09:55 Pacific on Andrew's instruction of 09:54 ("yes, publish and push"). Published branch `website-live` is at `58e49bb`. VERIFIED: `gh run list -R agshipley/Ladder` shows the build of that commit as completed with the result "success" at 17:55 UTC on December 13, and a fetch of `https://ladderai.co/` at about 09:57 Pacific returned the navigation Product, Demo, Our Thesis, Docs, Book a demo, with no "Thinking" on the page. Auto mode had refused the first push at about 09:53, before he approved it.

| Where | Was | Now |
|---|---|---|
| Header navigation and footer "Company" column, all seven pages | Thinking | Our Thesis |
| Home page, small label over "Can your company be read?" | Thinking | Our Thesis |
| `site/assets/site.css`, header links | Could wrap to two lines | `white-space: nowrap`, and smaller type and spacing at 420 and 380 pixels wide so the longer label fits on one line |

Not changed: the page's own title and address (`can-your-company-be-read.html`), its text, and the home page button "Read more". The words "white paper" do not appear on the site. The document is called the white paper in the record from here on.

Checked in headless Chrome at 1440, 390, 375 and 360 pixels wide: the label sits on one line with no console errors and no sideways scroll. At 360 pixels the logo and the first link overlapped before this change and no longer do.

## 12. White paper revision of 2026-12-13

Andrew's instruction of 09:51 Pacific: "here are some proposed revisions for the "essay." Please review, consider which to adopt, and then implement revisions as appropriate to strengthen." The revisions are an eleven-part editorial memorandum dated December 12, 2026, which he attached at 09:55. The document is called the white paper from here on.

Status: published at 10:02 Pacific on Andrew's instruction of 10:01 ("yes please make the updates"). Published branch `website-live` is at `0e204f5`. VERIFIED: `gh run list -R agshipley/Ladder` shows the build as completed with the result "success" at 18:02 UTC on December 13, and a fetch of the live page at about 10:05 Pacific returned the new section heading and the new paragraphs. The Google Doc copy carries the same text. VERIFIED at about 10:06 Pacific: a paragraph-by-paragraph comparison of the Doc with the page found the same 51 paragraphs and headings, differing only in how the two note marks are written in one paragraph that was not edited. Every edit, with the old and new text, is in `docs/website/white-paper-revision-2026-12-13.py`.

Length: 2,081 words before and 2,818 after, counted on the article without the notes. The memo asked that the paper not become substantially longer. The additions are about a third.

Which revisions to adopt, and where each sits, is Claude's choice and open to overrule.

| Memo part | Decision | What changed in the paper |
|---|---|---|
| II. Empirical foundation | Adopted | "The problem", last paragraph: the paper no longer says the explanation for the failure rates "has to lie" in the company. It names other causes, and claims the condition of the company as one independent cause. The memo's distinction between tasks a machine can perform and tasks a company can hand over is used. One sentence in "What it means for a company to be legible" now says the statistics record this "in part" |
| III. Unwritten versus not built | Adopted | "Two kinds of knowledge", new last paragraph: two companies whose records say nothing about how they find customers. One has a process nobody wrote down. The other has no process. It leads into the four kinds of gap |
| IV. Economics of legibility | Adopted | New section "Why companies have lived with it", three paragraphs, after "Where the knowledge actually is": why leaving things unwritten was the sensible choice, how AI lowers the cost and raises the return, and that not everything should be written down |
| V. Historical analogy | Adopted, short | Two sentences in the paragraph on the books and the codebase: being readable changed what those functions could do. The automation paragraph picks this up |
| VI. Cold-read test | Adopted in part | "Measurement" and "number" now read "test" and "comparison". A third outcome is named (neither the record nor the founders have an answer). A new paragraph gives two cautions: a model can miss an answer that is in the record, and agreement is not proof. Not adopted: the three tables. The memo itself puts the fuller method in a later paper |
| VII. Four gap classes | Adopted in part | The onboarding manual example is in the fourth kind of gap. A new short paragraph says one function usually has gaps of more than one kind and the order matters. Not adopted: the table of gap class, resolution and evidence, which repeats the prose |
| VIII. Executive expertise | Adopted, short | "Two kinds of knowledge", second paragraph: a young company cannot yet justify the salaries, the usual substitutes have to learn the company first, and AI lowers the cost of expertise on the same condition. No separate concluding section was added |
| IX. Maturity as a priority question | Adopted, short | "Two kinds of knowledge", third paragraph: the stage matters and the comparison shows which gaps are worth closing now. The automation paragraph says a company does not have to close every gap before AI is useful |
| X. Four later essays | Not acted on | Outside this instruction |

Not changed: the title, the section order, the five questions, the notes and the strip under them.

Checked in headless Chrome at 1440 and 390 pixels wide: no console errors and no sideways scroll. No dash characters or semicolons in the new text.

## 13. White paper restored to the December 11 text

Andrew, 14:18 Pacific on 2026-12-13: "I handed you something useable on Friday and you have overwritten it with shit." At 14:19: "give me the friday text now".

The revision in section 12 is withdrawn. The white paper page and the Google Doc again carry the text as it stood on the night of December 11 (2,081 words, eight sections). The "Our Thesis" label from section 11 stays. None of the rewrites drafted on the afternoon of December 13 was published.

- Site: commit `0fc2492` on branch `website`, published branch `website-live` at `bde851e`. VERIFIED: `gh run list -R agshipley/Ladder` shows the build as completed with the result "success" at 22:20 UTC, the page file on `website-live` is byte-identical to the file restored from commit `0146d98`, and a fresh fetch of the live page shows eight sections with "The technology is not the weak link in this story." after the statistics paragraph.
- Google Doc: 17 paragraphs changed back or removed in one batch. VERIFIED: a paragraph-by-paragraph comparison of the Doc with the page found 44 paragraphs and headings in each and no differences, with every heading in its heading style.
