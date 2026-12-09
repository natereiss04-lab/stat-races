/* Sketch & Score: "Where did the playoff grow up?" interactive map.
   One dot per player on the 12 College Football Playoff rosters, placed on his listed hometown.
   Mounts into <div id="cfp-map" data-src="…/data.json">. The page's saved text stays if this fails. */
(function () {
  "use strict";
  var root = document.getElementById("cfp-map");
  if (!root || root.getAttribute("data-on")) return;
  root.setAttribute("data-on", "1");
  var me = document.currentScript && document.currentScript.src ? document.currentScript.src.replace(/[^\/]*$/, "") : "";
  var src = root.getAttribute("data-src") || me + "data.json";
  var NS = "http://www.w3.org/2000/svg";
  var POS = { QB: ["quarterback", "quarterbacks"], RB: ["running back", "running backs"], WR: ["wide receiver", "wide receivers"], TE: ["tight end", "tight ends"],
    OL: ["offensive lineman", "offensive linemen"], DL: ["defensive lineman", "defensive linemen"], LB: ["linebacker", "linebackers"], DB: ["defensive back", "defensive backs"],
    K: ["kicker", "kickers"], P: ["punter", "punters"], LS: ["long snapper", "long snappers"] };
  var POSORDER = ["QB", "RB", "WR", "TE", "OL", "DL", "LB", "DB", "K", "P", "LS"];
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function sv(tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); return e; }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function pct(a, b) { return b ? Math.round(100 * a / b) + "%" : "0%"; }
  function median(a) { a = a.slice().sort(function (x, y) { return x - y; }); var m = a.length >> 1; return a.length ? (a.length % 2 ? a[m] : Math.round((a[m - 1] + a[m]) / 2)) : 0; }
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-"); }

  fetch(src).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(build).catch(function () {
    var s = root.querySelector(".hm-status"); if (s) s.textContent = "The interactive map could not load. The saved numbers below are the same data.";
  });

  function build(D) {
    var T = D.teams, S = D.states, W = D.w, H = D.h;
    var P = D.players.map(function (p, i) { return { i: i, t: p[0], name: p[1], pos: p[2], cls: p[3], city: p[4], st: p[5], country: p[6], x: p[7], y: p[8], mi: p[9], us: p[6] === "USA" }; });
    var ALL = P.length, abbrs = Object.keys(S).sort(function (a, b) { return S[a].n < S[b].n ? -1 : 1; });
    var homeTeams = {}; T.forEach(function (t, i) { (homeTeams[t.home] = homeTeams[t.home] || []).push(i); });
    var F = { team: -1, pos: "", st: "", shade: false, q: "" }, note = "";
    var full = { x: -8, y: -8, w: W + 16, h: H + 16 }, vb = { x: full.x, y: full.y, w: full.w, h: full.h }, anim = 0, pinned = null;

    // ---------------------------------------------------------------- frame
    var keep = root.innerHTML; root.innerHTML = "";
    var hm = el("div", "hm"); root.appendChild(hm);
    hm.appendChild(el("p", "hm-lab", "Start with a question"));
    var tryRow = el("div", "hm-try"); hm.appendChild(tryRow);
    var chips = el("div", "hm-teams"); chips.setAttribute("role", "group"); chips.setAttribute("aria-label", "Show one team"); hm.appendChild(chips);
    var bar = el("div", "hm-bar"); hm.appendChild(bar);
    var main = el("div", "hm-main"); hm.appendChild(main);
    var mapw = el("div", "hm-map"); main.appendChild(mapw);
    var side = el("aside", "hm-side"); side.setAttribute("aria-live", "polite"); main.appendChild(side);
    var abroad = el("div", "hm-abroad"); hm.appendChild(abroad);
    var list = el("details", "hm-list"); hm.appendChild(list);
    var lsum = el("summary"); list.appendChild(lsum); var lol = el("ol"); list.appendChild(lol);

    // ---------------------------------------------------------------- controls
    var PRESETS = [
      ["Everyone", {}, ""],
      ["California: no team, 105 players", { st: "CA" }, function () { var c = count(function (p) { return p.st === "CA"; }), b = count(function (p) { return p.st === "CA" && p.t === 11; }), id = count(function (p) { return p.st === "ID" && p.t === 11; }); return "No California school made the field, but " + c + " Californians did. Boise State has " + b + " of them, against " + id + " players from Idaho."; }],
      ["Which state sends the most per person?", { shade: true }, function () { return "Texas has the most players. Per person, Utah is far ahead: two Utah schools made the field, and most of the state's players stayed home."; }],
      ["Where quarterbacks come from", { pos: "QB" }, function () { var g = count(function (p) { return p.pos === "QB" && p.st === "GA"; }), c = count(function (p) { return p.pos === "QB" && p.st === "CA"; }), n = count(function (p) { return p.pos === "QB"; }); return "Georgia (" + g + ") and California (" + c + ") grew " + (g + c) + " of the " + n + " quarterbacks. Texas, with the most players overall, has " + count(function (p) { return p.pos === "QB" && p.st === "TX"; }) + "."; }],
      ["The punters", { pos: "P" }, function () { var n = count(function (p) { return p.pos === "P"; }), a = count(function (p) { return p.pos === "P" && p.country === "Australia"; }); return a + " of the " + n + " punters grew up in Australia. Look below the map: they are not on it."; }],
      ["Boise State's long trips home", { team: 11 }, function () { return "Boise State's typical player grew up farther from campus than any other team's. Its biggest source is California, not Idaho."; }]
    ];
    PRESETS.forEach(function (pr, k) {
      var b = el("button", "hm-pre", pr[0]); b.type = "button";
      b.onclick = function () { F = { team: -1, pos: "", st: "", shade: false, q: "" }; for (var key in pr[1]) F[key] = pr[1][key]; note = pr[2] ? pr[2]() : ""; F.preset = k; qIn.value = ""; apply(true); };
      tryRow.appendChild(b); pr.push(b);
    });
    function count(fn) { var n = 0; for (var i = 0; i < P.length; i++) if (fn(P[i])) n++; return n; }
    var teamBtns = [];
    function chip(label, idx, col) {
      var b = el("button", "hm-chip"); b.type = "button";
      if (col) { var d = el("i"); d.style.background = col; b.appendChild(d); }
      b.appendChild(document.createTextNode(label)); b.setAttribute("aria-pressed", "false");
      b.onclick = function () { F.team = F.team === idx ? -1 : idx; userChange(); };
      chips.appendChild(b); teamBtns.push([idx, b]);
    }
    chip("All 12 teams", -1, ""); T.forEach(function (t, i) { chip(t.n, i, t.col); });
    function select(label, opts) {
      var s = el("select", "hm-sel"); s.setAttribute("aria-label", label);
      opts.forEach(function (o) { var op = el("option", "", o[1]); op.value = o[0]; s.appendChild(op); });
      bar.appendChild(s); return s;
    }
    var posSel = select("Position", [["", "Every position"]].concat(POSORDER.map(function (k) { var w = POS[k][1]; return [k, w.charAt(0).toUpperCase() + w.slice(1)]; })));
    var stSel = select("Home state", [["", "Every state"]].concat(abbrs.map(function (a) { return [a, S[a].n]; })));
    var qIn = el("input", "hm-q"); qIn.type = "search"; qIn.placeholder = "Find a player or a town"; qIn.setAttribute("aria-label", "Find a player or a town"); bar.appendChild(qIn);
    var shadeB = el("button", "hm-chip hm-shade", "Shade by players per million"); shadeB.type = "button"; shadeB.setAttribute("aria-pressed", "false"); bar.appendChild(shadeB);
    var resetB = el("button", "hm-reset", "Reset"); resetB.type = "button"; bar.appendChild(resetB);
    posSel.onchange = function () { F.pos = posSel.value; userChange(); };
    stSel.onchange = function () { F.st = stSel.value; userChange(true); };
    shadeB.onclick = function () { F.shade = !F.shade; userChange(); };
    resetB.onclick = function () { F = { team: -1, pos: "", st: "", shade: false, q: "" }; qIn.value = ""; note = ""; apply(true); };
    var qt = 0; qIn.oninput = function () { clearTimeout(qt); qt = setTimeout(function () { F.q = qIn.value.trim().toLowerCase(); userChange(); }, 140); };
    function userChange(zoom) { note = ""; F.preset = null; apply(zoom); }

    // ---------------------------------------------------------------- map
    var svg = sv("svg", { viewBox: [vb.x, vb.y, vb.w, vb.h].join(" "), role: "img", "aria-label": "Map of the United States with one dot for each College Football Playoff player's hometown" });
    mapw.appendChild(svg);
    var gS = sv("g", { "class": "hm-states" }), gI = sv("g", { "class": "hm-insets" }), gL = sv("g", { "class": "hm-lines" }), gT = sv("g", { "class": "hm-stlab" }), gD = sv("g", { "class": "hm-dots" }), gC = sv("g", { "class": "hm-campus" });
    [gI, gS, gL, gT, gD, gC].forEach(function (g) { svg.appendChild(g); });
    ["AK", "HI"].forEach(function (a) { var b = D.inset[a]; gI.appendChild(sv("rect", { x: b[0], y: b[1], width: b[2], height: b[3], rx: 4 })); });
    var stPath = {}, stLab = {};
    abbrs.forEach(function (a) {
      var p = sv("path", { d: S[a].d, "data-st": a }); gS.appendChild(p); stPath[a] = p;
      var t = sv("title"); t.textContent = S[a].n; p.appendChild(t);
      var b = S[a].b; if (b[2] - b[0] > 24 && b[3] - b[1] > 16) { var tx = sv("text", { x: S[a].c[0], y: S[a].c[1], "text-anchor": "middle", "dominant-baseline": "central" }); tx.textContent = a; gT.appendChild(tx); stLab[a] = tx; }
    });
    var dots = [];
    P.forEach(function (p) {
      if (!p.us) return;
      var c = sv("circle", { cx: p.x, cy: p.y, fill: T[p.t].col, "data-i": p.i }); gD.appendChild(c); p.node = c; dots.push(p);
    });
    var camp = sv("g", {}); gC.appendChild(camp);
    var tip = el("div", "hm-tip"); tip.hidden = true; mapw.appendChild(tip);
    var back = el("button", "hm-back", "Whole map"); back.type = "button"; back.hidden = true; mapw.appendChild(back);
    back.onclick = function () { F.st = ""; userChange(true); };
    var legend = el("div", "hm-legend"); mapw.appendChild(legend);
    var hint = el("p", "hm-hint", "Tap a state to zoom in. Tap a dot for the player."); mapw.appendChild(hint);

    function pxPerUnit() { var w = svg.getBoundingClientRect().width || 600; return w / vb.w; }
    function sizeMarks() {
      var k = pxPerUnit(), small = (svg.getBoundingClientRect().width || 600) < 520;
      var rOn = (small ? 2.7 : 3.5) / k, rOff = (small ? 1.6 : 2.0) / k, zoomed = vb.w < full.w * 0.8;
      if (zoomed) { rOn *= 1.25; }
      for (var i = 0; i < dots.length; i++) dots[i].node.setAttribute("r", (dots[i].on ? rOn : rOff).toFixed(2));
      gD.style.strokeWidth = (0.7 / k).toFixed(2);
      gT.style.fontSize = (Math.max(9, Math.min(12, 10.5)) / k).toFixed(2) + "px";
      camp.setAttribute("data-k", k);
      drawCampus();
    }
    function setVB(t, animate) {
      cancelAnimationFrame(anim);
      if (!animate || reduce) { vb = t; svg.setAttribute("viewBox", [vb.x, vb.y, vb.w, vb.h].join(" ")); sizeMarks(); return; }
      var a = { x: vb.x, y: vb.y, w: vb.w, h: vb.h }, t0 = null, dur = 520;
      (function step(ts) {
        if (t0 == null) t0 = ts; var u = Math.min(1, (ts - t0) / dur); u = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        vb = { x: a.x + (t.x - a.x) * u, y: a.y + (t.y - a.y) * u, w: a.w + (t.w - a.w) * u, h: a.h + (t.h - a.h) * u };
        svg.setAttribute("viewBox", [vb.x, vb.y, vb.w, vb.h].join(" ")); sizeMarks();
        if (u < 1) anim = requestAnimationFrame(step);
      })(performance.now());
    }
    function boxFor(a) {
      var b = S[a].b, w = b[2] - b[0], h = b[3] - b[1], ar = full.w / full.h, pad = 1.45;
      var bw = Math.max(w * pad, h * pad * ar, 150), bh = bw / ar, cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
      return { x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh };
    }

    // ---------------------------------------------------------------- filter + draw
    function match(p) {
      if (F.team >= 0 && p.t !== F.team) return false;
      if (F.pos && p.pos !== F.pos) return false;
      if (F.st && p.st !== F.st) return false;
      if (F.q && (p.name + " " + p.city + " " + (p.st || p.country)).toLowerCase().indexOf(F.q) < 0) return false;
      return true;
    }
    var sel = [];
    function apply(zoom) {
      sel = []; var i, p;
      for (i = 0; i < P.length; i++) { p = P[i]; p.on = match(p); if (p.on) sel.push(p); }
      var frag = document.createDocumentFragment();
      for (i = 0; i < dots.length; i++) { p = dots[i]; p.node.setAttribute("class", p.on ? "on" : "off"); if (p.on) frag.appendChild(p.node); }
      gD.appendChild(frag);
      teamBtns.forEach(function (tb) { var on = tb[0] === F.team; tb[1].classList.toggle("on", on); tb[1].setAttribute("aria-pressed", on ? "true" : "false"); });
      PRESETS.forEach(function (pr, k) { pr[3].classList.toggle("on", F.preset === k); });
      posSel.value = F.pos; stSel.value = F.st; shadeB.classList.toggle("on", F.shade); shadeB.setAttribute("aria-pressed", F.shade ? "true" : "false");
      back.hidden = !F.st; hint.hidden = !!F.st;
      shade(); lines(); panel(); strip(); names(); hash(); hideTip();
      if (zoom !== false) setVB(F.st ? boxFor(F.st) : full, zoom === true || !!F.st || vb.w !== full.w); else sizeMarks();
    }
    // per-million shading uses everyone who matches team + position (not the state filter, so the comparison stays visible)
    function rateRows() {
      var c = {}, rows = [];
      P.forEach(function (p) { if (p.us && (F.team < 0 || p.t === F.team) && (!F.pos || p.pos === F.pos)) c[p.st] = (c[p.st] || 0) + 1; });
      abbrs.forEach(function (a) { rows.push([a, c[a] || 0, (c[a] || 0) / S[a].pop * 1e6]); });
      return rows.sort(function (x, y) { return y[2] - x[2]; });
    }
    var RAMP = ["#f6e3df", "#ecc0b7", "#df998c", "#d06a59", "#c2392b"];
    function shade() {
      var rows = F.shade ? rateRows() : null, max = rows ? rows[0][2] : 0, by = {};
      if (rows) rows.forEach(function (r) { by[r[0]] = r; });
      abbrs.forEach(function (a) {
        var p = stPath[a], cl = "";
        if (rows) { var v = by[a][2]; p.style.fill = v > 0 ? RAMP[Math.min(4, Math.floor(Math.sqrt(v / max) * 5))] : ""; } else p.style.fill = "";
        if (F.st === a) cl = "sel"; else if (F.st) cl = "dim";
        p.setAttribute("class", cl);
      });
      svg.classList.toggle("shaded", F.shade);
      legend.hidden = !F.shade;
      if (F.shade) { legend.innerHTML = ""; legend.appendChild(el("span", "", "Fewer")); RAMP.forEach(function (c) { var s = el("i"); s.style.background = c; legend.appendChild(s); }); legend.appendChild(el("span", "", "More players per million residents")); }
    }
    function lines() {
      while (gL.firstChild) gL.removeChild(gL.firstChild);
      if (F.team < 0 || sel.length > 140) return;
      var t = T[F.team];
      sel.forEach(function (p) { if (p.us && p.st !== "AK" && p.st !== "HI") gL.appendChild(sv("line", { x1: t.xy[0], y1: t.xy[1], x2: p.x, y2: p.y, stroke: t.col })); });
    }
    function drawCampus() {
      while (camp.firstChild) camp.removeChild(camp.firstChild);
      if (F.team < 0) return;
      var t = T[F.team], k = pxPerUnit(), r = 7 / k;
      camp.appendChild(sv("circle", { cx: t.xy[0], cy: t.xy[1], r: r, fill: "#fbfbf8", stroke: "#1f2226", "stroke-width": 2 / k }));
      camp.appendChild(sv("circle", { cx: t.xy[0], cy: t.xy[1], r: r * 0.45, fill: t.col }));
      var tx = sv("text", { x: t.xy[0], y: t.xy[1] - r * 1.7, "text-anchor": "middle", "font-size": 12.5 / k, "stroke-width": 3.5 / k }); tx.textContent = "Campus: " + t.town; camp.appendChild(tx);
    }

    // ---------------------------------------------------------------- side panel
    function noun(n) { return F.pos ? POS[F.pos][n === 1 ? 0 : 1] : (n === 1 ? "player" : "players"); }
    function barRows(rows, max, onclick) {
      var box = el("div", "hm-bars");
      rows.forEach(function (r) {
        var row = el(onclick && r[3] ? "button" : "div", "hm-r"); if (row.tagName === "BUTTON") { row.type = "button"; row.onclick = function () { onclick(r[3]); }; }
        row.appendChild(el("span", "", r[0])); var tr = el("i"); var f = el("b"); f.style.width = Math.max(1.5, 100 * r[1] / max) + "%"; if (r[2]) f.style.background = r[2]; tr.appendChild(f); row.appendChild(tr);
        row.appendChild(el("em", "", r[4] != null ? r[4] : fmt(r[1]))); box.appendChild(row);
      });
      return box;
    }
    function panel() {
      side.innerHTML = "";
      var n = sel.length, us = sel.filter(function (p) { return p.us; }), parts = [];
      parts.push(F.team >= 0 ? T[F.team].full : "All 12 playoff teams"); if (F.pos) parts.push(POS[F.pos][1]); if (F.st) parts.push("from " + S[F.st].n); if (F.q) parts.push("matching “" + F.q + "”");
      side.appendChild(el("p", "hm-eye", parts.join(" · ")));
      var big = el("p", "hm-big"); big.appendChild(el("b", "", fmt(n))); big.appendChild(el("span", "", noun(n) + (n === ALL ? "" : " · " + (100 * n / ALL < 1 ? "under 1%" : pct(n, ALL)) + " of all " + fmt(ALL)))); side.appendChild(big);
      if (note) side.appendChild(el("p", "hm-note", note));
      var facts = el("ul", "hm-facts"), add = function (s) { facts.appendChild(el("li", "", s)); };
      if (F.st && !F.q) {
        var hs = homeTeams[F.st], stn = S[F.st].n;
        if (F.team < 0 && !F.pos) add((n / S[F.st].pop * 1e6).toFixed(1) + " players for every million people who live in " + stn + ".");
        if (F.team < 0) {
          if (hs) { var stayed = us.filter(function (p) { return hs.indexOf(p.t) >= 0; }).length; add(stayed + " of the " + n + " stayed home, at " + hs.map(function (i) { return T[i].n; }).join(" or ") + ". " + (n - stayed) + " left for a playoff team in another state."); }
          else if (n) add("No school in " + stn + " made the playoff, so all " + n + " are playing for someone else's state.");
        }
      }
      if (F.team >= 0 && !F.st && !F.q && us.length) {
        var t = T[F.team], home = us.filter(function (p) { return p.st === t.home; }).length;
        add(home + " of " + n + " (" + pct(home, n) + ") grew up in " + S[t.home].n + ", the team's home state.");
        add("Half grew up within " + fmt(median(us.map(function (p) { return p.mi; }))) + " miles of campus in " + t.town + ".");
        var far = us.slice().sort(function (a, b) { return b.mi - a.mi; })[0]; add("Farthest U.S. hometown: " + far.name + ", " + far.city + ", " + far.st + " (" + fmt(far.mi) + " miles).");
      }
      if (F.team < 0 && !F.st && !F.q && !F.shade && us.length > 3) add("Half of these " + noun(2) + " grew up within " + fmt(median(us.map(function (p) { return p.mi; }))) + " miles of the campus they play for.");
      var out = n - us.length; if (out && !F.st) add(out + " grew up outside the United States (listed under the map).");
      if (facts.firstChild) side.appendChild(facts);
      // bars
      if (!n) { side.appendChild(el("p", "hm-none", "Nobody on the 12 rosters matches. Try a different team, position or state.")); return; }
      if (F.st) {
        var c = {}; us.forEach(function (p) { c[p.t] = (c[p.t] || 0) + 1; });
        var rows = Object.keys(c).map(function (k) { return [T[k].n, c[k], T[k].col, null]; }).sort(function (a, b) { return b[1] - a[1]; });
        if (F.team < 0 && rows.length) { side.appendChild(el("p", "hm-h", "Where " + S[F.st].n + "'s " + noun(2) + " play")); side.appendChild(barRows(rows, rows[0][1])); }
      } else if (F.shade) {
        var rr = rateRows().filter(function (r) { return r[1] > 0; }).slice(0, 8).map(function (r) { return [S[r[0]].n, r[2], "", r[0], r[2].toFixed(1)]; });
        side.appendChild(el("p", "hm-h", "Per million residents")); side.appendChild(barRows(rr, rr[0][1], pickState));
        side.appendChild(el("p", "hm-foot", "Population: U.S. Census Bureau estimates for July 1, 2024."));
      } else {
        var cs = {}; us.forEach(function (p) { cs[p.st] = (cs[p.st] || 0) + 1; });
        var all = Object.keys(cs).map(function (a) { return [S[a].n, cs[a], "", a]; }).sort(function (a, b) { return b[1] - a[1] || (a[0] < b[0] ? -1 : 1); });
        if (all.length) {
          side.appendChild(el("p", "hm-h", "Top home states")); side.appendChild(barRows(all.slice(0, 8), all[0][1], pickState));
          if (all.length > 8) side.appendChild(el("p", "hm-foot", "and " + (all.length - 8) + " more states. Tap a state on the map, or a bar, to open it."));
        }
      }
    }
    function pickState(a) { F.st = a; userChange(true); }

    // ---------------------------------------------------------------- outside the U.S.
    function strip() {
      abroad.innerHTML = ""; abroad.hidden = !!F.st; if (F.st) return;
      var out = P.filter(function (p) { return !p.us; }), on = out.filter(function (p) { return p.on; });
      var h = el("p", "hm-h", "Outside the United States"); abroad.appendChild(h);
      h.appendChild(el("span", "", " · " + on.length + (on.length === out.length ? "" : " of " + out.length) + " " + (on.length === 1 ? "player" : "players") + " in this view"));
      var by = {}; out.forEach(function (p) { (by[p.country] = by[p.country] || []).push(p); });
      var box = el("div", "hm-countries");
      Object.keys(by).sort(function (a, b) { return by[b].length - by[a].length || (a < b ? -1 : 1); }).forEach(function (c) {
        var g = el("div", "hm-country"); g.appendChild(el("span", "", c));
        var d = el("div");
        by[c].forEach(function (p) { var b = el("button", p.on ? "on" : "off"); b.type = "button"; b.style.background = p.on ? T[p.t].col : ""; b.setAttribute("aria-label", p.name + ", " + T[p.t].n + ", " + p.city + ", " + p.country); b.onclick = function (e) { e.stopPropagation(); showTip(p, b); }; d.appendChild(b); });
        g.appendChild(d); box.appendChild(g);
      });
      abroad.appendChild(box);
    }
    // ---------------------------------------------------------------- names
    function names() {
      lsum.textContent = "Read the names in this view (" + fmt(sel.length) + ")";
      lol.innerHTML = ""; if (!list.open) return;
      var rows = sel.slice().sort(function (a, b) { return a.t - b.t || (a.name < b.name ? -1 : 1); }), frag = document.createDocumentFragment();
      rows.forEach(function (p) {
        var li = el("li"); var d = el("i"); d.style.background = T[p.t].col; li.appendChild(d);
        li.appendChild(el("b", "", p.name)); li.appendChild(document.createTextNode(" " + p.pos + ", " + T[p.t].n + " · " + p.city + ", " + (p.st || p.country))); frag.appendChild(li);
      });
      lol.appendChild(frag);
    }
    list.addEventListener("toggle", names);

    // ---------------------------------------------------------------- tooltip + clicks
    function showTip(p, anchor) {
      pinned = p; tip.innerHTML = "";
      var h = el("b", "", p.name); tip.appendChild(h);
      var l1 = el("span"); var d = el("i"); d.style.background = T[p.t].col; l1.appendChild(d); l1.appendChild(document.createTextNode(T[p.t].n + " · " + POS[p.pos][0] + " · " + p.cls.toLowerCase())); tip.appendChild(l1);
      tip.appendChild(el("span", "", p.city + ", " + (p.us ? S[p.st].n : p.country)));
      if (p.us) tip.appendChild(el("span", "hm-mi", fmt(p.mi) + " miles from campus"));
      tip.hidden = false;
      var m = mapw.getBoundingClientRect(), a = anchor.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
      var x = a.left + a.width / 2 - m.left - tw / 2, y = a.top - m.top - th - 10;
      x = Math.max(4, Math.min(m.width - tw - 4, x)); if (y < 4) y = a.bottom - m.top + 10;
      tip.style.left = x + "px"; tip.style.top = y + "px";
    }
    function hideTip() { pinned = null; tip.hidden = true; }
    function nearest(ev, lim) {
      var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; var q = pt.matrixTransform(svg.getScreenCTM().inverse());
      var k = pxPerUnit(), best = null, bd = lim / k; bd *= bd;
      for (var i = 0; i < dots.length; i++) { var p = dots[i]; if (!p.on) continue; var dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = p; } }
      return best;
    }
    svg.addEventListener("click", function (ev) {
      var p = nearest(ev, 13);
      if (p) { showTip(p, p.node); return; }
      if (pinned) { hideTip(); return; }
      var a = ev.target && ev.target.getAttribute && ev.target.getAttribute("data-st");
      if (a) { F.st = F.st === a ? "" : a; userChange(true); }
    });
    svg.addEventListener("mousemove", function (ev) { if (pinned && !tip.hidden && tip.getAttribute("data-pin")) return; var p = nearest(ev, 8); if (p) { showTip(p, p.node); } else if (!tip.hidden) hideTip(); });
    svg.addEventListener("mouseleave", function () { hideTip(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") hideTip(); });
    window.addEventListener("resize", function () { hideTip(); sizeMarks(); });

    // ---------------------------------------------------------------- shareable address
    function hash() {
      var h = [];
      if (F.team >= 0) h.push("team=" + slug(T[F.team].n)); if (F.pos) h.push("pos=" + F.pos.toLowerCase()); if (F.st) h.push("state=" + F.st.toLowerCase()); if (F.shade) h.push("view=per-million");
      try { history.replaceState(null, "", h.length ? "#" + h.join("&") : location.pathname + location.search); } catch (e) {}
    }
    (function readHash() {
      var z = false;
      location.hash.replace(/^#/, "").split("&").forEach(function (kv) {
        var a = kv.split("="), k = a[0], v = (a[1] || "").toLowerCase();
        if (k === "team") T.forEach(function (t, i) { if (slug(t.n) === v) F.team = i; });
        if (k === "pos" && POS[v.toUpperCase()]) F.pos = v.toUpperCase();
        if (k === "state" && S[v.toUpperCase()]) { F.st = v.toUpperCase(); z = true; }
        if (k === "view" && v === "per-million") F.shade = true;
      });
      apply(false); setVB(z ? boxFor(F.st) : full, false);
    })();
    void keep;
  }
})();
