/* Shared rendering for the Ladder site: the board drawn as rows of cells, verdict pills,
   the area detail panel. Page-specific setup runs only where its container exists. */
(function () {
  "use strict";
  var S = window.LADDER_SAMPLE;
  if (!S) return;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
    });
  }
  function label(state) { return S.STATES[state].label; }
  function pill(state, text) {
    return '<span class="pill pill--' + state + '">' + esc(text || label(state)) + "</span>";
  }

  /* Rows of cells, one row per function. Returns the list of cell buttons. */
  function renderRows(el, functions, marks) {
    var i = 0;
    el.innerHTML = functions.map(function (f) {
      return '<div class="fb-row"><span class="fb-name">' + esc(f.name) + '</span><span class="fb-cells">' +
        f.areas.map(function (a) {
          var m = marks && marks.indexOf(a.id) !== -1 ? " mark" : "";
          return '<button type="button" class="c' + m + '" data-id="' + a.id + '" data-s="' + a.state +
            '" style="--i:' + (i++) + '" tabindex="-1" aria-pressed="false" aria-label="' +
            esc(a.name + ": " + label(a.state)) + '"></button>';
        }).join("") + "</span></div>";
    }).join("");
    var cells = Array.prototype.slice.call(el.querySelectorAll(".c"));
    if (cells[0]) cells[0].tabIndex = 0;
    return cells;
  }

  /* Arrow-key movement across a set of cells that acts as one tab stop. */
  function roving(container, cells, onSelect) {
    function rowOf(c) { return c.parentNode; }
    container.addEventListener("keydown", function (e) {
      var cur = document.activeElement;
      var idx = cells.indexOf(cur);
      if (idx === -1) return;
      var next = null;
      if (e.key === "ArrowRight") next = cells[idx + 1];
      else if (e.key === "ArrowLeft") next = cells[idx - 1];
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        var rows = Array.prototype.slice.call(container.querySelectorAll(".fb-cells"));
        var r = rows.indexOf(rowOf(cur));
        var col = Array.prototype.indexOf.call(rowOf(cur).children, cur);
        var target = rows[r + (e.key === "ArrowDown" ? 1 : -1)];
        if (target) next = target.children[Math.min(col, target.children.length - 1)];
      }
      if (next) {
        e.preventDefault();
        cur.tabIndex = -1; next.tabIndex = 0; next.focus();
        onSelect(next);
      }
    });
  }

  function legendHtml(c) {
    return [["in", "In place", c.in], ["work", "Needs work", c.work], ["miss", "Missing", c.miss],
            ["unseen", "We couldn't see it", c.unseen], ["na", "Not scored", c.notscored]]
      .map(function (x) {
        return '<li><span class="c" data-s="' + x[0] + '" aria-hidden="true"></span><b>' + x[2] + "</b> " + x[1] + "</li>";
      }).join("");
  }

  function readoutHtml(a) {
    return '<div class="ro-top"><span class="ro-name">' + esc(a.name) + '</span><span class="ro-id">' + a.id +
      "</span>" + pill(a.state) + "</div><p>" + esc(a.note) + "</p>";
  }

  /* The full detail panel for one area. */
  function detailHtml(a, opts) {
    opts = opts || {};
    var d = S.DETAIL[a.id];
    var h = '<div class="detail-top">' + pill(a.state) + '<span class="detail-id">' + a.id + ", " + esc(a.fn) + "</span></div>" +
      "<h3>" + esc(a.name) + "</h3>";
    if (!d) {
      return h + "<h4>What we found</h4><p>" + esc(a.note) + "</p>" +
        '<p class="muted" style="margin-top:14px;font-size:14px">' + esc(S.STATES[a.state].gloss) + "</p>";
    }
    h += "<h4>What we found</h4><p>" + esc(d.found) + "</p>";
    if (d.sources.length) {
      h += "<h4>Documents it rests on</h4><ul class=\"chips\">" + d.sources.map(function (s) {
        return '<li class="chip">' + esc(s) + "</li>"; }).join("") + "</ul>";
    }
    if (d.expected.length) {
      h += "<h4>Expected but not found</h4><ul>" + d.expected.map(function (s) {
        return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>";
    }
    if (d.kind) {
      h += '<div class="closes"><div><b>Kind of gap</b>' + esc(d.kind) + "</div><div><b>What Ladder does</b>" + esc(d.does) +
        "</div><div><b>" + (a.state === "unseen" ? "When it gets read" : "When it turns green") + "</b>" + esc(d.green) + "</div></div>";
    }
    if (d.action && opts.action) {
      h += '<button type="button" class="btn btn--primary" style="margin-top:20px" data-go="3">Draft this document</button>';
    }
    return h;
  }

  window.LADDER_UI = { esc: esc, pill: pill, label: label, renderRows: renderRows, roving: roving,
    legendHtml: legendHtml, readoutHtml: readoutHtml, detailHtml: detailHtml };

  /* ---------- home page ---------- */
  var brain = document.getElementById("brain");
  if (brain && S.ASK) {
    var tabsEl = brain.querySelector("[data-tabs]");
    var bodyEl = brain.querySelector("[data-body]");
    var chipList = function (list) {
      return '<ul class="chips">' + list.map(function (s) { return '<li class="chip">' + esc(s) + "</li>"; }).join("") + "</ul>";
    };
    var showAsk = function (i, focus) {
      var a = S.ASK[i];
      tabsEl.innerHTML = S.ASK.map(function (x, n) {
        return '<button type="button" role="tab" id="ask-tab-' + n + '" aria-selected="' + (n === i) + '" tabindex="' + (n === i ? 0 : -1) +
          '" data-ask="' + n + '">' + esc(x.tab) + "</button>";
      }).join("");
      var h = '<p class="brain-asked">Asked in Claude</p><p class="brain-q">' + esc(a.q) + '</p><div class="brain-a"><p>' + esc(a.lead) + "</p>";
      if (a.rows) {
        h += "<ul>" + a.rows.map(function (r) {
          return '<li><span class="r-main">' + esc(r.main) + (r.sub ? " <span>" + esc(r.sub) + "</span>" : "") + "</span>" + chipList(r.src) + "</li>";
        }).join("") + "</ul>";
      }
      if (a.draft) h += '<p class="brain-draft">' + esc(a.draft) + "</p>" + chipList(a.src);
      h += '<p class="brain-close"' + (a.draft ? ' style="margin-top:12px"' : "") + ">" + esc(a.close) + "</p></div>";
      bodyEl.innerHTML = h;
      bodyEl.setAttribute("aria-labelledby", "ask-tab-" + i);
      if (focus) tabsEl.querySelector('[aria-selected="true"]').focus();
    };
    tabsEl.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-ask]");
      if (b) showAsk(parseInt(b.getAttribute("data-ask"), 10), false);
    });
    tabsEl.addEventListener("keydown", function (ev) {
      if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
      var cur = parseInt(tabsEl.querySelector('[aria-selected="true"]').getAttribute("data-ask"), 10);
      var n = (cur + (ev.key === "ArrowRight" ? 1 : S.ASK.length - 1)) % S.ASK.length;
      ev.preventDefault(); showAsk(n, true);
    });
    showAsk(0, false);
  }

  var fx = document.getElementById("fx");
  if (fx) {
    var fnsEl = fx.querySelector("[data-fns]");
    var areasEl = fx.querySelector("[data-areas]");
    var fxRead = fx.querySelector("[data-readout]");
    var curFn = 0, curArea = "GTM-20";
    var drawFx = function () {
      fnsEl.innerHTML = S.FUNCTIONS.map(function (f, i) {
        return '<button type="button" role="tab" aria-selected="' + (i === curFn) + '" data-fn="' + i + '"><span>' + esc(f.name) +
          '</span><span class="fx-cells" aria-hidden="true">' + f.areas.map(function (a) {
            return '<i class="c" data-s="' + a.state + '"></i>'; }).join("") + "</span></button>";
      }).join("");
      var f = S.FUNCTIONS[curFn];
      areasEl.innerHTML = "<h4>" + esc(f.name) + "</h4><ul>" + f.areas.map(function (a) {
        return '<li><button type="button" data-area="' + a.id + '" aria-pressed="' + (a.id === curArea) + '"><span>' + esc(a.name) +
          "</span>" + pill(a.state) + "</button></li>";
      }).join("") + "</ul>";
      var a = S.byId[curArea], d = S.DETAIL[curArea];
      fxRead.innerHTML = readoutHtml(a) + (d && d.does ? '<p class="fx-act">' + esc(d.does) + "</p>" : "");
    };
    fx.addEventListener("click", function (ev) {
      var fb = ev.target.closest("[data-fn]"), ab = ev.target.closest("[data-area]");
      if (fb) { curFn = parseInt(fb.getAttribute("data-fn"), 10); curArea = S.FUNCTIONS[curFn].areas[0].id; drawFx(); fnsEl.querySelector('[aria-selected="true"]').focus(); }
      else if (ab) { curArea = ab.getAttribute("data-area"); drawFx(); areasEl.querySelector('[aria-pressed="true"]').focus(); }
    });
    drawFx();
  }

  var hero = document.getElementById("board-panel");
  if (hero) {
    var rowsEl = hero.querySelector("[data-rows]");
    var readout = hero.querySelector("[data-readout]");
    var cells = renderRows(rowsEl, S.FUNCTIONS);
    hero.querySelector("[data-legend]").innerHTML = legendHtml(S.counts());
    var current = null;
    var show = function (cell) {
      if (current) current.setAttribute("aria-pressed", "false");
      current = cell; cell.setAttribute("aria-pressed", "true");
      readout.innerHTML = readoutHtml(S.byId[cell.getAttribute("data-id")]);
    };
    cells.forEach(function (c) {
      c.addEventListener("mouseenter", function () { show(c); });
      c.addEventListener("focus", function () { show(c); });
      c.addEventListener("click", function () { show(c); });
    });
    roving(rowsEl, cells, show);
    var first = rowsEl.querySelector('[data-id="GTM-20"]');
    if (first) show(first);
  }

  var ex = document.getElementById("example-detail");
  if (ex) ex.innerHTML = detailHtml(S.byId["GTM-20"]);

  var menu = document.getElementById("menu");
  if (menu) {
    menu.innerHTML = S.MENU.map(function (m) {
      var refs = m.refs.map(function (id) {
        var a = S.byId[id];
        return esc(a.name) + " (" + label(a.state).toLowerCase() + ")";
      }).join(", ");
      return '<li><span class="m-name">' + esc(m.name) + "</span><span>" + pill(m.tone, m.disposition) +
        '</span><span class="m-note">' + esc(m.note) + (refs ? '<span class="m-refs">' + refs + "</span>" : "") + "</span></li>";
    }).join("");
  }
})();
