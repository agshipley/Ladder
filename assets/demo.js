/* The five-step demo. Follows the arc of the design-partner demo script:
   sources, the brain, the board, closing a gap, the board changes.
   Everything shown belongs to Example Co., which is invented. */
(function () {
  "use strict";
  var S = window.LADDER_SAMPLE, U = window.LADDER_UI;
  var root = document.getElementById("demo");
  if (!S || !U || !root) return;

  var STEPS = [
    { t: "Connect", n: "Ladder starts by learning the company. Example Co. approved access to three of the places where its knowledge lives, and Ladder built the brain from them. Three other sources are not yet connected, and Ladder will say so when it assesses the company." },
    { t: "The brain", n: "With the brain connected, anyone at Example Co. can ask Claude or ChatGPT about the company and get an answer drawn from its own material. This answer also shows why a brain is only the first stage: the company uses three definitions of contract value, and the brain cannot say which is right." },
    { t: "What is missing", n: "Now Ladder does what a senior hire would do first. It reads the brain, function by function, against what a company at this stage should have in place. Select any area to see the verdict and the evidence. The outlined areas show the main kinds of result." },
    { t: "Creating it", n: "Example Co. has no written metrics definitions, so Ladder drafts them from the company's own material. The draft reaches a choice the company has never made and marks it Decision required." },
    { t: "What changed", n: "Once the draft is approved, the document joins the brain, and the area is read again the next time the board is run. The other two areas shown below stay where they are until the system exists and the routine leaves a record. The board also determines what the company is ready to automate." }
  ];
  var MARKS = ["GTM-20", "GTM-11", "GTM-14", "ENG-03", "CAP-02"];
  var st = { step: 0, sel: "GTM-20", choice: null, approved: false };

  var stepsEl = root.querySelector("[data-steps]");
  var narrEl = root.querySelector("[data-narr]");
  var stageEl = root.querySelector("[data-stage]");
  var backBtn = root.querySelector("[data-back]");
  var nextBtn = root.querySelector("[data-next]");
  var e = U.esc;

  function chips(list, cls) {
    return '<ul class="chips">' + list.map(function (s) { return '<li class="chip' + (cls || "") + '">' + e(s) + "</li>"; }).join("") + "</ul>";
  }

  function sources() {
    return '<div class="panel"><ul class="src">' + S.SOURCES.map(function (s) {
      var on = s.status === "in";
      return '<li class="' + (on ? "on" : "off") + '"><span class="s-name">' + e(s.name) + '</span><span class="s-what">' + e(s.what) +
        '</span><span class="s-st">' + (on ? U.pill("in", "Connected") + " " + s.count + " files" : U.pill("unseen", "Not connected")) + "</span></li>";
    }).join("") + "</ul></div>" +
      '<p class="under">' + S.documents + " documents are in the brain. When the evidence for an area would be in a source that is not connected, Ladder says it could not see the area and leaves it unscored.</p>";
  }

  function record() {
    var q = S.QUERY;
    return '<div class="panel chat"><div><div class="who-line">Asked in Claude, connected to Example Co.\'s brain</div><div class="q">' + e(q.q) +
      '</div></div><div class="a"><div class="who-line">Answer</div><p>' + e(q.lead) + '</p><ul class="answers">' +
      q.answers.map(function (a) {
        return '<li><span class="v">' + e(a.value) + '</span><span class="b">' + e(a.basis) + '</span><span class="cite">' +
          '<span class="chip">' + e(a.doc) + ", " + e(a.where) + "</span></span></li>";
      }).join("") + "</ul><p>" + e(q.close) + "</p></div></div>" +
      '<p class="under">All three citations are accurate. Accurate citations show that each document was read faithfully, but they cannot show which document describes the company.</p>';
  }

  function board() {
    var gtm = S.FUNCTIONS[0], rest = S.FUNCTIONS.slice(1), c = S.counts();
    var cov = S.SOURCES.map(function (s) {
      return '<span class="chip ' + (s.status === "in" ? "chip--on" : "chip--off") + '">' + e(s.name) + (s.status === "in" ? "" : ": not connected") + "</span>";
    }).join("");
    return '<div class="boardwrap"><div class="panel">' +
      '<div class="cov"><span>What this board could see:</span>' + cov + "</div>" +
      '<div class="board-body"><h3 class="fn-title">' + e(gtm.name) + "<span>Each area shown as a tile</span></h3>" +
      '<div class="tiles">' + gtm.areas.map(function (a) {
        return '<button type="button" class="tile' + (MARKS.indexOf(a.id) !== -1 ? " mark" : "") + '" data-id="' + a.id + '" data-s="' + a.state +
          '" aria-pressed="' + (a.id === st.sel) + '"><span class="t-id">' + a.id + '</span><span class="t-name">' + e(a.name) + "</span><span>" + U.pill(a.state) + "</span></button>";
      }).join("") + "</div>" +
      '<div class="others"><h3 class="fn-title">The other ten functions<span>One square for each area</span></h3><div class="fb-rows" data-rows></div>' +
      '<ul class="legend">' + U.legendHtml(c) + "</ul></div></div></div>" +
      '<div class="detail" data-detail aria-live="polite">' + U.detailHtml(S.byId[st.sel], { action: true }) + "</div></div>";
  }

  var OPTIONS = [
    { v: "$48,000", t: "Annual contract value at signing, including one-time fees", s: "Board Deck 2026-01.pdf" },
    { v: "$41,500", t: "Annual recurring list price, before discounts", s: "Pricing and packaging.xlsx" },
    { v: "$36,200", t: "Annual recurring revenue booked on closed-won deals", s: "Model v5 FINAL v2.xlsx" }
  ];

  function draft() {
    var ready = st.choice !== null;
    return '<div class="draft"><div class="panel doc"><span class="banner">' + (st.approved ? "Approved" : "Draft for review") + "</span>" +
      "<h3>Metrics definitions</h3><p class=\"sub\">Drafted from Example Co.'s brain.</p>" +
      "<h4>1. Recurring revenue</h4><p>Recurring revenue is subscription revenue under a signed contract, recognized monthly over the contract term.</p>" +
      chips(["Customer contract template.docx", "Board Deck 2026-01.pdf"]) +
      "<h4>2. Average contract value</h4>" +
      '<fieldset class="decide" style="margin-inline:0"><legend class="visually-hidden">Choose a definition of contract value</legend>' +
      '<div class="d-title">Decision required</div><p>The brain holds three definitions. Choose the one the company will use.</p>' +
      OPTIONS.map(function (o, i) {
        return '<label for="opt' + i + '"><input type="radio" name="acv" id="opt' + i + '" value="' + i + '"' + (st.choice === i ? " checked" : "") + (st.approved ? " disabled" : "") +
          "><span>" + e(o.t) + '<span class="dsrc">' + e(o.s) + '</span></span><span class="dv">' + o.v + "</span></label>";
      }).join("") + "</fieldset>" +
      "<h4>3. Customer acquisition cost</h4><p>CAC is sales and marketing spend for a quarter divided by the number of new customers signed in that quarter. Salaries are included.</p>" +
      chips(["Monthly P&L 2026-09.xlsx"]) +
      "<h4>4. Revenue retention</h4><p>Net revenue retention compares the recurring revenue of last year's customers with the same customers' recurring revenue today, including expansion. Gross revenue retention leaves expansion out.</p>" +
      chips(["Model v5 FINAL v2.xlsx"]) + "</div>" +
      '<div class="panel checks"><h4>Checks on this draft</h4><ol>' +
      "<li><span>Outline follows the fixed template<small>All four required sections are present.</small></span></li>" +
      "<li><span>Citations are true<small>Every quotation appears word for word in its source.</small></span></li>" +
      "<li><span>Structure and authority review<small>Passed.</small></span></li>" +
      "<li><span>Blind review<small>A reviewer with no other context read it as the person who would receive it.</small></span></li>" +
      '<li class="' + (st.approved ? "" : "wait") + '"><span>Human approval<small>' +
      (st.approved ? "Approved." : ready ? "Ready for approval." : "Waiting for the decision in section 2.") + "</small></span></li></ol>" +
      (st.approved
        ? '<button type="button" class="btn btn--primary" data-go="4">See what changed</button>'
        : '<button type="button" class="btn btn--primary" data-approve' + (ready ? "" : " disabled") + ">Approve draft</button>") +
      '<p class="why">Drafts are approved one at a time by a person. Nothing joins the brain automatically.</p></div></div>';
  }

  function after() {
    if (!st.approved) {
      return '<div class="panel notice"><p>The draft has not been approved yet. Choose a definition and approve the draft to see what changes.</p>' +
        '<button type="button" class="btn btn--primary" data-go="3">Go to the draft</button></div>';
    }
    var c = S.counts();
    return '<div class="panel tally">' +
      "<div><b><span class=\"was\">" + S.documents + "</span>" + (S.documents + 1) + "</b><span>documents in the brain</span></div>" +
      "<div><b><span class=\"was\">" + c.in + "</span>" + (c.in + 1) + "</b><span>areas in place</span></div>" +
      "<div><b><span class=\"was\">" + c.miss + "</span>" + (c.miss - 1) + "</b><span>areas missing</span></div></div>" +
      '<div class="outcomes">' +
      '<div class="panel"><div class="move">' + U.pill("miss") + '<span class="to">becomes</span>' + U.pill("in") + "</div><h4>Metrics definitions</h4><p>The approved document is now part of the brain, with contract value defined as " +
      e(OPTIONS[st.choice].t.charAt(0).toLowerCase() + OPTIONS[st.choice].t.slice(1)) + ". The area is read again the next time the board is run, and in this example it comes back In place.</p></div>" +
      '<div class="panel"><div class="move">' + U.pill("work") + '<span class="to">stays</span></div><h4>Pipeline system of record</h4><p>A drafted document cannot close this. It turns green when a pipeline system exists and the records have moved into it.</p></div>' +
      '<div class="panel"><div class="move">' + U.pill("work") + '<span class="to">stays</span></div><h4>Pipeline review and forecast cadence</h4><p>Ladder can supply the review template. The area turns green when dated review notes start appearing.</p></div></div>' +
      '<div class="panel menu-card demo-menu"><div class="fb-head"><span class="fb-title">What Example Co. is ready to automate</span><span class="fb-note">Stage 3, a few examples</span></div><ul class="menu">' +
      S.MENU.map(function (m) {
        var refs = m.refs.map(function (id) { var a = S.byId[id]; return e(a.name) + " (" + U.label(a.state).toLowerCase() + ")"; }).join(", ");
        return '<li><span class="m-name">' + e(m.name) + "</span><span>" + U.pill(m.tone, m.disposition) + '</span><span class="m-note">' + e(m.note) +
          (refs ? '<span class="m-refs">' + refs + "</span>" : "") + "</span></li>";
      }).join("") + "</ul></div>" +
      '<div class="panel endcap"><p>To see Ladder at work on your own company, get in touch.</p><div class="actions">' +
      '<a class="btn btn--primary" href="./#contact">Book a demo</a><a class="btn btn--quiet" href="docs.html">Read the documentation</a></div></div>';
  }

  var RENDER = [sources, record, board, draft, after];

  function select(id) {
    st.sel = id;
    var det = stageEl.querySelector("[data-detail]");
    if (det) det.innerHTML = U.detailHtml(S.byId[id], { action: true });
    Array.prototype.forEach.call(stageEl.querySelectorAll("[data-id]"), function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-id") === id));
    });
  }

  function render(focusStage) {
    stepsEl.innerHTML = STEPS.map(function (s, i) {
      return '<li><button type="button" data-go="' + i + '"' + (i === st.step ? ' aria-current="step"' : "") + (i < st.step ? ' class="done"' : "") +
        '><span class="n">' + (i + 1) + '</span><span class="t">' + e(s.t) + "</span></button></li>";
    }).join("");
    narrEl.textContent = STEPS[st.step].n;
    stageEl.innerHTML = RENDER[st.step]();
    if (st.step === 2) {
      var rowsEl = stageEl.querySelector("[data-rows]");
      var cells = U.renderRows(rowsEl, S.FUNCTIONS.slice(1), MARKS);
      U.roving(rowsEl, cells, function (c) { select(c.getAttribute("data-id")); });
      select(st.sel);
    }
    backBtn.disabled = st.step === 0;
    nextBtn.hidden = st.step === STEPS.length - 1;
    nextBtn.textContent = st.step === 3 && !st.approved ? "Skip ahead" : "Next: " + (STEPS[st.step + 1] ? STEPS[st.step + 1].t.toLowerCase() : "");
    if (focusStage) { narrEl.focus({ preventScroll: true }); }
  }

  function go(n) {
    st.step = Math.max(0, Math.min(STEPS.length - 1, n));
    render(true);
    var top = root.getBoundingClientRect().top + window.scrollY - 76;
    if (window.scrollY > top) window.scrollTo(0, top);
  }

  root.addEventListener("click", function (ev) {
    var t = ev.target.closest("[data-go], [data-id], [data-approve], [data-back], [data-next]");
    if (!t || t.disabled) return;
    if (t.hasAttribute("data-go")) go(parseInt(t.getAttribute("data-go"), 10));
    else if (t.hasAttribute("data-approve")) { st.approved = true; go(4); }
    else if (t.hasAttribute("data-back")) go(st.step - 1);
    else if (t.hasAttribute("data-next")) go(st.step + 1);
    else if (t.hasAttribute("data-id")) {
      select(t.getAttribute("data-id"));
      var det = stageEl.querySelector("[data-detail]");
      if (det && window.matchMedia("(max-width: 1000px)").matches) det.scrollIntoView({ block: "start" });
    }
  });
  root.addEventListener("change", function (ev) {
    if (ev.target.name === "acv") { st.choice = parseInt(ev.target.value, 10); render(false); var r = document.getElementById("opt" + st.choice); if (r) r.focus(); }
  });

  render(false);
})();
