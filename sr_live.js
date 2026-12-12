/* Stat Races live board. Sketch & Score. Reads data/latest.json (rebuilt every morning) and draws the
   episode's race chart: the stat per game on the y axis, time left to right, each player's face as the dot. */
(function () {
  "use strict";
  var root = document.getElementById("sr-live");
  if (!root || root.dataset.on) return;
  root.dataset.on = "1";
  var DATA = [root.dataset.src, "https://raw.githubusercontent.com/natereiss04-lab/stat-races/main/data/latest.json",
    "https://cdn.jsdelivr.net/gh/natereiss04-lab/stat-races@main/data/latest.json"].filter(Boolean);
  var FACES = root.dataset.faces !== "off";
  var TC = {ATL:"#C8102E",BKN:"#000000",BOS:"#007A33",CHA:"#00788C",CHI:"#CE1141",CLE:"#860038",DAL:"#00538C",DEN:"#0E2240",DET:"#1D42BA",GSW:"#1D428A",HOU:"#CE1141",IND:"#002D62",LAC:"#C8102E",LAL:"#552583",MEM:"#5D76A9",MIA:"#98002E",MIL:"#00471B",MIN:"#0C2340",NOP:"#0C2340",NYK:"#006BB6",OKC:"#007AC1",ORL:"#0077C0",PHI:"#006BB6",PHX:"#1D1160",POR:"#E03A3E",SAC:"#5A2D81",SAS:"#000000",TOR:"#CE1141",UTA:"#002B5C",WAS:"#002B5C"};
  var SHOW = (root.dataset.stats || "pts,reb,ast").split(",");
  var STATS = [["pts", "Points"], ["reb", "Rebounds"], ["ast", "Assists"], ["stl", "Steals"]].filter(function (s) { return SHOW.indexOf(s[0]) >= 0; });
  var INK = "#1f2226", RED = "#c2392b", SOFT = "#5b6168", PAPER = "#f3f4ef", CARD = "#fbfbf8", GRID = "#dde1da";
  var DISP = '"Big Shoulders Display","Barlow Condensed","Arial Narrow",sans-serif', MONO = '"Space Mono","IBM Plex Mono",ui-monospace,monospace';
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var D, S = { stat: "pts", range: "season", top: 25, team: "", pos: "", q: "", pick: null, t: 1, playing: false }, M = null, imgs = {}, raf = 0, hit = [];
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var day = function (s) { var p = s.split("-"); return Date.UTC(+p[0], p[1] - 1, +p[2]) / 864e5; };
  var nice = function (s, long) { var d = new Date(day(s) * 864e5); return (long ? DOW[d.getUTCDay()] + ", " : "") + MON[d.getUTCMonth()] + " " + d.getUTCDate(); };
  var fmt = function (v) { return v.toFixed(1); };
  var posGroup = function (p) { return p.indexOf("G") >= 0 ? "G" : p.indexOf("F") >= 0 ? "F" : p ? "C" : ""; };

  function load(i) {
    if (i >= DATA.length) { status("The live data didn't load. The table below shows the last saved standings."); return; }
    fetch(DATA[i] + (DATA[i].indexOf("?") < 0 ? "?d=" + new Date().toISOString().slice(0, 13) : ""), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { D = d; build(); })
      .catch(function () { load(i + 1); });
  }
  function status(t) { var s = root.querySelector(".srl-status"); if (s) s.textContent = t; }

  /* ---------- model: which players are on the board at each knot ---------- */
  function model() {
    var st = D.stats[S.stat], n = D.nights.length, K = S.range === "season" ? D.knots.slice() : [];
    if (S.range !== "season") for (var i = Math.max(0, n - 14); i < n; i++) K.push(i);
    var x0 = day(D.nights[K[0]]), kx = K.map(function (k) { return day(D.nights[k]) - x0; });
    var ids = Object.keys(st.series), on = {}, val = {}, floor = [], order = [];
    ids.forEach(function (id) { on[id] = []; val[id] = []; });
    K.forEach(function (k, j) {
      var q = ids.filter(function (id) { return st.series[id].q.charAt(k) === "1"; })
        .sort(function (a, b) { return st.series[b].v[k] - st.series[a].v[k]; });
      var top = q.slice(0, S.top);
      order[j] = top;
      floor[j] = S.top === D.top || q.length <= S.top ? (S.top === D.top ? st.floor[k] : st.series[q[q.length - 1]].v[k] * 0.97)
        : (st.series[q[S.top - 1]].v[k] + st.series[q[S.top]].v[k]) / 2;
      ids.forEach(function (id) {
        var isOn = top.indexOf(id) >= 0, v = st.series[id].v[k], qual = st.series[id].q.charAt(k) === "1";
        on[id][j] = isOn;
        val[id][j] = isOn ? v : (qual && v != null && v < floor[j] ? v : null);   // null = "just under the floor"
      });
    });
    var gap = function (j) { return Math.max(0.02, Math.abs(floor[j]) * 0.03); };
    ids.forEach(function (id) { for (var j = 0; j < K.length; j++) if (val[id][j] == null) val[id][j] = floor[j] - gap(j); });
    M = { st: st, K: K, kx: kx, span: kx[kx.length - 1] || 1, ids: ids, on: on, val: val, floor: floor, order: order };
  }
  function at(t) {   // t in 0..1 along the ride
    var x = t * M.span, j = 0;
    while (j < M.kx.length - 2 && M.kx[j + 1] <= x) j++;
    var a = M.kx[j], b = M.kx[j + 1] == null ? a + 1 : M.kx[j + 1], f = M.kx.length < 2 ? 1 : Math.min(1, Math.max(0, (x - a) / (b - a))), j2 = Math.min(j + 1, M.kx.length - 1);
    var last = f >= 0.999 ? j2 : j;
    return { x: x, j: j, j2: j2, f: f, last: last, floor: M.floor[j] + (M.floor[j2] - M.floor[j]) * f };
  }
  function smooth(pts, ctx) {  // Catmull-Rom through pts [[x,y]...]
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2, c = 0.18;
      ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) * c, p1[1] + (p2[1] - p0[1]) * c, p2[0] - (p3[0] - p1[0]) * c, p2[1] - (p3[1] - p1[1]) * c, p2[0], p2[1]);
    }
  }
  function match(id) {
    var p = D.players[id];
    if (S.team && p[2] !== S.team) return false;
    if (S.pos && posGroup(p[3]) !== S.pos) return false;
    if (S.q && p[0].toLowerCase().indexOf(S.q) < 0) return false;
    return true;
  }
  var filtered = function () { return !!(S.team || S.pos || S.q); };
  function face(id) {
    if (!FACES) return null;
    if (!imgs[id]) { var im = new Image(); im.decoding = "async"; im.onload = function () { im.ok = 1; if (!S.playing) draw(); }; im.src = "https://a.espncdn.com/combiner/i?img=/i/headshots/nba/players/full/" + id + ".png&w=160&h=116"; imgs[id] = im; }
    return imgs[id].ok ? imgs[id] : null;
  }

  /* ---------- draw ---------- */
  var cv, ctx, W, H, dpr;
  function size() {
    var w = cv.parentNode.clientWidth; W = w; H = Math.round(w < 560 ? w * 1.18 : Math.min(640, w * 0.62));
    dpr = Math.min(2.5, window.devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr; cv.style.height = H + "px";
  }
  function draw() {
    if (!M) return;
    var c = ctx, small = W < 560, u = small ? W / 390 : Math.max(1, Math.min(1.25, W / 900));
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    c.fillStyle = CARD; c.fillRect(0, 0, W, H);
    c.strokeStyle = GRID; c.lineWidth = 1; c.globalAlpha = 0.55; c.beginPath();
    for (var gx = 0; gx < W; gx += 20) { c.moveTo(gx + .5, 0); c.lineTo(gx + .5, H); }
    for (var gy = 0; gy < H; gy += 20) { c.moveTo(0, gy + .5); c.lineTo(W, gy + .5); }
    c.stroke(); c.globalAlpha = 1;
    var L = 44 * u, T = 16 * u, B = H - 40 * u, R = W - 8, plotW = (R - L) * (small ? 0.5 : 0.58), P = at(S.t), now = L + 12 * u + (plotW - 12 * u) * (M.span ? P.x / M.span : 1);
    var X = function (k) { return L + 12 * u + (plotW - 12 * u) * (M.kx[k] / M.span); };
    // scale: floor on the axis; top = best value over this knot and the two before, eased
    var hi = 0; for (var j = Math.max(0, P.j - 1); j <= P.j2; j++) M.order[j].forEach(function (id) { hi = Math.max(hi, M.val[id][j]); });
    var top = hi + (hi - P.floor) * 0.1, lift = 13 * u, Y = function (v) { return B - lift - (v - P.floor) / (top - P.floor) * (B - lift - T - 26 * u); };
    // y ticks
    var rng = top - P.floor, step = [0.1, 0.2, 0.25, 0.5, 1, 2, 5, 10].filter(function (s) { return rng / s <= 7; })[0] || 10;
    c.font = "800 " + 15 * u + "px " + DISP; c.textAlign = "right"; c.textBaseline = "middle";
    for (var v = Math.ceil((P.floor + rng * 0.06) / step) * step; v < top; v += step) {
      var y = Y(v); c.strokeStyle = "rgba(31,34,38,.10)"; c.beginPath(); c.moveTo(L, y); c.lineTo(R, y); c.stroke();
      c.fillStyle = SOFT; c.fillText(step < 1 ? v.toFixed(step < 0.25 ? 1 : 2).replace(/0$/, "") : String(Math.round(v)), L - 6, y);
    }
    // floor line + labels
    c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.moveTo(L, T); c.lineTo(L, B); c.lineTo(R, B); c.stroke();
    c.fillStyle = INK; c.font = "800 " + 12 * u + "px " + DISP; c.fillText(S.top + "TH", L - 6, B);
    c.textAlign = "center"; c.textBaseline = "top"; c.font = "700 " + 10.5 * u + "px " + MONO;
    var lastLab = -99, endX = X(M.K.length - 1);
    M.K.forEach(function (k, j) {
      var x = X(j); c.strokeStyle = INK; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, B); c.lineTo(x, B + 5); c.stroke();
      var lab = S.range === "season" ? (j === M.K.length - 1 && D.knots.length && day(D.nights[k]) % 7 !== 3 ? nice(D.nights[k]).toUpperCase() : (j ? "" : "WK ") + (j + 1)) : nice(D.nights[k]).toUpperCase();
      if (j === M.K.length - 1 || (x - lastLab > (S.range === "season" ? 18 : 46) * u && endX - x > (S.range === "season" ? 30 : 46) * u)) { c.fillStyle = j <= P.last ? INK : "#9aa19f"; c.fillText(lab, x, B + 9); lastLab = x; }
    });
    // playhead
    c.setLineDash([2, 4]); c.strokeStyle = INK; c.lineWidth = 1; c.beginPath(); c.moveTo(now, T); c.lineTo(now, B); c.stroke(); c.setLineDash([]);
    // who is on the board now, best first
    var vals = {}, live = [];
    M.ids.forEach(function (id) {
      var a = M.on[id][P.j], b = M.on[id][P.j2]; if (!a && !b) return;
      vals[id] = M.val[id][P.j] + (M.val[id][P.j2] - M.val[id][P.j]) * P.f; live.push(id);
    });
    live.sort(function (a, b) { return vals[b] - vals[a]; });
    var leader = M.order[M.order.length - 1][0], filt = filtered();
    c.save(); c.beginPath(); c.rect(L, 0, R - L + 8, B); c.clip();
    // lines, worst first so the leaders sit on top
    for (var i = live.length - 1; i >= 0; i--) {
      var id = live[i], pts = [], first = -1;
      for (var k2 = 0; k2 <= P.j; k2++) { if (first < 0 && (M.on[id][k2] || M.on[id][k2 + 1])) first = k2; if (first >= 0) pts.push([X(k2), Y(M.val[id][k2])]); }
      pts.push([now, Y(vals[id])]);
      if (pts.length < 2) continue;
      var dim = (filt && !match(id)) || (S.pick && S.pick !== id);
      c.beginPath(); smooth(pts, c);
      c.strokeStyle = id === leader ? RED : (TC[D.players[id][2]] || INK);
      c.lineWidth = (id === S.pick ? 4.5 : id === leader ? 4 : i < 3 ? 3 : i < 10 ? 2 : 1.1) * u;
      c.globalAlpha = dim ? 0.07 : id === S.pick || i < 3 ? 1 : i < 10 ? 0.75 : 0.4; c.lineJoin = "round"; c.stroke(); c.globalAlpha = 1;
    }
    // heads: true height, step sideways to make room
    var placed = []; hit = [];
    live.forEach(function (id, i) {
      var r = (i === 0 ? 21 : i < 3 ? 17 : i < 10 ? 14 : 11.5) * u, y = Y(vals[id]), x = now + r + 3, tries = 0, clash = true;
      while (clash && tries++ < 60) {
        clash = false;
        for (var p = 0; p < placed.length; p++) { var o = placed[p], dx = x - o.x, dy = y - o.y, need = (r + o.r) * (i < 10 ? 1.02 : 0.82); if (dx * dx + dy * dy < need * need) { x = o.x + Math.sqrt(Math.max(0, need * need - dy * dy)) + 0.5; clash = true; } }
      }
      if (x + r > R) x = R - r;
      placed.push({ id: id, x: x, y: y, r: r, i: i });
    });
    for (var h = placed.length - 1; h >= 0; h--) {
      var o = placed[h], p = D.players[o.id], dimH = (filt && !match(o.id)) || (S.pick && S.pick !== o.id), col = o.id === leader ? RED : (TC[p[2]] || INK);
      c.globalAlpha = dimH ? 0.16 : 1;
      c.strokeStyle = col; c.lineWidth = 1.2; c.beginPath(); c.moveTo(now, o.y); c.lineTo(o.x, o.y); c.stroke();
      c.beginPath(); c.arc(o.x, o.y, o.r, 0, 6.2832); c.fillStyle = CARD; c.fill();
      var im = face(o.id);
      if (im) { c.save(); c.beginPath(); c.arc(o.x, o.y, o.r - 1, 0, 6.2832); c.clip(); var w = o.r * 2.75, hh = w * im.height / im.width; c.drawImage(im, o.x - w / 2, o.y - o.r * 0.92, w, hh); c.restore(); }
      else { c.fillStyle = INK; c.font = "800 " + o.r * 0.8 + "px " + DISP; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(p[0].split(" ").map(function (s) { return s.charAt(0); }).join("").slice(0, 2), o.x, o.y + 1); }
      c.beginPath(); c.arc(o.x, o.y, o.r, 0, 6.2832); c.strokeStyle = col; c.lineWidth = (o.i === 0 ? 3.2 : o.i < 3 ? 2.4 : 1.8) * u; c.stroke();
      if (o.i === 0) { c.beginPath(); c.arc(o.x - o.r * 0.72, o.y - o.r * 0.72, 7.5 * u, 0, 6.2832); c.fillStyle = RED; c.fill(); c.fillStyle = "#fff"; c.font = "800 " + 10 * u + "px " + DISP; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("1", o.x - o.r * 0.72, o.y - o.r * 0.68); }
      c.globalAlpha = 1; hit.push(o);
    }
    c.restore();
    // labels: top 5 (or the picked / filtered players), real value at the last knot passed
    var labs = placed.filter(function (o) { return S.pick ? o.id === S.pick : filt ? match(o.id) : o.i < 5; }).slice(0, 7), lastY = -99;
    c.textAlign = "left"; c.textBaseline = "middle";
    labs.forEach(function (o) {
      var p = D.players[o.id], kv = M.on[o.id][P.last] ? M.st.series[o.id].v[M.K[P.last]] : null, txt = p[1] + (kv != null ? " " + fmt(kv) : ""), fs = (o.i === 0 ? 17 : 14.5) * u;
      c.font = "800 " + fs + "px " + DISP; var tw = c.measureText(txt).width, x = o.x + o.r + 5, y = Math.max(o.y, lastY + fs * 1.05);
      placed.forEach(function (q) { if (q !== o && Math.abs(q.y - y) < q.r + fs * 0.45 && q.x + q.r > x - 2 && q.x - q.r < x + tw) x = Math.max(x, q.x + q.r + 4); });
      if (x + tw > W - 2) { x = o.x - o.r - 5 - tw; if (x < now + 2) x = W - 2 - tw; }
      if (y > B - fs * 0.6) return;
      c.lineWidth = 4; c.strokeStyle = CARD; c.lineJoin = "round"; c.strokeText(txt, x, y); c.fillStyle = o.id === leader ? RED : INK; c.fillText(txt, x, y); lastY = y;
    });
    // date badge
    var k = M.K[P.last], wk = S.range === "season" ? "WEEK " + (P.last + 1) : nice(D.nights[k], 1).toUpperCase();
    c.font = "800 " + 19 * u + "px " + DISP; c.textAlign = "left"; c.textBaseline = "top"; var bw = c.measureText(wk).width;
    c.fillStyle = "rgba(251,251,248,.92)"; c.fillRect(L + 8, T, bw + 14 + (S.range === "season" ? 62 * u : 0), 27 * u); c.strokeStyle = "rgba(31,34,38,.5)"; c.lineWidth = 1; c.strokeRect(L + 8.5, T + .5, bw + 14 + (S.range === "season" ? 62 * u : 0), 27 * u);
    c.fillStyle = INK; c.fillText(wk, L + 15, T + 4 * u);
    if (S.range === "season") { c.font = "700 " + 10.5 * u + "px " + MONO; c.fillStyle = SOFT; c.fillText(nice(D.nights[k]).toUpperCase(), L + 22 + bw, T + 9 * u); }
  }

  /* ---------- ride ---------- */
  function play() {
    cancelAnimationFrame(raf);
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { S.t = 1; sync(); draw(); return; }
    var dur = Math.max(4500, Math.min(11000, M.span * 260)), t0 = performance.now(); S.playing = true; S.t = 0;
    (function tick(n) { S.t = Math.min(1, (n - t0) / dur); sync(); draw(); if (S.t < 1 && S.playing) raf = requestAnimationFrame(tick); else { S.playing = false; sync(); } })(t0);
  }
  var scrub, playBtn;
  function sync() { if (scrub) scrub.value = Math.round(S.t * 1000); if (playBtn) playBtn.textContent = S.playing ? "Pause" : S.t >= 1 ? "Replay" : "Play"; }

  /* ---------- page ---------- */
  function chips(name, opts, key) {
    var w = el("div", "srl-chips"); w.setAttribute("role", "group"); w.setAttribute("aria-label", name);
    opts.forEach(function (o) {
      var b = el("button", "srl-chip" + (S[key] === o[0] ? " on" : ""), esc(o[1])); b.type = "button"; b.setAttribute("aria-pressed", S[key] === o[0]);
      b.onclick = function () { S[key] = o[0]; S.pick = null; refresh(true); };
      w.appendChild(b);
    });
    return w;
  }
  function build() {
    root.innerHTML = "";
    root.appendChild(el("div", "srl-bar srl-stats")); root.appendChild(el("div", "srl-lead"));
    root.appendChild(el("div", "srl-bar srl-opts"));
    var wrap = el("div", "srl-board"); cv = el("canvas"); cv.setAttribute("role", "img"); wrap.appendChild(cv); root.appendChild(wrap); ctx = cv.getContext("2d");
    var ctl = el("div", "srl-ctl"); playBtn = el("button", "srl-play", "Replay"); playBtn.type = "button";
    playBtn.onclick = function () { if (S.playing) { S.playing = false; sync(); } else play(); };
    scrub = el("input"); scrub.type = "range"; scrub.min = 0; scrub.max = 1000; scrub.value = 1000; scrub.setAttribute("aria-label", "Move through the season");
    scrub.oninput = function () { S.playing = false; S.t = scrub.value / 1000; sync(); draw(); };
    ctl.appendChild(playBtn); ctl.appendChild(scrub); root.appendChild(ctl);
    root.appendChild(el("div", "srl-pick")); root.appendChild(el("div", "srl-tablewrap")); root.appendChild(el("p", "srl-foot"));
    cv.addEventListener("click", function (e) {
      var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, best = null;
      hit.forEach(function (o) { var d = Math.hypot(o.x - x, o.y - y); if (d < o.r + 6 && (!best || d < best.d)) best = { id: o.id, d: d }; });
      S.pick = best && best.id !== S.pick ? best.id : null; refresh(false);
    });
    var ro; window.addEventListener("resize", function () { clearTimeout(ro); ro = setTimeout(function () { size(); draw(); }, 120); });
    var seen = false; refresh(true, true);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting && !seen) { seen = true; ob.disconnect(); play(); } }, { threshold: 0.35 }).observe(cv);
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { draw(); });
  }
  function refresh(remodel, quiet) {
    if (remodel) model();
    var st = M.st, bar = root.querySelector(".srl-stats"), opts = root.querySelector(".srl-opts"), teams = {};
    bar.innerHTML = ""; bar.appendChild(chips("Stat", STATS, "stat"));
    opts.innerHTML = "";
    opts.appendChild(chips("Time", [["season", "Whole season"], ["recent", "Last 2 weeks"]], "range"));
    opts.appendChild(chips("How many", [[10, "Top 10"], [25, "Top 25"]], "top"));
    st.table.forEach(function (r) { teams[D.players[r[1]][2]] = 1; });
    var sel = el("select", "srl-sel"); sel.setAttribute("aria-label", "Team"); sel.innerHTML = '<option value="">All teams</option>' + Object.keys(teams).sort().map(function (t) { return "<option" + (S.team === t ? " selected" : "") + ">" + t + "</option>"; }).join("");
    sel.onchange = function () { S.team = sel.value; S.pick = null; refresh(false); };
    var ps = el("select", "srl-sel"); ps.setAttribute("aria-label", "Position"); ps.innerHTML = [["", "All positions"], ["G", "Guards"], ["F", "Forwards"], ["C", "Centers"]].map(function (o) { return '<option value="' + o[0] + '"' + (S.pos === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("");
    ps.onchange = function () { S.pos = ps.value; S.pick = null; refresh(false); };
    var q = el("input", "srl-q"); q.type = "search"; q.placeholder = "Find a player"; q.value = S.q; q.setAttribute("aria-label", "Find a player");
    q.oninput = function () { S.q = q.value.trim().toLowerCase(); S.pick = null; table(); lead(); draw(); };
    opts.appendChild(sel); opts.appendChild(ps); opts.appendChild(q);
    if (filtered()) { var clr = el("button", "srl-chip", "Clear filters"); clr.type = "button"; clr.onclick = function () { S.team = S.pos = S.q = ""; S.pick = null; refresh(false); }; opts.appendChild(clr); }
    lead(); table();
    root.querySelector(".srl-foot").innerHTML = "Games through <b>" + nice(D.through, 1) + "</b> (" + D.games + " games). Rebuilt every morning from ESPN box scores. A player must appear in 70% of his team's games to rank, the NBA's own rule for its leaders." + (D.excluded || []).filter(function (x) { return x.date > D.through; }).map(function (x) { return " The " + x.label + " on " + nice(x.date, 1) + " (" + x.score + ") doesn't count toward season stats, so it leaves the races unchanged."; }).join("");
    cv.setAttribute("aria-label", st.label + " per game race, top " + S.top + ". The table below has every number.");
    if (!cv.width || remodel) size();
    if (remodel && !quiet) play(); else { if (remodel) S.t = 1; sync(); draw(); }
  }
  function lead() {
    var st = M.st, ld = st.leader, p = D.players[ld.id], t = st.table, box = root.querySelector(".srl-lead"), pk = root.querySelector(".srl-pick");
    box.innerHTML = "<b>" + esc(p[0]) + "</b> leads the NBA in " + st.label + " at <b>" + fmt(t[0][2]) + "</b> a game, <b>" + (ld.lead < 1 ? ld.lead.toFixed(2) : fmt(ld.lead)) + "</b> ahead of " + esc(D.players[t[1][1]][0]) + ". He has been No. 1 for <b>" + ld.days + (ld.days === 1 ? " day" : " days") + "</b> (since " + nice(ld.since) + ").";
    if (S.pick) { var row = t.filter(function (r) { return r[1] === S.pick; })[0], pp = D.players[S.pick]; pk.innerHTML = "<b>" + esc(pp[0]) + "</b> · " + pp[2] + (pp[3] ? " · " + pp[3] : "") + (row ? " · No. " + row[0] + " at " + row[2].toFixed(2) + " in " + row[3] + " games" : " · outside the top 50 today") + ' <button type="button" class="srl-x">Clear</button>'; pk.querySelector(".srl-x").onclick = function () { S.pick = null; refresh(false); }; pk.style.display = ""; }
    else pk.style.display = "none";
  }
  function table() {
    var st = M.st, rows = st.table.filter(function (r) { return match(r[1]); }), n = filtered() ? 50 : S.top;
    var h = '<table class="srl-table"><caption>' + st.label.charAt(0).toUpperCase() + st.label.slice(1) + " per game" + (filtered() ? ", filtered" : ", top " + S.top) + '</caption><thead><tr><th>#</th><th>Player</th><th>Team</th><th class="n">Avg</th><th class="n">GP</th><th class="n">Total</th><th class="n">Week</th></tr></thead><tbody>';
    rows.slice(0, n).forEach(function (r) {
      var p = D.players[r[1]], ch = r[5] == null ? '<span class="new">NEW</span>' : r[5] === r[0] ? "–" : r[5] > r[0] ? '<span class="up">▲' + (r[5] - r[0]) + "</span>" : '<span class="dn">▼' + (r[0] - r[5]) + "</span>";
      h += '<tr data-id="' + r[1] + '"' + (S.pick === r[1] ? ' class="on"' : "") + "><td>" + r[0] + "</td><td><button type=\"button\">" + esc(p[0]) + "</button></td><td>" + p[2] + '</td><td class="n"><b>' + r[2].toFixed(1) + '</b></td><td class="n">' + r[3] + '</td><td class="n">' + r[4] + '</td><td class="n">' + ch + "</td></tr>";
    });
    if (!rows.length) h += '<tr><td colspan="7">No one in the top 50 matches. Clear a filter.</td></tr>';
    var w = root.querySelector(".srl-tablewrap"); w.innerHTML = h + "</tbody></table><p class=\"srl-note\">Week = places moved since " + nice(st.weekAgo) + ". Tap a name or a face to follow one player.</p>";
    Array.prototype.forEach.call(w.querySelectorAll("tr[data-id] button"), function (b) { b.onclick = function () { var id = b.closest("tr").dataset.id; S.pick = S.pick === id ? null : id; refresh(false); cv.scrollIntoView({ behavior: "smooth", block: "center" }); }; });
  }
  load(0);
})();
