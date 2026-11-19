/* ==========================================================================
   kg-geo.js — Konstruktionsmodell der Lernplattform Kongruenzsätze
   Eine Konstruktion (Kon) ist eine Liste von Schritten (Strecke, Winkel, Kreisbogen …).
   Aus derselben Liste entstehen: die 3D-Animation mit Werkzeugen (kg-3d.js),
   die fertige Zeichnung als SVG (Lernkarten, Hilfen) und die Texte in Deutsch und Ukrainisch.
   Einheit auf dem Papier: Zentimeter, y zeigt nach oben.
   ========================================================================== */
(function (G) {
  "use strict";
  const KG = G.KG = G.KG || {};
  KG.lang = KG.lang || "de";
  KG.T = function (x) { return Array.isArray(x) ? x[KG.lang === "uk" ? 1 : 0] : (x == null ? "" : x); };
  KG.z = function (x, n) { if (n == null) { const r = Math.round(x * 100) / 100; if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r)); n = Math.abs(r * 10 - Math.round(r * 10)) < 1e-9 ? 1 : 2; } return x.toFixed(n).replace(".", ","); };
  /* Beschriftungen: Einheiten für Ukrainisch umschreiben */
  KG.L = function (x) { let s = KG.T(x); if (KG.lang === "uk" && typeof s === "string") s = s.replace(/(\d|\?|≈) ?(km|cm|mm|min|m)(?![a-zäöü])/g, function (m0, a, u) { return a + " " + { km: "км", cm: "см", mm: "мм", m: "м", min: "хв" }[u]; }); return s; };
  const z = KG.z, rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b, k) => [a[0] + b[0] * (k == null ? 1 : k), a[1] + b[1] * (k == null ? 1 : k)];
  const len = (a) => Math.hypot(a[0], a[1]), dist = (a, b) => len(sub(a, b));
  const unit = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };
  const pol = (a) => [Math.cos(a), Math.sin(a)];
  KG.geo = { rad, deg, sub, add, len, dist, unit, pol };
  /* Rand des Geodreiecks (Abstand vom Nullpunkt in Richtung des Winkels t) */
  KG.geoRand = function (t) { return 8 / (Math.abs(Math.sin(t)) + Math.abs(Math.cos(t))); };

  function Kon(o) { this.o = o || {}; this.P = {}; this.steps = []; this.R = {}; this.C = {}; this.fertig = false; this.S = null; }
  const pr = Kon.prototype;
  pr._push = function (s, o) { o = o || {}; s.o = o; s.kon = this; this.steps.push(s); this.fertig = false; if (this.S) this.S._addK(this, s); return this; };
  pr.pt = function (n, xy) { this.P[n] = xy; return this; };
  /* Strecke von P aus, Länge in cm, Richtung in Grad */
  pr.seg = function (P, Q, l, dir, o) {
    let neu = false; if (!this.P[P]) { this.P[P] = [0, 0]; neu = true; }
    const a = this.P[P], b = add(a, pol(rad(dir || 0)), l); this.P[Q] = b;
    return this._push({ op: "seg", P, Q, a, b, len: l, neu }, o);
  };
  /* Winkel bei V antragen: von der Richtung V→P aus um g Grad, seite = +1 (gegen den Uhrzeigersinn) oder −1 */
  pr.ang = function (V, P, g, seite, o) {
    o = o || {}; const v = this.P[V], base = Math.atan2(this.P[P][1] - v[1], this.P[P][0] - v[0]);
    const dir = base + (seite || 1) * rad(g);
    const ray = { v: V, o: v, dir, use: 0, len: o.len || 0, name: o.name || V };
    this.R[ray.name] = ray;
    this._push({ op: "angA", V, P, g, seite: seite || 1, base, dir, ray }, o);
    return this._push({ op: "angB", V, P, g, seite: seite || 1, base, dir, ray }, o.o2 || {});
  };
  pr.mark = function (V, l, Q, o) {
    o = o || {}; const ray = this.R[o.ray || V], at = add(ray.o, pol(ray.dir), l); this.P[Q] = at; ray.use = Math.max(ray.use, l);
    return this._push({ op: "mark", V: ray.v, Q, len: l, at, ray }, o);
  };
  pr.arc = function (M, r, o) {
    o = o || {}; const c = { m: M, c: this.P[M], r, a0: o.a0 != null ? rad(o.a0) : null, a1: o.a1 != null ? rad(o.a1) : null, hits: [], name: o.name || M };
    this.C[c.name] = c; return this._push({ op: "arc", M, r, circ: c }, o);
  };
  pr._loc = function (s) {
    const k = s.slice(0, 1), n = s.slice(2);
    if (k === "r") { const r = this.R[n]; return { k: "l", p: r.o, d: pol(r.dir), ray: r }; }
    if (k === "s") { const q = n.split(","), a = this.P[q[0]], b = this.P[q[1]]; return { k: "l", p: a, d: unit(sub(b, a)), sg: q }; }
    const c = this.C[n]; return { k: "c", c: c.c, r: c.r, circ: c };
  };
  pr.schnitte = function (la, lb) {
    let A = this._loc(la), B = this._loc(lb); if (A.k === "c" && B.k === "l") { const t = A; A = B; B = t; }
    if (A.k === "l" && B.k === "l") {
      const det = A.d[0] * B.d[1] - A.d[1] * B.d[0], w = sub(B.p, A.p), t = (w[0] * B.d[1] - w[1] * B.d[0]) / det; return [add(A.p, A.d, t)];
    }
    if (A.k === "l") {
      const w = sub(A.p, B.c), b = w[0] * A.d[0] + w[1] * A.d[1], c = w[0] * w[0] + w[1] * w[1] - B.r * B.r, D = b * b - c;
      if (D < 0) return []; const s = Math.sqrt(D); return [-b + s, -b - s].filter((t) => t > 1e-6 || !A.ray).map((t) => add(A.p, A.d, t));
    }
    const d = dist(A.c, B.c), a = (A.r * A.r - B.r * B.r + d * d) / (2 * d), h2 = A.r * A.r - a * a; if (h2 < 0) return [];
    const u = unit(sub(B.c, A.c)), m = add(A.c, u, a), h = Math.sqrt(h2), n = [-u[1], u[0]];
    return [add(m, n, h), add(m, n, -h)];
  };
  /* Schnittpunkt benennen. la, lb: "r:A" (Strahl bei A), "k:B" (Kreis um B), "s:A,B" (Gerade AB). pick wählt bei zwei Schnittpunkten. */
  pr.cut = function (Q, la, lb, pick, o) {
    const pts = this.schnitte(la, lb), at = pts[pick || 0] || pts[0]; this.P[Q] = at;
    const loci = [this._loc(la), this._loc(lb)];
    loci.forEach((L) => {
      if (L.ray) L.ray.use = Math.max(L.ray.use, dist(L.ray.o, at));
      if (L.circ) L.circ.hits.push(Math.atan2(at[1] - L.c[1], at[0] - L.c[0]));
    });
    return this._push({ op: "cut", Q, at, loci, alle: pts }, o);
  };
  pr.join = function (P, Q, o) { return this._push({ op: "join", P, Q, a: this.P[P], b: this.P[Q] }, o); };
  pr.meas = function (P, Q, o) { const a = this.P[P], b = this.P[Q]; return this._push({ op: "meas", P, Q, a, b, val: Math.round(dist(a, b) * 10) / 10 }, o); };
  pr.measAng = function (V, P, Q, o) {
    const v = this.P[V], a0 = Math.atan2(this.P[P][1] - v[1], this.P[P][0] - v[0]), a1 = Math.atan2(this.P[Q][1] - v[1], this.P[Q][0] - v[0]);
    let d = a1 - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    return this._push({ op: "measAng", V, P, Q, base: a0, d, val: Math.round(Math.abs(deg(d))) }, o);
  };
  /* Senkrechte (Lot) von P auf die Gerade AB, Fußpunkt F */
  pr.lot = function (P, A, B, F, o) {
    const p = this.P[P], a = this.P[A], u = unit(sub(this.P[B], a)), w = sub(p, a), t = w[0] * u[0] + w[1] * u[1], f = add(a, u, t); this.P[F] = f;
    return this._push({ op: "lot", P, A, B, F, p, f, a, b: this.P[B], u, t }, o);
  };
  pr.note = function (o) { return this._push({ op: "note" }, o); };
  pr.d = function (P, Q) { return dist(this.P[P], this.P[Q]); };

  /* ---------- Elemente je Schritt erzeugen ---------- */
  pr.fin = function () {
    if (this.fertig) return this; this.fertig = true;
    const names = Object.keys(this.P), n = names.length || 1, cen = [0, 0];
    names.forEach((k) => { cen[0] += this.P[k][0] / n; cen[1] += this.P[k][1] / n; }); this.cen = cen;
    const aussen = (a, b) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u = unit(sub(b, a)), nn = [-u[1], u[0]]; const s = (sub(m, cen)[0] * nn[0] + sub(m, cen)[1] * nn[1]) >= 0 ? 1 : -1; return [nn[0] * s, nn[1] * s]; };
    const weg = (p) => { const v = sub(p, cen); return len(v) < 0.05 ? [0, -1] : unit(v); };
    Object.keys(this.R).forEach((k) => { const r = this.R[k]; if (!r.len) r.len = r.use ? r.use + 1.3 : 6; });
    Object.keys(this.C).forEach((k) => {
      const c = this.C[k]; if (c.a0 != null) return;
      if (!c.hits.length) { c.a0 = 0; c.a1 = 2 * Math.PI; return; }
      const h0 = c.hits[0]; let lo = 0, hi = 0; c.hits.forEach((h) => { let d = h - h0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; lo = Math.min(lo, d); hi = Math.max(hi, d); });
      const pad = Math.min(0.42, 1.6 / c.r); c.a0 = h0 + lo - pad; c.a1 = h0 + hi + pad;
    });
    const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const self = this;
    this.steps.forEach((s) => {
      const E = s.els = [], o = s.o || {};
      const P = (p, name, ph) => { E.push({ k: "pt", p, ph }); if (name) E.push({ k: "tx", p: add(p, weg(p), 0.5), s: name, cls: "pn", ph }); };
      if (s.op === "seg") {
        s.nrm = aussen(s.a, s.b);
        if (s.neu) P(s.a, s.P, [0, 0.12]);
        E.push({ k: "ln", a: s.a, b: s.b, cls: "d", ph: [0.3, 0.85] }); P(s.b, s.Q, [0.85, 0.95]);
        E.push({ k: "tx", p: add(mid(s.a, s.b), s.nrm, 0.5), s: z(s.len) + " cm" + (o.lab ? " (" + KG.T(o.lab) + ")" : ""), lab: o.lab, base: z(s.len) + " cm", cls: "g", ph: [0.9, 1] });
      } else if (s.op === "angA") {
        const r = KG.geoRand(rad(s.g)) + 0.12, d = pol(s.dir); s.tick = add(s.ray.o, d, r);
        E.push({ k: "ln", a: add(s.ray.o, d, r - 0.02), b: add(s.ray.o, d, r + 0.3), cls: "d", ph: [0.62, 0.78] });
      } else if (s.op === "angB") {
        const d = pol(s.dir), v = s.ray.o; s.end = add(v, d, s.ray.len);
        E.push({ k: "ln", a: v, b: s.end, cls: "h", ph: [0.3, 0.85] });
        const a0 = Math.min(s.base, s.dir), a1 = Math.max(s.base, s.dir), bis = (s.base + s.dir) / 2;
        E.push({ k: "sec", v, a0: s.seite > 0 ? s.base : s.dir, a1: s.seite > 0 ? s.dir : s.base, r: s.g < 25 ? 2.2 : 1.1, rw: s.g === 90, ph: [0.85, 1] });
        E.push({ k: "tx", p: add(v, pol(bis), s.g < 25 ? 3 : (s.g === 90 ? 1.25 : 1.75)), s: s.g + "°", cls: "w", ph: [0.9, 1] });
      } else if (s.op === "mark") {
        const d = pol(s.ray.dir), nn = [-d[1], d[0]];
        E.push({ k: "ln", a: add(s.at, nn, 0.16), b: add(s.at, nn, -0.16), cls: "d", ph: [0.5, 0.62] }); P(s.at, s.Q, [0.62, 0.75]);
        E.push({ k: "ln", a: s.ray.o, b: s.at, cls: "d", ph: [0.75, 0.95] });
        s.nrm = aussen(s.ray.o, s.at);
        E.push({ k: "tx", p: add(mid(s.ray.o, s.at), s.nrm, 0.5), s: z(s.len) + " cm" + (o.lab ? " (" + KG.T(o.lab) + ")" : ""), lab: o.lab, base: z(s.len) + " cm", cls: "g", ph: [0.9, 1] });
      } else if (s.op === "arc") {
        const c = s.circ, am = (c.a0 + c.a1) / 2;
        E.push({ k: "arc", c: c.c, r: c.r, a0: c.a0, a1: c.a1, cls: "h", ph: [0.3, 0.9] });
        E.push({ k: "tx", p: add(c.c, pol(c.a1), c.r + 0.75), s: "r = " + z(c.r) + " cm", cls: "h", ph: [0.9, 1] });
      } else if (s.op === "cut") {
        P(s.at, s.Q, [0, 0.4]);
        s.loci.forEach((L) => { if (L.ray) E.push({ k: "ln", a: L.ray.o, b: s.at, cls: "d", ph: [0.4, 1] }); });
      } else if (s.op === "join") {
        s.nrm = aussen(s.a, s.b); E.push({ k: "ln", a: s.a, b: s.b, cls: "d", ph: [0.3, 0.85] });
      } else if (s.op === "meas") {
        s.nrm = aussen(s.a, s.b); if (o.innen) s.nrm = [-s.nrm[0], -s.nrm[1]];
        E.push({ k: "ln", a: s.a, b: s.b, cls: "m", ph: [0.25, 0.55] });
        E.push({ k: "tx", p: add(mid(s.a, s.b), s.nrm, o.off || 0.55), s: "≈ " + z(s.val, 1) + " cm", cls: "m", ph: [0.6, 1] });
      } else if (s.op === "measAng") {
        const v = self.P[s.V], bis = s.base + s.d / 2;
        E.push({ k: "sec", v, a0: s.d > 0 ? s.base : s.base + s.d, a1: s.d > 0 ? s.base + s.d : s.base, r: 1.3, cls: "m", ph: [0.4, 0.7] });
        E.push({ k: "tx", p: add(v, pol(bis), 2.05), s: "≈ " + s.val + "°", cls: "m", ph: [0.6, 1] });
      } else if (s.op === "lot") {
        E.push({ k: "ln", a: s.p, b: s.f, cls: "d", ph: [0.4, 0.85] }); P(s.f, s.F, [0.85, 0.95]);
        const u = s.u, w = unit(sub(s.p, s.f)); E.push({ k: "rw", v: s.f, e1: u, e2: w, ph: [0.85, 1] });
        const ext = s.t < 0 ? [s.f, s.a] : (s.t > dist(s.a, s.b) ? [s.b, s.f] : null);
        if (ext) E.unshift({ k: "ln", a: ext[0], b: ext[1], cls: "h", ph: [0, 0.2] });
      }
    });
    /* Blattgröße */
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const ext = (p, m) => { x0 = Math.min(x0, p[0] - m); x1 = Math.max(x1, p[0] + m); y0 = Math.min(y0, p[1] - m); y1 = Math.max(y1, p[1] + m); };
    this.steps.forEach((s) => s.els.forEach((e) => {
      if (e.k === "ln") { ext(e.a, 0.2); ext(e.b, 0.2); } else if (e.k === "pt" || e.k === "tx") ext(e.p, 0.6);
      else if (e.k === "arc") for (let i = 0; i <= 12; i++) ext(add(e.c, pol(e.a0 + (e.a1 - e.a0) * i / 12), e.r), 0.2);
    }));
    if (x0 > x1) { x0 = 0; y0 = 0; x1 = 10; y1 = 6; }
    this.inh = [x0, y0, x1, y1]; const m = 3.4; this.box = [x0 - m, y0 - m, x1 + m, y1 + m];
    return this;
  };

  /* ---------- Texte je Schritt (Deutsch / Ukrainisch) ---------- */
  KG.werkzeugName = function (l) { return l <= 7 ? ["das Geodreieck", "косинець"] : ["das Lineal", "лінійку"]; };
  KG.kText = function (s) {
    const o = s.o || {}, uk = KG.lang === "uk", w = KG.T(KG.werkzeugName(s.len || (s.ray && s.ray.len) || (s.a && s.b ? dist(s.a, s.b) : 5)));
    let t = "", b = "";
    switch (s.op) {
      case "seg":
        t = uk ? `Відрізок ${s.P}${s.Q}` : `Strecke ${s.P}${s.Q} zeichnen`;
        b = uk ? `<p>Візьми ${w}. ${s.neu ? `Познач точку ${s.P}. ` : ""}Приклади нуль до точки <b>${s.P}</b>. Проведи олівцем відрізок завдовжки <b>${z(s.len)} см</b>. На кінці познач точку <b>${s.Q}</b>.</p>`
          : `<p>Nimm ${w}. ${s.neu ? `Markiere den Punkt ${s.P}. ` : ""}Lege die Null an den Punkt <b>${s.P}</b>. Zeichne mit dem Bleistift eine Strecke. Sie ist <b>${z(s.len)} cm</b> lang. Markiere am Ende den Punkt <b>${s.Q}</b>.</p>`; break;
      case "angA":
        t = uk ? `Кут ${s.g}° при точці ${s.V}` : `Winkel ${s.g}° bei ${s.V} abmessen`;
        b = uk ? `<p>Приклади косинець (Geodreieck). Нуль лежить точно на точці <b>${s.V}</b>. Довгий край лежить на відрізку ${s.V}${s.P}. Знайди на шкалі кутів число <b>${s.g}°</b>. Постав там маленьку позначку олівцем.</p>${s.g === 90 ? "<p>Підказка: 90° показує середня лінія косинця.</p>" : ""}`
          : `<p>Lege das Geodreieck an. Die Null liegt genau auf dem Punkt <b>${s.V}</b>. Die lange Kante liegt auf der Strecke ${s.V}${s.P}. Suche am Rand die Zahl <b>${s.g}°</b>. Mache dort mit dem Bleistift einen kleinen Strich.</p>${s.g === 90 ? "<p>Tipp: Bei 90° hilft dir die Mittellinie des Geodreiecks.</p>" : ""}`; break;
      case "angB":
        t = uk ? `Сторона кута при ${s.V}` : `Linie von ${s.V} aus zeichnen`;
        b = uk ? `<p>Приклади ${w} до точки <b>${s.V}</b> і до позначки. Проведи від ${s.V} довгу лінію через позначку. Тепер кут при ${s.V} дорівнює <b>${s.g}°</b>.</p>`
          : `<p>Lege ${w} an den Punkt <b>${s.V}</b> und an den kleinen Strich. Zeichne von ${s.V} aus eine lange Linie durch den Strich. Jetzt ist der Winkel bei ${s.V} genau <b>${s.g}°</b> groß.</p>`; break;
      case "mark":
        t = uk ? `Точка ${s.Q}` : `Punkt ${s.Q} abmessen`;
        b = uk ? `<p>Приклади нуль до точки <b>${s.V}</b>. Відміряй на новій лінії <b>${z(s.len)} см</b>. Познач там точку <b>${s.Q}</b>.</p>`
          : `<p>Lege die Null an den Punkt <b>${s.V}</b>. Miss auf der neuen Linie <b>${z(s.len)} cm</b> ab. Markiere dort den Punkt <b>${s.Q}</b>.</p>`; break;
      case "arc":
        t = uk ? `Дуга навколо ${s.M}` : `Kreisbogen um ${s.M}`;
        b = uk ? `<p>Візьми циркуль. Розкрий його на <b>${z(s.r)} см</b>. Постав голку в точку <b>${s.M}</b>. Проведи дугу.</p><p>Усі точки дуги лежать на відстані ${z(s.r)} см від ${s.M}.</p>`
          : `<p>Nimm den Zirkel. Stelle ihn auf <b>${z(s.r)} cm</b> ein. Stich mit der Spitze in den Punkt <b>${s.M}</b>. Zeichne einen Kreisbogen.</p><p>Alle Punkte auf dem Bogen sind ${z(s.r)} cm von ${s.M} entfernt.</p>`; break;
      case "cut":
        t = uk ? `Точка перетину ${s.Q}` : `Schnittpunkt ${s.Q}`;
        b = uk ? `<p>Дві лінії перетинаються. Точка перетину — це точка <b>${s.Q}</b>.</p>` : `<p>Die beiden Linien schneiden sich. Der Schnittpunkt ist der Punkt <b>${s.Q}</b>.</p>`; break;
      case "join":
        t = uk ? `З’єднай ${s.P} і ${s.Q}` : `${s.P} und ${s.Q} verbinden`;
        b = uk ? `<p>Приклади ${w} до точок ${s.P} і ${s.Q}. З’єднай їх прямою лінією.</p>` : `<p>Lege ${w} an die Punkte ${s.P} und ${s.Q}. Verbinde die beiden Punkte mit einer geraden Linie.</p>`; break;
      case "meas":
        t = uk ? `Виміряй відрізок ${s.P}${s.Q}` : `Strecke ${s.P}${s.Q} messen`;
        b = uk ? `<p>Приклади нуль до точки <b>${s.P}</b>. Зчитай число біля точки <b>${s.Q}</b>.</p><p>Відрізок ${s.P}${s.Q} має довжину приблизно <b>${z(s.val, 1)} см</b>.</p>`
          : `<p>Lege die Null an den Punkt <b>${s.P}</b>. Lies die Zahl beim Punkt <b>${s.Q}</b> ab.</p><p>Die Strecke ${s.P}${s.Q} ist etwa <b>${z(s.val, 1)} cm</b> lang.</p>`; break;
      case "measAng":
        t = uk ? `Виміряй кут при ${s.V}` : `Winkel bei ${s.V} messen`;
        b = uk ? `<p>Приклади косинець. Нуль лежить на точці <b>${s.V}</b>. Довгий край лежить на відрізку ${s.V}${s.P}. Зчитай на шкалі кутів.</p><p>Кут при ${s.V} дорівнює приблизно <b>${s.val}°</b>.</p>`
          : `<p>Lege das Geodreieck an. Die Null liegt auf dem Punkt <b>${s.V}</b>. Die lange Kante liegt auf der Strecke ${s.V}${s.P}. Lies am Rand ab.</p><p>Der Winkel bei ${s.V} ist etwa <b>${s.val}°</b> groß.</p>`; break;
      case "lot":
        t = uk ? `Перпендикуляр через ${s.P}` : `Senkrechte durch ${s.P}`;
        b = uk ? `<p>Приклади середню лінію косинця до прямої ${s.A}${s.B}. Пересувай косинець, доки довгий край не пройде через точку <b>${s.P}</b>. Проведи лінію від ${s.P} до прямої ${s.A}${s.B}. Точка перетину — <b>${s.F}</b>. Там прямий кут (90°).</p>`
          : `<p>Lege die Mittellinie des Geodreiecks auf die Linie ${s.A}${s.B}. Schiebe das Geodreieck, bis die lange Kante durch den Punkt <b>${s.P}</b> geht. Zeichne die Linie von ${s.P} bis zur Linie ${s.A}${s.B}. Sie trifft im Punkt <b>${s.F}</b>. Dort ist ein rechter Winkel (90°).</p>`; break;
      default: break;
    }
    if (o.t) t = KG.T(o.t); if (o.b) b = KG.T(o.b); if (o.x) b += KG.T(o.x);
    return { t, b, calc: o.calc ? KG.T(o.calc) : "" };
  };

  /* ---------- Fertige Zeichnung als SVG ---------- */
  KG.svgKon = function (k, opt) {
    opt = opt || {}; k.fin(); const upTo = opt.upTo == null ? k.steps.length : opt.upTo, sc = opt.sc || 30, b = opt.rand != null ? [k.inh[0] - opt.rand, k.inh[1] - opt.rand, k.inh[2] + opt.rand, k.inh[3] + opt.rand] : k.box;
    const W = (b[2] - b[0]) * sc, H = (b[3] - b[1]) * sc, X = (p) => ((p[0] - b[0]) * sc).toFixed(1), Y = (p) => ((b[3] - p[1]) * sc).toFixed(1);
    let g = "", top = "";
    if (opt.karo !== false) { g += `<rect x="0" y="0" width="${W.toFixed(0)}" height="${H.toFixed(0)}" class="kg-papier"/>`; for (let x = Math.ceil(b[0] * 2) / 2; x <= b[2]; x += 0.5) g += `<line class="kg-karo" x1="${X([x, 0])}" y1="0" x2="${X([x, 0])}" y2="${H}"/>`; for (let y = Math.ceil(b[1] * 2) / 2; y <= b[3]; y += 0.5) g += `<line class="kg-karo" x1="0" y1="${Y([0, y])}" x2="${W}" y2="${Y([0, y])}"/>`; }
    k.steps.slice(0, upTo).forEach((s) => s.els.forEach((e) => {
      if (e.k === "ln") g += `<line class="kg-l kg-${e.cls}" x1="${X(e.a)}" y1="${Y(e.a)}" x2="${X(e.b)}" y2="${Y(e.b)}"/>`;
      else if (e.k === "arc") { const p0 = add(e.c, pol(e.a0), e.r), p1 = add(e.c, pol(e.a1), e.r), big = (e.a1 - e.a0) > Math.PI ? 1 : 0; if (e.a1 - e.a0 > 6.2) g += `<circle class="kg-l kg-h" cx="${X(e.c)}" cy="${Y(e.c)}" r="${(e.r * sc).toFixed(1)}" fill="none"/>`; else g += `<path class="kg-l kg-h" fill="none" d="M${X(p0)},${Y(p0)} A${(e.r * sc).toFixed(1)},${(e.r * sc).toFixed(1)} 0 ${big} 0 ${X(p1)},${Y(p1)}"/>`; }
      else if (e.k === "sec") { if (e.rw) { const q1 = add(e.v, pol(e.a0), 0.5), q3 = add(e.v, pol(e.a1), 0.5), q2 = add(q1, pol(e.a1), 0.5); g += `<path class="kg-sec" d="M${X(e.v)},${Y(e.v)} L${X(q1)},${Y(q1)} L${X(q2)},${Y(q2)} L${X(q3)},${Y(q3)} Z"/>`; } else { const p0 = add(e.v, pol(e.a0), e.r), p1 = add(e.v, pol(e.a1), e.r); g += `<path class="kg-sec${e.cls === "m" ? " kg-secm" : ""}" d="M${X(e.v)},${Y(e.v)} L${X(p0)},${Y(p0)} A${(e.r * sc).toFixed(1)},${(e.r * sc).toFixed(1)} 0 0 0 ${X(p1)},${Y(p1)} Z"/>`; } }
      else if (e.k === "rw") { const q1 = add(e.v, e.e1, 0.4), q2 = add(q1, e.e2, 0.4), q3 = add(e.v, e.e2, 0.4); g += `<path class="kg-sec" d="M${X(e.v)},${Y(e.v)} L${X(q1)},${Y(q1)} L${X(q2)},${Y(q2)} L${X(q3)},${Y(q3)} Z"/>`; }
      else if (e.k === "pt") top += `<circle class="kg-p" cx="${X(e.p)}" cy="${Y(e.p)}" r="3"/>`;
      else if (e.k === "tx") top += `<text class="kg-t kg-t${e.cls}" x="${X(e.p)}" y="${Y(e.p)}" text-anchor="middle" dominant-baseline="central">${KG.L(e.lab ? e.base + " (" + KG.T(e.lab) + ")" : e.s)}</text>`;
    }));
    return `<svg class="kg-svg" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" style="max-width:${Math.round(W * (opt.zoom || 1))}px" role="img" aria-label="${opt.alt || "Konstruktion"}">${g}${top}</svg>`;
  };

  /* ---------- Freie Skizze (Planfigur) ----------
     spec: { P:{A:[x,y],…}, s:[[P,Q,Text,Klasse]], w:[[V,P,Q,Text]], rw:[[V,P,Q]], n:{A:"Baum"}, poly:[..], sc, pad } */
  KG.skizze = function (sp) {
    const P = sp.P, names = Object.keys(P); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    names.forEach((k) => { x0 = Math.min(x0, P[k][0]); x1 = Math.max(x1, P[k][0]); y0 = Math.min(y0, P[k][1]); y1 = Math.max(y1, P[k][1]); });
    const span = Math.max(x1 - x0, y1 - y0, 1e-6), sc = (sp.px || 300) / span, pad = sp.pad || 62;
    const W = (x1 - x0) * sc + 2 * pad, H = (y1 - y0) * sc + 2 * pad, X = (p) => (pad + (p[0] - x0) * sc), Y = (p) => (pad + (y1 - p[1]) * sc);
    const cen = [0, 0]; const cp = sp.poly || names; cp.forEach((k) => { cen[0] += P[k][0] / cp.length; cen[1] += P[k][1] / cp.length; });
    const f = (v) => v.toFixed(1); let g = "";
    if (sp.poly) g += `<polygon class="kg-fl" points="${sp.poly.map((k) => f(X(P[k])) + "," + f(Y(P[k]))).join(" ")}"/>`;
    (sp.w || []).forEach((w) => {
      const v = P[w[0]], a0 = Math.atan2(P[w[1]][1] - v[1], P[w[1]][0] - v[0]), a1 = Math.atan2(P[w[2]][1] - v[1], P[w[2]][0] - v[0]); let d = a1 - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const r = 30, s0 = d > 0 ? a0 : a1, s1 = d > 0 ? a1 : a0, c = [X(v), Y(v)], p0 = [c[0] + r * Math.cos(s0), c[1] - r * Math.sin(s0)], p1 = [c[0] + r * Math.cos(s1), c[1] - r * Math.sin(s1)], bi = a0 + d / 2, rt = Math.abs(d) < 0.5 ? 58 : 46;
      g += `<path class="kg-sec${w[4] === "q" ? " kg-secm" : ""}" d="M${f(c[0])},${f(c[1])} L${f(p0[0])},${f(p0[1])} A${r},${r} 0 0 0 ${f(p1[0])},${f(p1[1])} Z"/><text class="kg-t kg-t${w[4] === "q" ? "m" : "w"}" x="${f(c[0] + rt * Math.cos(bi))}" y="${f(c[1] - rt * Math.sin(bi))}" text-anchor="middle" dominant-baseline="central">${KG.L(w[3])}</text>`;
    });
    (sp.rw || []).forEach((w) => {
      const v = P[w[0]], e1 = unit(sub(P[w[1]], v)), e2 = unit(sub(P[w[2]], v)), s = 14, c = [X(v), Y(v)];
      g += `<path class="kg-sec" d="M${f(c[0])},${f(c[1])} l${f(e1[0] * s)},${f(-e1[1] * s)} l${f(e2[0] * s)},${f(-e2[1] * s)} l${f(-e1[0] * s)},${f(e1[1] * s)} Z"/><circle cx="${f(c[0] + (e1[0] + e2[0]) * s * 0.5)}" cy="${f(c[1] - (e1[1] + e2[1]) * s * 0.5)}" r="1.6" class="kg-p"/>`;
    });
    (sp.s || []).forEach((s) => {
      const a = P[s[0]], b = P[s[1]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], u = unit(sub(b, a)); let nn = [-u[1], u[0]]; if ((m[0] - cen[0]) * nn[0] + (m[1] - cen[1]) * nn[1] < 0) nn = [-nn[0], -nn[1]]; if (s[4]) nn = [-nn[0], -nn[1]];
      const cl = s[3] === "q" ? "m" : (s[3] === "h" ? "h" : (s[3] === "g" ? "g" : "d"));
      g += `<line class="kg-l kg-${cl === "g" ? "gg" : cl}${s[3] === "h" ? " kg-dash" : ""}" x1="${f(X(a))}" y1="${f(Y(a))}" x2="${f(X(b))}" y2="${f(Y(b))}"/>`;
      if (s[2]) g += `<text class="kg-t kg-t${cl}" x="${f(X(m) + nn[0] * 17)}" y="${f(Y(m) - nn[1] * 17)}" text-anchor="${Math.abs(nn[0]) < 0.35 ? "middle" : (nn[0] > 0 ? "start" : "end")}" dominant-baseline="central">${KG.L(s[2])}</text>`;
    });
    names.forEach((k) => {
      if (sp.aus && sp.aus.indexOf(k) >= 0) return; const p = P[k]; let w = unit(sub(p, cen)); if (!isFinite(w[0])) w = [0, -1];
      const nm = sp.n && sp.n[k] != null ? KG.T(sp.n[k]) : k;
      g += `<circle class="kg-p" cx="${f(X(p))}" cy="${f(Y(p))}" r="3.4"/><text class="kg-t kg-tpn" x="${f(X(p) + w[0] * 17)}" y="${f(Y(p) - w[1] * 17)}" text-anchor="${Math.abs(w[0]) < 0.4 ? "middle" : (w[0] > 0 ? "start" : "end")}" dominant-baseline="central">${nm}</text>`;
    });
    return `<svg class="kg-svg kg-skizze" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" style="max-width:${Math.round(W)}px" role="img" aria-label="Skizze">${g}</svg>`;
  };

  KG.kon = function (o) { return new Kon(o); };
  KG.Kon = Kon;
})(window);
