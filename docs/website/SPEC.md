# Ladder website: spec

Version 1.2, 2026-12-11. Status: reviewed by Andrew ("good enough for now"), pushed, and published with GitHub Pages. The domain is `ladderai.co`, bought at Wix on 2026-12-11. The domain's records at Wix were pointed at GitHub on 2026-12-11. At 13:51 Pacific the address did not load yet and GitHub's own check of the domain had not passed. The copy is due for a rewrite with Andrew. His critique and the state of the site are in `docs/website/COPY-HANDOFF.md`.

## 1. Purpose and reader

The site has one job: a founder or operator of an early-stage company should understand what Ladder does, see the board on a sample company, and get in touch. It also gives the essay "Can Your Company Be Read?" a permanent address that can be shared.

The reader is a serious adult who has read a decent book. The copy follows the project writing bar: plain declarative sentences, no slogans, no em dashes, nothing written to be quoted.

## 2. What is built

Everything is in `site/`. It is plain HTML, CSS and JavaScript with no framework and no build step, so any static host can serve the folder as it is.

| File | What it is |
|---|---|
| `index.html` | Home page: hero with the sample board, an excerpt of the essay, the three layers with their status, the verdicts, how gaps close, three menu examples, data handling, the cold-read test, contact |
| `demo.html` | Five-step clickable demo on an invented company |
| `can-your-company-be-read.html` | The essay, word for word from the Google Doc (checked by script: 1,902 words, identical sequence) |
| `404.html` | Not-found page |
| `assets/site.css` | All styles |
| `assets/sample.js` | The invented company: 83 areas with verdicts and one-line findings, five areas with full detail, sources, the sample query, three menu examples |
| `assets/site.js` | Shared drawing code and the home page board |
| `assets/demo.js` | The demo |
| `assets/logo.svg` | The logo, redrawn as a vector from the LinkedIn image |
| `assets/fonts/` | Spectral, Public Sans, IBM Plex Mono (all SIL Open Font License), served from the site itself |
| `CNAME` | One line, `ladderai.co`. GitHub Pages reads it to know the site's own domain |
| `.nojekyll` | Empty file. Tells GitHub Pages to serve the files as they are |
| `robots.txt` | Allows all crawlers |

Two helper scripts sit beside this spec and are not part of the site: `make-preview.py` builds the private preview copy, and `shoot.py` takes screenshots of the pages in a headless browser.

The site makes no requests to third parties. It sets no cookies and runs no analytics, and the footer says so. If analytics are added later, the footer sentence has to change.

## 3. Where each piece of copy comes from

| Copy | Source |
|---|---|
| Headline, problem excerpt, cold-read test, essay page | "Can Your Company Be Read?" (Andrew's Google Doc), verbatim |
| Three layers, verdict definitions, gap table, data-handling points, layer status | `README.md` and `STATE-OF-LADDER.md` in this repository, lightly reworded |
| Menu examples | `leverage/MENU-CATALOG.md` and `leverage/RESOLVER-MAPPING.md`, applied by hand to the sample board (the resolver script was not run) |
| Area ids and names | `board/display-names.ts`, with internal annotations removed |
| Sample company findings, file names, figures | Invented for the site. Labeled as invented wherever they appear |

New wording that has no source and needs Andrew's eye: the hero sentence, the section headings, and the demo narration. Andrew rejected the hero sentence and the description of the memory layer on 2026-12-11.

## 4. Design

The site uses the maturity board's own design tokens (`board/src/styles.css`) so the product and the site look like one thing: the paper background, the ink color, the verdict colors, and the three typefaces. The logo blue from LinkedIn (`#1b40dc`) is the only added color and is used for links and buttons.

The one graphic is the board drawn as rows of small squares, one row per function, one square per area. How full a square is shows how much is there: solid for In place, half for Needs work, outline for Missing, dashed for We couldn't see it, a dot for not scored. Color repeats the same information, so the graphic does not depend on color alone.

Light theme only. Works from 390px wide. Keyboard: the board is one tab stop and the arrow keys move between squares.

## 5. The demo

The demo follows the five-beat arc of the design-partner demo script of 2026-07-16 (Google Doc "Ladder-Demo-Script"): sources, one record, the board, closing a gap, the record improves. That script is a draft and was never ruled. It left open what data could be shown. This build uses an invented company, which is the only one of the three options that needs no ruling.

The story: Example Co. hands over three sources and withholds three. A question about average contract value returns three cited figures that disagree. The board shows Metrics definitions as Missing. Ladder drafts the document and marks the contract-value choice as Decision required. The viewer picks a definition and approves. The area is re-graded, and two neighboring areas (a system gap and a habit gap) stay as they were.

The verdict labels, the coverage disclosure, and the checks on a draft match the product. The screens are simplified and say so.

## 6. Hosting and cost

**As deployed:** GitHub Pages serves the `website-live` branch, which holds the contents of `site/` at its top level. Work happens on the `website` branch. After each change, `website-live` is regenerated from `site/` (`git subtree split --prefix site`) and pushed, and GitHub rebuilds the site within about a minute. The address is `https://ladderai.co`; `www.ladderai.co` redirects to it once both records are set at Wix. The cost is the domain registration and nothing else.

**Domain records at Wix, set on 2026-12-11** (Wix account, Domains, Manage DNS Records for `ladderai.co`):

| Type | Host | Value | Note |
|---|---|---|---|
| A | `ladderai.co` | `185.199.108.153` | Replaced Wix default `185.230.63.171` |
| A | `ladderai.co` | `185.199.109.153` | Replaced Wix default `185.230.63.186` |
| A | `ladderai.co` | `185.199.110.153` | Replaced Wix default `185.230.63.107` |
| A | `ladderai.co` | `185.199.111.153` | Added |
| CNAME | `www.ladderai.co` | `agshipley.github.io` | Replaced Wix default `cdn3.wixdns.net` |

The four addresses are the ones GitHub lists for a bare domain. The mail records (five MX records for Google Workspace) and the two TXT records were not touched. The domain is not assigned to any Wix site, and it should stay that way: assigning it to a Wix site needs a paid Wix site plan and would point the address away from this site.

The folder is static, so the host can be changed without touching the code.

- **GitHub Pages**: free for public repositories on the free plan, with custom domains and HTTPS. No new account. GitHub's published limits page says Pages may not be used as free hosting "to run your online business", and it names e-commerce sites and sites mainly aimed at commercial transactions or commercial software as a service. Whether a company information site with no transactions falls inside that limit is Andrew's call. The page to read is "GitHub Pages limits" in GitHub's documentation.
- **Cloudflare Pages**: free plan with 500 builds a month and custom domains. Needs a Cloudflare account. Its terms on commercial use were not read for this spec.

A custom domain is the only item that costs money. The first deployment can go out on the host's default address without one.

## 7. What the site does not claim

- Customers, logos, testimonials, or results.
- Automations running inside a company's tools. The Leverage status says these are not deployed.
- That Ladder finds a company's sources on its own. It ingests what it is given.
- That the reference model fits companies outside US, seed-stage B2B software.
- That anything in the sample company is real.

## 8. Decisions that are Andrew's

Decided on 2026-12-11: push to the public repository and host on GitHub Pages; domain `ladderai.co`; contact address `hello@ladderai.co`; the site is built and hosted outside Wix, which holds only the domain.

Andrew on 2026-12-11: "The constant foregrounding of me throughout the page is insane for a product driven company page (this isn't a consultancy)." The "Who runs it" block and the essay byline were removed the same day. Removing the byline was the build thread's choice and is open to overrule.

Still open:

1. Whether any client may be named. None is named now.
2. Whether mail sent to `hello@ladderai.co` arrives. Andrew said the email is set up, and the domain carries Google Workspace mail records. No test message was sent.

## 9. Not built yet

- Link preview image. Canonical addresses are in place.
- "Enforce HTTPS" in the repository's Pages settings. GitHub offers it after the domain resolves.
- A recorded version of the demo. It can be captured from `demo.html` in a cloud session.
- A deploy workflow. It depends on the host.
- A check of how the site reads in a screen reader. Markup uses real headings, lists, tables, buttons and labels, but no screen reader was run.

## 10. Checks run on this build

- Every page rendered in headless Chrome at 1440px and 390px with no console errors and no sideways scroll.
- Every local link and anchor resolves to a file or an id.
- The 83 area ids match `board/display-names.ts` exactly, and the per-function counts match the README table.
- The essay page matches the source document word for word.
- Every sentence on the home and demo pages was classified and checked against its source before delivery. Sentences that failed were rewritten or cut.
