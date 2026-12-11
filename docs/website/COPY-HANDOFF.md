# Ladder website: handoff to the copy thread

Written 2026-12-11 at about 14:05 Pacific by the thread that built and deployed the site. The copy thread should read this first. The site spec is `docs/website/SPEC.md` in the repository (Project copy: `claude/Ladder-Website-Spec-2026-12-11.md`).

Each factual statement carries a tag. VERIFIED means a file was read or a command was run in the build thread, and the evidence is named. REPORTED means it comes from a document or from Andrew. UNVERIFIED means it was not checked.

## 1. Where the site stands

| Item | State | Tag and evidence |
|---|---|---|
| Site files | Folder `site/` on branch `website` of the GitHub repository `agshipley/Ladder`. The site files last changed in commit `7ebc684` | VERIFIED: `git ls-remote --heads origin`, 13:53 Pacific |
| Published copy | Branch `website-live` at commit `7dd069c`. GitHub built and deployed it at 21:52 UTC with the result "success" | VERIFIED: `gh run list -R agshipley/Ladder` |
| Domain | `ladderai.co`, registered at Wix. Its records (the entries that tell other computers which server answers for the name) were pointed at GitHub at about 13:27 Pacific | VERIFIED on the Wix records screen. The table of records is in the spec, section 6 |
| Are the records right at the source | Yes, at 14:10 Pacific. Google's public lookup service returned the four GitHub addresses for `ladderai.co` and `agshipley.github.io` for `www.ladderai.co` | VERIFIED: `dns.google` lookups for both names |
| Has GitHub accepted the domain | Not as of 14:10 Pacific. Its check still reported "NotServedByPagesError" | VERIFIED on the GitHub Pages settings screen |
| Why not | GitHub's checker is probably still holding a copy of the old Wix records. Each record tells other computers to keep their copy for one hour | UNVERIFIED as the cause |
| HTTPS (the encrypted form of the address, with the padlock) | Not on. GitHub offers the setting only after its own check of the domain passes | VERIFIED on the GitHub Pages settings screen at about 13:30 Pacific |
| Private preview | `https://claude.ai/artifact/HraWrCjJ1sYT4PhbE2Dnog` ("Ladder website draft"), version `1797026062-76b3`, matches the published files | VERIFIED: publish result, 21:54 UTC |

The build thread has a scheduled check that re-runs GitHub's check of the domain and turns on HTTPS in the GitHub settings once GitHub offers it. The next check is at 14:22 Pacific and it repeats every 15 minutes until the step is done. The copy thread does nothing about the domain.

Copy work does not wait on the domain. A change pushed to `website-live` is built and deployed by GitHub whether or not the domain has taken effect. Until it does, the private preview is the place to look at the pages.

Wix holds the domain registration and its records. Nothing of the site is built or hosted in Wix. The domain must stay unassigned to any Wix site.

## 2. What Andrew said about the copy

His message of 2026-12-11, 13:43 Pacific, word for word:

> to be clear, I don't want this built in wix. I want you to build it. I assume you're running like a cron job checking here and you will automatically complete the build once the domain records take effect. Within the next few hours I would like to be shifting to a different thread here where we can start working on the copy ("Ladder ingests the documents a company gives it into one cited record, grades 83 operating areas against a reference model of what a well-run early-stage company maintains, and helps close the gaps it finds." yikes... this is a TERRIBLE way to describe the memory layer and COMPLETELY occludes the value of that stage. You aren't just getting documents, you aren't just getting a single cited record, YOU don't have to do much of anything. "83 operating areas" jfc that somehow makes the product seem like more than it is and less than it is at the same time. The constant foregrounding of me throughout the page is insane for a product driven company page (this isn't a consultancy).) — What YOU are currently blocking is us moving to that phase

His earlier verdict on the first version, the same day: "good enough for now" and "push it, we can edit once it's up".

## 3. What was already changed in response

Commit `7ebc684`, published as `7dd069c`:

- The "Who runs it" block is gone from the end of the home page.
- The byline is gone from the essay page. The byline was added by the build thread. The essay's source document has none.
- No visible text on the site names Andrew. VERIFIED: a search of `site/` for his name, "founder" and "founded" finds only the essay's own use of "founders" and the repository links. The repository links contain `agshipley` in their address because that is the account the repository lives in.

## 4. What the copy thread has to rewrite

| Item | Where it is | Text as published |
|---|---|---|
| Hero sentence | `site/index.html` line 38. The same sentence is on lines 7 and 9, which are the description that search results and link previews show | "Ladder ingests the documents a company gives it into one cited record, grades 83 operating areas against a reference model of what a well-run early-stage company maintains, and helps close the gaps it finds." |
| Memory layer | `site/index.html` line 85 | "Documents, spreadsheets, decks, PDFs, policies, and transcripts are ingested into one knowledge base. Any AI client that speaks the Model Context Protocol can query it, including Claude and ChatGPT. Search results point back to the source documents." |
| Memory layer, closing section | `site/index.html` line 202 | "Ladder is deployed as a dedicated instance per company. It starts from the documents the company hands over." |
| Memory layer, demo steps 1 and 2 | `site/assets/demo.js` lines 11 and 12 | "A company starts by listing where its knowledge lives and handing over what it can export. Ladder ingests what it is given and records what it was not given." and "The ingested documents become one record that any AI client speaking the Model Context Protocol can query." |
| "83 operating areas" | `site/index.html` lines 7, 9, 38 and 90, and line 50 (a label that only screen readers speak). `site/assets/demo.js` line 13 | Line 90: "The record is judged against a reference model of what a well-run early-stage company maintains: 83 operating areas across 11 functions." |
| Everything else | Section headings, the gap and menu sections, the demo narration | Written by the build thread from the README. Andrew has not reviewed them line by line |

The essay page is Andrew's text, word for word. It is not edited without him.

## 5. The build thread's reading of the critique

This section is Claude's reading. None of it is Andrew's position until he says so.

The hero sentence lists what the system does in the order it runs. It does not say what the company has afterwards. That is the fault in all three clauses.

"The documents a company gives it" is wrong in two ways that Andrew named. It narrows the input to documents. It also makes the company the party doing the work. The site repeats the second fault in the closing section ("the documents the company hands over") and in the first demo step ("handing over what it can export").

The site copy for the memory layer was taken from the README, lines 61 to 66, which describes the layer the same way: documents go in, a searchable knowledge base comes out. The README is therefore not a sufficient source for this rewrite. Two documents hold material closer to what Andrew said:

- `remote-ingestion-demo-protocol.md` in the Project, section 6, "Customer burden checklist (reference run, actuals)". It lists the customer's one-time steps as authorizing the syncs, accepting the provisioned instance and approving the connector, and it lists as zero: machine access, screen shares, ongoing maintenance, schema work and review labor. REPORTED: the document says it was written on July 28, 2026 from one engagement.
- `Ladder-Product-Concept.md` in the repository, line 27, which calls the layer "a single owned, cross-linked, queryable knowledge layer, accessible from any AI client", and line 65, which gives an example of use: a VP of Sales asks what objections came up most in lost deals last quarter and gets a sourced answer from the call transcripts. REPORTED.

Two facts have to come from Andrew before the memory copy is drafted, because a prospect will rely on them and the only written source is one reference run:

1. What a company does at setup, and what Ladder does. The spec's list of things the site does not claim includes "That Ladder finds a company's sources on its own. It ingests what it is given." The build thread wrote that line. It may be the framing he is rejecting.
2. What the company has once the memory layer is running, in his words. His message says what it is not ("You aren't just getting documents, you aren't just getting a single cited record") and does not yet say what it is.

"83 operating areas" is an accurate count (VERIFIED: README, line 70, and `board/display-names.ts`). Used in the first sentence it presents the product as a checklist of a certain length. The build thread's pick is to take the number out of the hero sentence, the two description lines and the layer summary, and to leave it where the board itself is on screen and the reader can see the squares.

## 6. How to change the site and publish it

The session needs the repository `agshipley/Ladder` with permission to push. The build thread had it through the Claude GitHub App.

```
git clone https://github.com/agshipley/Ladder && cd Ladder
git checkout website
# edit files under site/
git add -A site docs/website
git commit -m "<what changed>"
git push origin website
git push origin "$(git subtree split --prefix site)":refs/heads/website-live
gh run list -R agshipley/Ladder --limit 1
```

The second push sends the contents of `site/` to the `website-live` branch, which is the branch GitHub publishes. The last command shows GitHub's build of that push. It reads "completed" and "success" after about 40 seconds. VERIFIED: this sequence published commit `7dd069c`.

Rules for the files:

- Branch `main` is not touched.
- `site/CNAME` holds the domain name. If it is deleted, the site leaves the domain.
- `site/.nojekyll` and `site/robots.txt` stay.
- The site has no build step. The files in `site/` are the files that are served.

Checks to run before publishing a copy change:

- Render the changed pages at 1440 and 390 pixels wide and look at them. `docs/website/shoot.py` does this in a cloud session against a local server (`cd site && python3 -m http.server 8765 --bind 127.0.0.1`).
- No em dashes, no en dashes and no arrows in the copy.
- Every sentence classified and checked against its source (the client-gate skill). The list of things the site does not claim is in the spec, section 7.
- The essay page unchanged, unless Andrew changed the essay.

To refresh the private preview: `python3 docs/website/make-preview.py site <empty folder>`, then publish the four changed files to the artifact with slug `887e5141-e9e3-42ab-850f-e6b2eaad5677`.

If the copy thread has no shell and no repository access, it can still settle the wording with Andrew. The agreed text then goes to a thread that can publish it. The build thread can.

## 7. Rules Andrew set on 2026-12-11

- Console and browser chores are done by Claude. His words: "don't tell me to go into wix.com and start clicking things you can do yourself" and "when I said build the website I didn't say force me to sit around waiting to click buttons you can click yourself. I meant build and deploy the fucking website".
- Of his two connected Chrome browsers, the one with device id `20cecb14-973e-4c29-9ad7-488a892741dc` is signed in to Wix and GitHub. The other one is not signed in to Wix. The extension's display names ("Browser 1", "Browser 2") swapped between 13:25 and 14:07 Pacific, so the device id is the only reliable way to pick. He is not asked which to use.
- "Whenever you start messing around in the browser it slows my computer to a crawl every time". Copy work needs no browser.
- Claude does not type passwords. If a console signs him out, he signs back in and Claude continues.
- No client is named on the site. Naming one is his call.
- The project writing bar applies to the site and to replies: plain declarative sentences, no em dashes, no fragments for rhythm, no reversal constructions, no slogans, nothing written to be quoted.

## 8. Not built

The link preview image, a recorded version of the demo, and a screen reader check. The spec, section 9, has the list.
