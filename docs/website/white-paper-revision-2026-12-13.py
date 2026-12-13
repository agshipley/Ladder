import re, sys, html
p = sys.argv[1]
s = open(p, encoding="utf-8").read()

def words(t):
    art = t[t.index('<article class="essay">'):t.index('<section class="notes"')]
    art = re.sub(r'<sup>.*?</sup>', '', art)
    return len(html.unescape(re.sub(r'<[^>]+>', ' ', art)).split())

before = words(s)
edits = []
def rep(old, new):
    global s
    assert s.count(old) == 1, (s.count(old), old[:70])
    s = s.replace(old, new)
    edits.append((old, new))

# II. Empirical introduction
rep("The technology is not the weak link in this story. The same class of system that produces nothing inside those companies writes working software and is used daily by millions of people. When a tool that capable fails at those rates across that many organizations, the explanation has to lie in what the tool is being asked to work on. A startup has the same problem at a smaller size.",
    "Results like these have more than one cause. Some projects are badly chosen, some cost more than they return, and some are resisted by the people meant to use them. One cause is independent of all of those, and it is the subject of this paper. The same class of system that produces nothing inside those companies writes working software and is used daily by millions of people. Better models widen the set of tasks a machine can perform. They do not widen the set of tasks a particular company is in a position to hand over. That second set depends on the condition of the company, and a startup faces the same limit at a smaller size.")

# V. Historical analogy
rep("and the function reorganized itself to be read. Sales,",
    "and the function reorganized itself to be read. Being readable also changed what those functions could do. Books that reconcile made budgeting and cost control possible, and a codebase with its history and its tests can be changed by a large team many times a day. Sales,")

rep("The failure statistics above are what happens when every function in the company is examined at once by a reader that has never had to make allowances.",
    "Part of what the failure statistics above record is every function in a company being examined at once by a reader that has never had to make allowances.")

# IV. Economics of legibility (new section)
rep("    <h2>The second problem</h2>",
    "    <h2>Why companies have lived with it</h2>\n"
    "    <p>For most of a company's early life, leaving things unwritten is the sensible choice. Keeping a record current costs time, and the return is small when the founder can answer the question in thirty seconds and is also the person most likely to ask it. Until recently the only return on writing things down was what people got from it: easier handoffs, continuity when someone left, and oversight.</p>\n"
    "    <p>AI changes both sides of that calculation. It lowers the cost, because transcribing, reconciling and drafting are work a model does cheaply. It raises the return, because a record a machine can read supports far more work than one kept for people. A folder of signed contracts used to be opened for a renewal or a dispute. The same contracts can now feed renewal tracking, the revenue forecast and a running list of the obligations coming due.</p>\n"
    "    <p>Not everything should be written down. Some knowledge depends too much on context, and some tasks come up too rarely to be worth the effort. The line between what is worth writing down and what is not has moved.</p>\n"
    "    <h2>The second problem</h2>")

# VIII. Executive expertise
rep("A young company rarely has that person in every function. The founders know their own company better than anyone, and in most functions they are doing the job for the first time.",
    "A young company rarely has that person in every function and cannot yet justify the salaries. The founders know their own company better than anyone, and in most functions they are doing the job for the first time. The usual substitutes are advisors, consultants and part-time executives, each of whom has to learn the company before the advice is worth much. AI lowers the cost of that expertise on the same condition, because knowing what a finance function needs is useful only to a company the expert can read.")

# IX. Priority, then III. Unwritten versus not built
rep("It sets what the company has against what a company at its stage should have, function by function.</p>",
    "It sets what the company has against what a company at its stage should have, function by function. The stage matters. A seed-stage company can leave purchasing informal for years and cannot do the same with its pipeline or its cash. The comparison is worth having because it shows which gaps are worth closing now.</p>\n"
    "    <p>A gap in that comparison can mean two different things. Take two companies whose records say almost nothing about how they find customers. In the first, the founder runs the same process on every deal and has never written it down. It can be recovered from her calendar, her email and an hour of her time. In the second, every deal happened differently, and there is nothing to recover. That company has to decide whom it sells to, choose where it will track deals, and start reviewing them on a schedule. A model can design a sales process for it in minutes, but the company still has to adopt the process and run it. Better search fixes neither company. A perfectly indexed company can still be an immature one, and good retrieval mostly makes that easier to see.</p>")

# VII. Remediation that hides the gap; gaps of several kinds
rep("A tool that marks one of these gaps resolved because a document was produced has created the appearance of the habit and erased the evidence of its absence.</p>",
    "Onboarding shows how this goes wrong. A model asked to fix a company's onboarding writes a good manual. The next reading of the record finds the manual and reports that onboarding is in place, although no new hire has been taken through it. A tool that marks one of these gaps resolved because a document was produced has created the appearance of the habit and erased the evidence of its absence.</p>\n"
    "    <p>A single function usually has gaps of more than one kind, and the order matters. The pricing decision comes before the pricing policy, and the pipeline system has to be running before a weekly review of it can become a habit.</p>")

# IX / V. Automation
rep("Once the gaps are closed, giving routine work to AI is a reasonable next step.",
    "A company does not have to close every gap before AI is useful, because a model can lay out the decision and draft the document along the way. Once a function is defined, giving its routine work to AI is a reasonable next step. Work the company could not have afforded to staff also becomes worth doing, as budgeting did once the books could be read.")

# VI. Cold-read test
rep("All of this comes down to one measurement, and any company can take it this week.",
    "All of this comes down to one test, and any company can run it this week.")
rep("That second number is usually the more expensive one.", "That second comparison is usually the more expensive one.")
rep("A team that fails the second grade has decisions to make, and no tool will make them.</p>",
    "A team that fails the second grade has decisions to make, and no tool will make them. Where neither the record nor the founders have an answer, the thing has not been built yet.</p>\n"
    "    <p>Two cautions apply. A model can miss an answer that is in the record, so check a blank against the documents before concluding that the company lacks it. Agreement is also not proof. The founders and the strategy documents can agree that the customer is the enterprise software company while the closed deals show most of the revenue coming from somewhere else. Where an answer can be checked against invoices, closed deals or the bank statement, check it there.</p>")
rep("tells them which of the two problems they have.", "tells them which problem they have.")

open(p, "w", encoding="utf-8").write(s)
after = words(s)
print("words before", before, "after", after, "added", after - before)
import json
json.dump(edits, open("/tmp/wp_edits.json", "w"))
bad = [c for c in ("—", "–", ";") if any(c in n for _, n in edits)]
print("dash or semicolon in new text:", bad)
