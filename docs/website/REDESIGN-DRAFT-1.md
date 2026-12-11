# Ladder website: redesign draft 1

Written 2026-12-11 by the copy thread, revised the same day after Andrew's answers of 14:24 Pacific. Status: a draft for Andrew to review. It is not published. The live site is still commit `7dd069c`.

Tags: VERIFIED means a file was read or a call was made in this thread, and the evidence is named. REPORTED means it comes from a document or from Andrew. UNVERIFIED means it was not checked.

## 1. Where the draft is

| Item | State |
|---|---|
| Files | Local branch `redesign-draft-1` in a clone of `agshipley/Ladder`, cut from `website` at `e760720`. Not pushed. This thread was refused push access to the repository |
| Private preview | `https://claude.ai/artifact/5VAkbBTcGCt5FUNXNEyuGx` ("Ladder website, redesign draft 1", slug `245363c9-ee19-421c-ba5e-32769d5d0e9d`, version `1797027732-85e8`). The earlier preview "Ladder website draft" was left alone and still matches the live site |
| Changed files | `site/index.html` (rewritten), `site/assets/site.css`, `site/assets/site.js`, `site/assets/sample.js`, `site/assets/demo.js`, `site/demo.html`, the font preload line in `site/404.html` and `site/can-your-company-be-read.html`, `docs/website/make-preview.py` |
| Fonts | `instrument-sans-latin-wght-normal.woff2` added to `site/assets/fonts/` (SIL Open Font License, from the `@fontsource-variable/instrument-sans` package). `public-sans-latin-wght-normal.woff2` removed |
| Essay page | The essay text is unchanged. VERIFIED: `git diff 7ebc684 -- site/can-your-company-be-read.html` shows one changed line, the font preload |

## 2. What Andrew said

2026-12-11, 13:43 Pacific, on the first version: quoted in `COPY-HANDOFF.md`, section 2.

2026-12-11, 14:04 Pacific, in the copy thread, word for word:

> the memory layer is the brain, it's what we've done for VV, for RG, for TBC. It's the thing that is most immediately valuable to most clients and it replicates offers they get from other providers. The three stages are what separate Ladder from just an external brain function, but the way it is presented in the current draft communicates NONE of this. Moreover, the maturity analysis is presented as counterintuitive and disorganized (83 areas? that just sounds sloppy and communicates nothing).
>
> Overall this is a design task. I'm not a web developer. I'm not a copywriter. I'm not a marketing expert. I've provided examples, but to do that work well you need to REALLY understand both Ladder's current value props, and to understand that we are also presenting what Ladder *could be* as it grows. We are a tech startup, not an insurance firm or a medical clinic

## 3. What the page now argues

Everything in this section and section 4 is Claude's design. None of it is Andrew's position until he says so.

1. The brain comes first. The first screen shows a company's brain answering three kinds of question (find, connect, draft) inside Claude.
2. The brain is the first of three stages. The page says other providers also offer a brain, and that stages two and three are what separate Ladder from a brain on its own.
3. Maturity is organized the way a company is organized, by function. The copy names the eleven functions and never counts the areas. The number 83 is not in any visible text.
4. Leverage is presented as where the product is going. One sentence says what runs today.
5. Setup asks very little of the company. A panel puts the company's two steps beside Ladder's five.

Page order: hero with the brain, the three stages drawn as rising steps, one section per stage, how material is handled, the cold-read test, contact.

## 4. Design decisions

- Typeface: Instrument Sans replaces Public Sans and replaces Spectral for headings. Spectral stays for the essay page, the essay quotation and the cold-read questions. IBM Plex Mono stays for file names.
- Color: the logo blue `#1b40dc` carries the hero, the first stage and the contact band. The verdict colors appear only inside product panels.
- The three steps use the board's own fill grammar: solid for in production, washed for in pilot, outline for in development.
- Status is stated once per stage as a short tag and one sentence. The first version put a status pill and a caveat paragraph on each layer and fine print under four sections.
- Words removed from visible copy: ingest, record (as a name for the brain), reference model, coverage disclosure, ingest log, Model Context Protocol, resolver, intake questions, scaffold.
- Removed from the home page: the long essay excerpt (a three-sentence quotation remains, verbatim), the "Spend is capped" point, the verdict "Doesn't apply" row, the fine print about calibration (now one sentence in the Maturity section).
- Demo: the five steps are renamed Connect, The brain, The board, Closing a gap, What changed. Narration rewritten. "Ingested" pills read "Connected".
- Sample company: three invented questions added for the hero (`ASK` in `sample.js`). The menu examples are now Meeting and call capture, Bill payment and ledger sync, Inbound lead handling. The first follows `leverage/RESOLVER-MAPPING.md` line 29, applied by hand.

## 5. Claims on the home page and what each rests on

| Claim | Class | Tag and evidence |
|---|---|---|
| Ladder builds a private brain that Claude and ChatGPT can answer from | Assertion | REPORTED: `README.md` lines 61 to 66, `STATE-OF-LADDER.md` section 2 |
| Sources named under the hero: Google Drive, Notion, Slack, email, meeting transcripts, AI chat history | Assertion | REPORTED: `remote-ingestion-demo-protocol.md` (Notion, Drive, conversation exports, meeting transcripts); project memory (RG Slack archive brain; TBC email export). Not checked against each instance |
| "Other providers also offer" a company brain | Characterization | REPORTED: Andrew, 14:04 message |
| Stages two and three "are what separate Ladder from a brain on its own" | Characterization | REPORTED: Andrew, 14:04 message; `README.md` line 5 |
| Documents are indexed by meaning and linked to each other | Assertion | Indexed by meaning: REPORTED, `README.md` line 48. Linked: REPORTED, the project rule that a pipeline without enrichment is not the product. UNVERIFIED on any instance in this thread: the statistics call on RG-Ladder and vv-instance needs a higher permission than this thread has |
| The brain connects to Claude or ChatGPT with one link | Assertion | REPORTED: the connector steps sent to RG on 2026-08-05; `README.md` line 64 |
| The company's part is approving access and adding the connector. The team does not install software, sit through screen shares or maintain the system | Commitment | RULED by Andrew, 14:24: "yes" to the question whether this is the promise for every company |
| Ladder adds new material "on a schedule you set" | Commitment | RULED by Andrew, 14:24: "it is on a schedule determined by the client on a case by case basis depending on their needs" |
| Brains are running at a television production company, a professional community business and a creative studio | Assertion | REPORTED: Andrew, 14:04 message names the three clients. The sector words come from project memory and the AbrainOAG page on TBC. No client is named. The choice to describe them by sector is Claude's and is open to overrule |
| Two of them hold more than 9,000 pages of company material between them | Figure | VERIFIED 2026-12-11: `get_brain_identity` returned 4,443 pages for vv-instance and 4,992 pages for RG-Ladder, which is 9,435. The third brain was not reachable from this thread and is not counted |
| The eleven functions | Figure | VERIFIED: `README.md` lines 72 to 79, all eleven names match |
| The model is written for a seed-stage B2B software company in the United States | Boundary | REPORTED: `README.md` lines 53 and 190 |
| Maturity is in pilot. The full board has been run end to end on a real company's material, with a person reviewing the results | Assertion | REPORTED: `README.md` line 34 and line 213 |
| How each kind of gap is handled, and that only a missing document can be closed by writing one | Assertion | REPORTED: `README.md` lines 96 to 106 and 129 to 159; the essay's four kinds of gap |
| Automations are offered where the board shows the groundwork is in place | Assertion | REPORTED: `README.md` lines 108 to 125, `leverage/MENU-CATALOG.md` |
| The sales loop | Characterization of the roadmap | REPORTED: `Ladder-Product-Concept.md` section 3. Labeled "as designed" on the page |
| Running loops inside a company's tools is what Ladder is building next | Commitment | REPORTED: `README.md` line 36 |
| One company per instance; documents are not rewritten; drafts approved one at a time; the method is public | Assertion | REPORTED: `README.md` lines 163 to 178 |
| Everything about Example Co. | Invented | Labeled as invented in each panel |

What the page does not claim: named customers or results; automations running inside any company's tools; live or real-time syncing; that the model fits other sectors or stages; per-person permissions inside an instance.

## 6. Andrew's answers, 2026-12-11, 14:24 Pacific

His message, word for word: "1. yes, 2. it is on a schedule determined by the client on a case by case basis depending ont heir needs 3. I hate the word "several" but the brain is running at companies. This should be marketing startup 101, how do you present compelling traction when your traction is still suspect."

1. The setup promise stands for every company.
2. The refresh line now reads "on a schedule you set".
3. "Several" is gone. How the traction is presented is Claude's design, in section 6a.

## 6a. How the page presents traction

- Specifics in place of a quantifier. The hero carries a row, "In production at", with the three kinds of company. No count and no name.
- Depth in place of breadth. The Memory section gives one verified figure: more than 9,000 pages across two of the brains.
- Proof beside the claim. The working demo and the public repository are one click from every claim about the product.
- Nothing the product cannot back. No logos, no quotations, no invented figures.
- Still open, and Andrew's call: one sentence from a client, with or without a name, would be the strongest addition.

## 7. Not done

- Not pushed and not published. To publish: push this branch to `website`, then the two pushes in `COPY-HANDOFF.md` section 6.
- `SPEC.md` has not been updated. It still describes the first version.
- The link preview image, a recorded demo and a screen reader check are still open, as in `SPEC.md` section 9.
- The rendering was checked in headless Chrome at 1440 and 390 pixels wide with no console errors and no sideways scroll on the home page, the demo and the not-found page.
