/* ==========================================================================
   kg-3d.js — 3D-Player der Lernplattform Kongruenzsätze (three.js r128)
   Eine Szene besteht aus Schritten in der „Wirklichkeit“ (3D-Modell der Sachsituation)
   und Schritten im „Heft“ (Konstruktion mit Geodreieck, Lineal, Zirkel und Bleistift).
   Szenen werden mit KG.szene(id, function(S){ … }) angemeldet (siehe inhalt/).
   Es gibt nur einen Player (eine WebGL-Fläche); er wird in den jeweiligen Platzhalter gesetzt.
   ========================================================================== */
(function (G) {
  "use strict";
  const KG = G.KG, T = KG.T, GEO = KG.geo;
  KG.SZ = {};
  KG.szene = function (id, fn) { KG.SZ[id] = fn; };
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const ph = (u, a, b) => clamp((u - a) / (b - a), 0, 1);
  const ease = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const BLUE = 0x2f80ed, MAG = 0xe8357f, ORANGE = 0xff8a1f, GREEN = 0x2fb87a, NEUT = 0x6c85a3, INK = 0x27313f;
  KG.FARBE = { BLUE, MAG, ORANGE, GREEN, NEUT };
  const DAUER = { seg: 4.6, angA: 5, angB: 4.6, mark: 4.2, arc: 5.2, cut: 2.4, join: 4.2, meas: 3.6, measAng: 4, lot: 5.6, note: 0.6 };
  const UI = {
    schritt: ["Schritt", "Крок"], von: ["von", "з"], zurueck: ["Zurück", "Назад"], weiter: ["Weiter", "Далі"], play: ["Abspielen", "Відтворити"], pause: ["Pause", "Пауза"],
    nochmal: ["Schritt wiederholen", "Повторити крок"], welt: ["Wirklichkeit", "Дійсність"], heft: ["Heft", "Зошит"], oben: ["Von oben", "Згори"], start: ["Startansicht", "Початковий вигляд"],
    auto: ["Auto-Drehung", "Автообертання"], hint: ["Ziehen: drehen · Mausrad oder zwei Finger: zoomen", "Тягни: обертати · коліщатко або два пальці: масштаб"],
    kein3d: ["Die 3D-Ansicht konnte nicht gestartet werden. Die Texte rechts funktionieren trotzdem.", "Не вдалося запустити 3D-перегляд. Тексти праворуч працюють."],
    schliessen: ["Schließen", "Закрити"]
  };

  /* ---------- Szenen-Baukasten ---------- */
  function Builder() { this.steps = []; this.kons = []; this.weltFn = null; this.titel = ""; }
  Builder.prototype.welt = function (fn) { this.weltFn = fn; };
  Builder.prototype.w = function (o) { this.steps.push({ kind: "w", o: o }); };
  Builder.prototype.kon = function (o) { const k = KG.kon(o); k.S = this; k.idx = this.kons.length; this.kons.push(k); return k; };
  Builder.prototype._addK = function (k, s) { this.steps.push({ kind: "k", kon: k, s: s }); };
  KG.baue = function (id) { const S = new Builder(); KG.SZ[id](S); S.kons.forEach((k) => k.fin()); return S; };

  const PL = KG.player = { el: null, ok: false };
  let THREE, renderer, scene, camera, worldG, deskG, flat, toolG, stage, canvas, labelsEl, panelEl, pillsEl;
  let SC = null, step = 0, clock = 0, mode = "w", peek = null, auto = false, timer = null, groups = {}, labels = [], konG = [], kEls = [];
  const cam = { th: 0.6, ph: 1.1, R: 50, tx: 0, ty: 0, tz: 0 }, des = Object.assign({}, cam);
  let viewW = null, viewK = null, tools = {}, disposables = [];
  const reduce = G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function h(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  PL.ensure = function () {
    if (PL.el) return;
    THREE = G.THREE;
    const el = PL.el = h("div", "kgp");
    el.innerHTML = `<div class="kgp-stagecol"><div class="kgp-stage"><canvas></canvas><div class="kgp-labels"></div><div class="kgp-badge"></div><div class="kgp-hint"></div></div>
      <div class="kgp-ctrl"><button data-a="mode" class="kgp-b"></button><button data-a="top" class="kgp-b"></button><button data-a="home" class="kgp-b"></button><button data-a="auto" class="kgp-b" aria-pressed="false"></button></div></div>
      <div class="kgp-panel"><div class="kgp-pills" role="group"></div><div class="kgp-text" aria-live="polite"></div>
      <div class="kgp-nav"><button data-a="prev" class="kgp-b"></button><button data-a="next" class="kgp-b kgp-prim"></button><button data-a="again" class="kgp-b"></button><span style="flex:1"></span><button data-a="play" class="kgp-b"></button></div></div>`;
    stage = el.querySelector(".kgp-stage"); canvas = el.querySelector("canvas"); labelsEl = el.querySelector(".kgp-labels"); panelEl = el.querySelector(".kgp-text"); pillsEl = el.querySelector(".kgp-pills");
    try { if (!THREE) throw new Error("three"); renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true }); renderer.setPixelRatio(Math.min(G.devicePixelRatio || 1, 2)); PL.ok = true; }
    catch (e) { stage.innerHTML = `<p class="kgp-err">${T(UI.kein3d)}</p>`; PL.ok = false; }
    if (THREE) {
      scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(38, 4 / 3, 0.1, 2000);
      scene.add(new THREE.AmbientLight(0xffffff, 0.72)); const dl = new THREE.DirectionalLight(0xffffff, 0.62); dl.position.set(0.5, 1, 0.7); scene.add(dl);
      worldG = new THREE.Group(); deskG = new THREE.Group(); scene.add(worldG); scene.add(deskG);
      flat = new THREE.Group(); flat.rotation.x = -Math.PI / 2; deskG.add(flat);
      const desk = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshLambertMaterial({ color: 0xb58a5a })); desk.position.z = -0.06; flat.add(desk);
      toolG = new THREE.Group(); flat.add(toolG); baueWerkzeuge();
    }
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-a]"); if (!b) { const p = e.target.closest("[data-step]"); if (p) { stopPlay(); setStep(+p.dataset.step); } return; }
      const a = b.dataset.a;
      if (a === "prev") { stopPlay(); setStep(step - 1); } else if (a === "next") { stopPlay(); setStep(step + 1); }
      else if (a === "again") { clock = 0; } else if (a === "play") { timer ? stopPlay() : startPlay(); }
      else if (a === "auto") { setAuto(!auto); } else if (a === "home") { setAuto(false); peek = null; applyMode(true); }
      else if (a === "top") { setAuto(false); des.ph = 0.03; if (curMode() === "k") des.th = 0; }
      else if (a === "mode") { peek = curMode() === "w" ? "k" : "w"; applyMode(true); }
    });
    /* Maus / Touch */
    const ptrs = new Map(); let lastPinch = 0;
    const pinch = () => { const a = [...ptrs.values()]; return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y); };
    canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (ptrs.size === 2) lastPinch = pinch(); });
    canvas.addEventListener("pointermove", (e) => {
      const p = ptrs.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
      if (ptrs.size === 1) { des.th -= dx * 0.006; des.ph = clamp(des.ph - dy * 0.006, 0.03, 1.5); }
      else if (ptrs.size === 2) { const d = pinch(); if (lastPinch) des.R = clamp(des.R * lastPinch / d, baseR() * 0.25, baseR() * 4); lastPinch = d; }
    });
    const endP = (e) => { ptrs.delete(e.pointerId); lastPinch = 0; }; canvas.addEventListener("pointerup", endP); canvas.addEventListener("pointercancel", endP);
    canvas.addEventListener("wheel", (e) => { e.preventDefault(); des.R = clamp(des.R * Math.exp(e.deltaY * 0.0012), baseR() * 0.25, baseR() * 4); }, { passive: false });
    PL.dragging = () => ptrs.size > 0;
    if (G.ResizeObserver) new ResizeObserver(resize).observe(stage);
    document.addEventListener("keydown", (e) => {
      if (!PL.el.isConnected || !PL.el.offsetParent) return; if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      const r = PL.el.getBoundingClientRect(); if (r.bottom < 0 || r.top > G.innerHeight) return;
      if (e.key === "ArrowRight") { stopPlay(); setStep(step + 1); } if (e.key === "ArrowLeft") { stopPlay(); setStep(step - 1); }
    });
    requestAnimationFrame(frame);
  };
  const baseR = () => (curMode() === "k" ? (viewK ? viewK.R : 30) : (viewW ? viewW.R : 60));
  function resize() { if (!renderer) return; const w = stage.clientWidth, hh = stage.clientHeight; if (!w || !hh) return; renderer.setSize(w, hh, false); camera.aspect = w / hh; camera.updateProjectionMatrix(); }

  /* ---------- Werkzeuge ---------- */
  function tex(w, hgt, draw) { const c = document.createElement("canvas"); c.width = w; c.height = hgt; draw(c.getContext("2d")); const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t; }
  function baueWerkzeuge() {
    /* Geodreieck: lange Kante 16 cm, Null in der Mitte, Höhe 8 cm */
    const tg = tex(1600, 800, (c) => {
      const X = (x) => (x + 8) * 100, Y = (y) => 800 - y * 100;
      c.beginPath(); c.moveTo(X(-8), Y(0)); c.lineTo(X(8), Y(0)); c.lineTo(X(0), Y(8)); c.closePath(); c.fillStyle = "rgba(120,190,255,.34)"; c.fill(); c.lineWidth = 5; c.strokeStyle = "rgba(20,70,140,.95)"; c.stroke();
      c.strokeStyle = "#0e2f57"; c.fillStyle = "#0e2f57"; c.textAlign = "center"; c.textBaseline = "middle";
      for (let i = -70; i <= 70; i++) { const x = i / 10, l = i % 10 === 0 ? 0.48 : (i % 5 === 0 ? 0.34 : 0.2); c.lineWidth = i % 10 === 0 ? 3.4 : 2; c.beginPath(); c.moveTo(X(x), Y(0)); c.lineTo(X(x), Y(l)); c.stroke(); if (i % 10 === 0) { c.font = "700 34px sans-serif"; c.fillText(String(Math.abs(i / 10)), X(x), Y(0.78)); } }
      c.lineWidth = 2.4; c.beginPath(); c.moveTo(X(0), Y(0)); c.lineTo(X(0), Y(8)); c.stroke();
      for (let g = 4; g <= 176; g++) {
        const t = g * Math.PI / 180, r = KG.geoRand(t) - 0.06, l = g % 10 === 0 ? 0.5 : (g % 5 === 0 ? 0.36 : 0.2), cx = Math.cos(t), sy = Math.sin(t);
        c.lineWidth = g % 10 === 0 ? 3 : 1.6; c.beginPath(); c.moveTo(X(r * cx), Y(r * sy)); c.lineTo(X((r - l) * cx), Y((r - l) * sy)); c.stroke();
        if (g % 10 === 0) { c.font = "700 30px sans-serif"; c.fillStyle = "#0e2f57"; c.fillText(String(g), X((r - 0.92) * cx), Y((r - 0.92) * sy)); if (g !== 90) { c.font = "600 21px sans-serif"; c.fillStyle = "#3d6aa3"; c.fillText(String(180 - g), X((r - 1.5) * cx), Y((r - 1.5) * sy)); } }
      }
    });
    const geo = new THREE.Group(), gm = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshBasicMaterial({ map: tg, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    gm.position.set(0, 4, 0.09); geo.add(gm); gm.renderOrder = 5; tools.geo = { g: geo, mats: [gm.material] };
    /* Lineal 30 cm, Skala an beiden Kanten */
    const tl = tex(3100, 300, (c) => {
      c.fillStyle = "rgba(255,236,150,.62)"; c.fillRect(0, 0, 3100, 300); c.lineWidth = 5; c.strokeStyle = "rgba(130,100,20,.95)"; c.strokeRect(2, 2, 3096, 296);
      c.strokeStyle = "#3a2c05"; c.fillStyle = "#3a2c05"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "700 44px sans-serif";
      for (let i = 0; i <= 300; i++) { const x = 50 + i * 10, l = i % 10 === 0 ? 62 : (i % 5 === 0 ? 44 : 26); c.lineWidth = i % 10 === 0 ? 3.4 : 2; c.beginPath(); c.moveTo(x, 300); c.lineTo(x, 300 - l); c.moveTo(x, 0); c.lineTo(x, l); c.stroke(); if (i % 10 === 0) c.fillText(String(i / 10), x, 150); }
    });
    const lin = new THREE.Group(), lm = new THREE.Mesh(new THREE.PlaneGeometry(31, 3), new THREE.MeshBasicMaterial({ map: tl, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    lm.position.set(15, 1.5, 0.09); lin.add(lm); lm.renderOrder = 5; tools.lin = { g: lin, mats: [lm.material] };
    /* Bleistift: Spitze im Ursprung */
    const st = new THREE.Group(), inner = new THREE.Group();
    const mk = (geo2, col) => { const m = new THREE.Mesh(geo2, new THREE.MeshLambertMaterial({ color: col, transparent: true })); inner.add(m); return m; };
    const c1 = new THREE.ConeGeometry(0.36, 1.3, 12); c1.rotateX(Math.PI); c1.translate(0, 0.65, 0); const m1 = mk(c1, 0xe2b98a);
    const c0 = new THREE.ConeGeometry(0.11, 0.4, 10); c0.rotateX(Math.PI); c0.translate(0, 0.2, 0); const m0 = mk(c0, 0x22262c);
    const c2 = new THREE.CylinderGeometry(0.36, 0.36, 8, 6); c2.translate(0, 5.3, 0); const m2 = mk(c2, 0xf2b705);
    const c3 = new THREE.CylinderGeometry(0.37, 0.37, 0.7, 12); c3.translate(0, 9.65, 0); const m3 = mk(c3, 0xd9577a);
    inner.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0.42, -0.32, 0.85).normalize()); inner.scale.setScalar(0.62); st.add(inner);
    tools.stift = { g: st, mats: [m0.material, m1.material, m2.material, m3.material] };
    /* Zirkel */
    const zi = new THREE.Group(), cyl = (r, col) => { const g2 = new THREE.CylinderGeometry(r, r, 1, 10); g2.translate(0, 0.5, 0); const m = new THREE.Mesh(g2, new THREE.MeshLambertMaterial({ color: col, transparent: true })); zi.add(m); return m; };
    const l1 = cyl(0.16, 0x8d99a8), l2 = cyl(0.16, 0x8d99a8), kn = cyl(0.3, 0x39424e), t1 = cyl(0.05, 0x39424e), t2 = cyl(0.09, 0x22262c);
    tools.zir = { g: zi, mats: [l1, l2, kn, t1, t2].map((m) => m.material), l1, l2, kn, t1, t2 };
    Object.keys(tools).forEach((k) => { toolG.add(tools[k].g); tools[k].g.visible = false; tools[k].a = 0; });
  }
  const Yax = () => new THREE.Vector3(0, 1, 0);
  function setCyl(m, p1, p2) { const d = p2.clone().sub(p1), l = d.length(); m.position.copy(p1); m.scale.set(1, Math.max(1e-4, l), 1); m.quaternion.setFromUnitVectors(Yax(), d.normalize()); }
  function toolShow(k, a, lift) { const t = tools[k]; t.a = a; t.g.visible = a > 0.01; t.mats.forEach((m) => { m.opacity = a; }); if (lift != null) t.lift = lift; }
  function ruler(kind, o, ang, side, a) {
    /* Messkante durch o in Richtung ang; Körper links (side=+1) oder rechts (side=−1) */
    const t = tools[kind].g; const lift = (1 - a) * 2.5;
    if (kind === "geo") { t.position.set(o[0], o[1], lift); t.rotation.z = side > 0 ? ang : ang + Math.PI; }
    else { const n = [-Math.sin(ang), Math.cos(ang)], off = side > 0 ? 0 : -3; t.position.set(o[0] + n[0] * off, o[1] + n[1] * off, lift); t.rotation.z = ang; }
    toolShow(kind, a);
  }
  function stift(p, a) { tools.stift.g.position.set(p[0], p[1], 0.04); toolShow("stift", a); }
  function zirkel(c, r, ang, a) {
    const Z = tools.zir, p1 = new THREE.Vector3(c[0], c[1], 0.02), p2 = new THREE.Vector3(c[0] + r * Math.cos(ang), c[1] + r * Math.sin(ang), 0.02), L = Math.max(6.5, r * 0.8 + 3);
    const apex = p1.clone().add(p2).multiplyScalar(0.5); apex.z = Math.sqrt(Math.max(1, L * L - r * r / 4)) + (1 - a) * 2;
    const q1 = p1.clone().lerp(apex, 0.12), q2 = p2.clone().lerp(apex, 0.12);
    setCyl(Z.l1, q1, apex); setCyl(Z.l2, q2, apex); setCyl(Z.t1, p1, q1); setCyl(Z.t2, p2, q2); setCyl(Z.kn, apex.clone().add(new THREE.Vector3(0, 0, -0.3)), apex.clone().add(new THREE.Vector3(0, 0, 1.6)));
    toolShow("zir", a);
  }
  function werkzeugPose(s, uu, dur) {
    Object.keys(tools).forEach((k) => toolShow(k, 0));
    if (!s || s.op === "note" || s.op === "cut") return;
    const u = Math.min(1, uu), a = ease(ph(u, 0, 0.2)), stay = s.op === "meas" || s.op === "measAng" || s.op === "angA" || s.op === "mark";
    const out = stay ? 1 : 1 - clamp(((uu - 1) * dur - 0.9) / 0.6, 0, 1), A = a * out, add = GEO.add, pol = GEO.pol;
    const lr = (l) => (l <= 7 ? "geo" : "lin"), dirOf = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]);
    const sideOf = (aa, bb, nrm) => { const d = GEO.unit(GEO.sub(bb, aa)), n = [-d[1], d[0]]; return (n[0] * nrm[0] + n[1] * nrm[1]) >= 0 ? 1 : -1; };
    const pen = (p, q, u0, u1) => { const k = ease(ph(u, u0, u1)), pa = ph(u, u0 - 0.08, u0) * (1 - ph(u, u1 + 0.02, u1 + 0.1)); stift([p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k], pa); };
    if (s.op === "seg" || s.op === "join") { ruler(lr(GEO.dist(s.a, s.b)), s.a, dirOf(s.a, s.b), sideOf(s.a, s.b, s.nrm), A); pen(s.a, s.b, 0.3, 0.85); }
    else if (s.op === "angA") { ruler("geo", s.ray.o, s.base, s.seite, A); const e = s.els[0]; pen(e.a, e.b, 0.62, 0.78); }
    else if (s.op === "angB") { ruler(lr(s.ray.len), s.ray.o, s.dir, -s.seite, A); pen(s.ray.o, s.end, 0.3, 0.85); }
    else if (s.op === "mark") { ruler(lr(s.len), s.ray.o, s.ray.dir, sideOf(s.ray.o, s.at, s.nrm), A); const e = s.els[0]; pen(e.a, e.b, 0.5, 0.62); }
    else if (s.op === "arc") { const c = s.circ; zirkel(c.c, c.r, c.a0 + (c.a1 - c.a0) * ease(ph(u, 0.3, 0.9)), A); }
    else if (s.op === "meas") { ruler(lr(GEO.dist(s.a, s.b)), s.a, dirOf(s.a, s.b), sideOf(s.a, s.b, s.nrm), A); }
    else if (s.op === "measAng") { ruler("geo", s.kon.P[s.V], s.base, s.d > 0 ? 1 : -1, A); }
    else if (s.op === "lot") { ruler("geo", s.f, dirOf(s.f, s.p), 1, A); pen(s.p, s.f, 0.4, 0.85); }
  }

  /* ---------- Sichtbarkeit in Gruppen (Wirklichkeit) ---------- */
  function reg(tag, obj) { (groups[tag] = groups[tag] || { show: 0, t: 0, items: [] }).items.push(obj); }
  function track(o) { disposables.push(o); return o; }
  function mat(color, op, basic) { const M = basic ? THREE.MeshBasicMaterial : THREE.MeshLambertMaterial; return track(new M({ color: color, transparent: true, opacity: op == null ? 1 : op, side: THREE.DoubleSide, depthWrite: (op == null || op >= 1) })); }
  function addLabel(html, pos, cls, space, off) { const el = h("div", "kgp-lbl " + (cls || "n"), KG.L(html)); labelsEl.appendChild(el); const o = { el, pos, off: off || [0, 0], k: 0, space, src: html, apply(s) { this.k = s; } }; labels.push(o); return o; }

  /* ---------- Welt-Baukasten ---------- */
  function Welt() { this._tag = ""; this.u = 1; this.c = [0, 0, 0]; this.R = 10; }
  const Wp = Welt.prototype;
  const V3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  Wp.g = function (x, y, hh) { return [x, hh || 0, -y]; };
  Wp.tag = function (t) { this._tag = t || ""; return this; };
  Wp.mass = function (R, c) { this.R = R; this.u = R / 10; this.c = c || [0, 0, 0]; viewW = { th: 0.55, ph: 1.08, R: R * 3.1, t: this.c }; return this; };
  Wp._m = function (mesh, base) { worldG.add(mesh); track(mesh.geometry); const m = mesh.material, b = base == null ? m.opacity : base; reg(this._tag, { apply(s) { mesh.visible = s > 0.01; m.opacity = b * s; } }); return mesh; };
  Wp.linie = function (a, b, o) {
    o = o || {}; const r = (o.r || 0.045) * this.u, p1 = V3(a), p2 = V3(b);
    if (o.dash) { const n = Math.max(2, Math.round(p1.distanceTo(p2) / (this.u * 0.7))); for (let i = 0; i < n; i += 2) this.linie(p1.clone().lerp(p2, i / n).toArray(), p1.clone().lerp(p2, Math.min(1, (i + 1) / n)).toArray(), { c: o.c, r: o.r }); return; }
    const g = new THREE.CylinderGeometry(r, r, 1, 8); g.translate(0, 0.5, 0); const m = new THREE.Mesh(g, mat(o.c == null ? INK : o.c, 1, true)); setCyl(m, p1, p2); return this._m(m);
  };
  Wp.flaeche = function (pts, o) {
    o = o || {}; const v = []; for (let i = 1; i < pts.length - 1; i++) v.push(...pts[0], ...pts[i], ...pts[i + 1]);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
    return this._m(new THREE.Mesh(g, mat(o.c == null ? BLUE : o.c, o.op == null ? 0.28 : o.op, true)));
  };
  Wp.sektor = function (P, A, B, o) {
    o = o || {}; const p = V3(P), e1 = V3(A).sub(p).normalize(), e2 = V3(B).sub(p).normalize(), ang = e1.angleTo(e2), n = e2.clone().sub(e1.clone().multiplyScalar(e1.dot(e2))).normalize(), R = (o.R || 1.6) * this.u, N = Math.max(6, Math.ceil(ang / 0.07)), pts = [P];
    for (let i = 0; i <= N; i++) { const t = ang * i / N; pts.push(p.clone().addScaledVector(e1, R * Math.cos(t)).addScaledVector(n, R * Math.sin(t)).toArray()); }
    this.flaeche(pts, { c: o.c == null ? ORANGE : o.c, op: 0.62 });
    if (o.t) this.label(o.t, p.clone().addScaledVector(e1.clone().add(e2).normalize(), R * (ang < 0.5 ? 1.9 : 1.45)).toArray(), o.cls || "o");
  };
  Wp.rw = function (P, A, B, o) { o = o || {}; const p = V3(P), e1 = V3(A).sub(p).normalize(), e2 = V3(B).sub(p).normalize(), s = (o.s || 0.9) * this.u; this.flaeche([P, p.clone().addScaledVector(e1, s).toArray(), p.clone().addScaledVector(e1, s).addScaledVector(e2, s).toArray(), p.clone().addScaledVector(e2, s).toArray()], { c: o.c == null ? ORANGE : o.c, op: 0.75 }); };
  Wp.punkt = function (a, o) { o = o || {}; const m = new THREE.Mesh(new THREE.SphereGeometry((o.r || 0.16) * this.u, 16, 12), mat(o.c == null ? INK : o.c, 1, true)); m.position.copy(V3(a)); return this._m(m); };
  Wp.label = function (html, a, cls, off) { const l = addLabel(html, V3(a), cls, "w", off); reg(this._tag, l); return l; };
  Wp.box = function (a, w, hh, d, o) { o = o || {}; const g = new THREE.BoxGeometry(w, hh, d); g.translate(0, hh / 2, 0); const m = new THREE.Mesh(g, mat(o.c == null ? 0xcfd8e3 : o.c, o.op)); m.position.copy(V3(a)); if (o.rot) m.rotation.y = o.rot; return this._m(m); };
  Wp.zyl = function (a, r, hh, o) { o = o || {}; const g = new THREE.CylinderGeometry(o.r2 == null ? r : o.r2, r, hh, 20); g.translate(0, hh / 2, 0); const m = new THREE.Mesh(g, mat(o.c == null ? 0xcfd8e3 : o.c, o.op)); m.position.copy(V3(a)); return this._m(m); };
  Wp.kugel = function (a, r, o) { o = o || {}; const m = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), mat(o.c == null ? 0xcfd8e3 : o.c, o.op)); m.position.copy(V3(a)); return this._m(m); };
  Wp.boden = function (o) {
    o = o || {}; const R = this.R * 6, g = new THREE.PlaneGeometry(R, R); g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, mat(o.c == null ? 0x9bc48a : o.c, 1)); m.position.set(this.c[0], -0.02 * this.u, this.c[2]); this._m(m);
  };
  Wp.wasser = function (pts, o) { const y = 0.015 * this.u; this.flaeche(pts.map((p) => [p[0], y, p[2]]), { c: (o && o.c) || 0x4f9fe0, op: 0.85 }); };
  Wp.baum = function (a, hh) { const u = this.u; hh = (hh || 1.6) * u; this.zyl(a, 0.09 * u, hh * 0.45, { c: 0x7a5230 }); const m = new THREE.Mesh(new THREE.SphereGeometry(hh * 0.36, 14, 10), mat(0x3f8f4a)); m.position.set(a[0], a[1] + hh * 0.72, a[2]); this._m(m); };
  Wp.haus = function (a, w, hh, d, o) { o = o || {}; this.box(a, w, hh, d, { c: o.c == null ? 0xe7d7bd : o.c, rot: o.rot }); const g = new THREE.ConeGeometry(Math.max(w, d) * 0.75, hh * 0.55, 4); g.rotateY(Math.PI / 4); g.translate(0, hh * 0.275, 0); const m = new THREE.Mesh(g, mat(o.dach == null ? 0xb5523b : o.dach)); m.position.set(a[0], a[1] + hh, a[2]); if (o.rot) m.rotation.y = o.rot; this._m(m); };
  Wp.turm = function (a, hh, o) { const u = this.u, r = (o && o.r || 0.35) * u; this.zyl(a, r, hh, { c: 0xc9b79c, r2: r * 0.8 }); this.zyl([a[0], a[1] + hh, a[2]], r * 1.5, 0.12 * u, { c: 0x7a5230 }); };
  Wp.leuchtturm = function (a, hh) { const u = this.u, r = 0.3 * u; this.zyl(a, r, hh * 0.4, { c: 0xd6453d, r2: r * 0.85 }); this.zyl([a[0], a[1] + hh * 0.4, a[2]], r * 0.85, hh * 0.4, { c: 0xffffff, r2: r * 0.7 }); this.zyl([a[0], a[1] + hh * 0.8, a[2]], r * 0.8, hh * 0.14, { c: 0xffd84d }); this.zyl([a[0], a[1] + hh * 0.94, a[2]], r * 0.9, hh * 0.1, { c: 0xd6453d, r2: 0.01 }); };
  Wp.boot = function (a, rot, k) { const u = this.u * (k || 1); const g = new THREE.BoxGeometry(1.5 * u, 0.3 * u, 0.5 * u); g.translate(0, 0.15 * u, 0); const m = new THREE.Mesh(g, mat(0xf4f1ea)); m.position.copy(V3(a)); m.rotation.y = rot || 0; this._m(m); const g2 = new THREE.BoxGeometry(0.5 * u, 0.32 * u, 0.36 * u); g2.translate(-0.15 * u, 0.46 * u, 0); const m2 = new THREE.Mesh(g2, mat(0xd6453d)); m2.position.copy(V3(a)); m2.rotation.y = rot || 0; this._m(m2); };
  Wp.figur = function (a, o) { const u = this.u, k = (o && o.k) || 1; this.zyl(a, 0.13 * u * k, 0.62 * u * k, { c: (o && o.c) || 0x3c6fb5, r2: 0.09 * u * k }); this.kugel([a[0], a[1] + 0.78 * u * k, a[2]], 0.15 * u * k, { c: 0xf1c9a5 }); };
  Wp.quader = function (o0, l, b, hh, o) {
    o = o || {}; const x = o0[0], y = o0[1], zz = o0[2], P = { A: [x, y, zz], B: [x + l, y, zz], C: [x + l, y, zz - b], D: [x, y, zz - b], E: [x, y + hh, zz], F: [x + l, y + hh, zz], G: [x + l, y + hh, zz - b], H: [x, y + hh, zz - b] };
    const g = new THREE.BoxGeometry(l, hh, b); g.translate(x + l / 2, y + hh / 2, zz - b / 2); this._m(new THREE.Mesh(g, mat(o.c == null ? NEUT : o.c, o.op == null ? 0.1 : o.op, true)));
    ["AB", "BC", "CD", "DA", "EF", "FG", "GH", "HE", "AE", "BF", "CG", "DH"].forEach((e) => this.linie(P[e[0]], P[e[1]], { c: 0x3a4a5e, r: 0.03 })); return P;
  };
  /* Dreieck in der Wirklichkeit: s:[[P,Q,Text,Art]] Art g=gegeben (blau), q=gesucht (magenta), n=neutral, h=gestrichelt */
  Wp.dreieck = function (P, o) {
    const col = { g: BLUE, q: MAG, n: INK, h: NEUT }, cls = { g: "b", q: "m", n: "n", h: "n" };
    if (o.fl) this.flaeche(o.fl.map((k) => P[k]), { c: o.flc == null ? BLUE : o.flc, op: 0.22 });
    (o.s || []).forEach((s) => { const a = P[s[0]], b = P[s[1]], k = s[3] || "n"; this.linie(a, b, { c: col[k], r: k === "q" ? 0.075 : 0.055, dash: k === "h" }); if (s[2]) this.label(s[2], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], cls[k], Array.isArray(s[4]) ? s[4] : null); });
    (o.w || []).forEach((w) => { this.sektor(P[w[0]], P[w[1]], P[w[2]], { t: w[3], R: w[4], c: w[5] === "q" ? MAG : ORANGE, cls: w[5] === "q" ? "m" : "o" }); });
    (o.rw || []).forEach((w) => this.rw(P[w[0]], P[w[1]], P[w[2]]));
    (o.p || Object.keys(P)).forEach((k) => { if (o.n && o.n[k] === "") return; this.punkt(P[k], { r: 0.13 }); this.label(o.n && o.n[k] ? o.n[k] : k, P[k], "n", [0, -17]); });
  };

  /* ---------- Szene laden ---------- */
  function clearScene() {
    [worldG, toolG].forEach(() => { }); while (worldG.children.length) worldG.remove(worldG.children[0]);
    konG.forEach((g) => flat.remove(g)); konG = []; kEls = [];
    disposables.forEach((d) => d.dispose && d.dispose()); disposables = []; labelsEl.innerHTML = ""; labels = []; groups = {};
  }
  const LNR = { d: 0.032, h: 0.014, m: 0.055 }, LNC = { d: INK, h: 0x5d7fb0, m: 0xd61f69 };
  function bauePapier(k, i) {
    const b = k.box, w = b[2] - b[0], hh = b[3] - b[1], g = new THREE.Group(); g.position.set(-(b[0] + b[2]) / 2, -(b[1] + b[3]) / 2, 0); flat.add(g); konG.push(g);
    const t = track(tex(64, 64, (c) => { c.fillStyle = "#fff"; c.fillRect(0, 0, 64, 64); c.strokeStyle = "#c5d4ea"; c.lineWidth = 2; c.strokeRect(0, 0, 64, 64); }));
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w * 2, hh * 2);
    const pm = new THREE.Mesh(track(new THREE.PlaneGeometry(w, hh)), track(new THREE.MeshBasicMaterial({ map: t }))); pm.position.set((b[0] + b[2]) / 2, (b[1] + b[3]) / 2, 0); g.add(pm);
    const toW = (p) => new THREE.Vector3(p[0] - (b[0] + b[2]) / 2, 0.06, -(p[1] - (b[1] + b[3]) / 2));
    k.steps.forEach((s) => s.els.forEach((e) => {
      let set = null;
      if (e.k === "ln") {
        const r = LNR[e.cls] || 0.03, ge = track(new THREE.CylinderGeometry(r, r, 1, 6)); ge.translate(0, 0.5, 0); const m = new THREE.Mesh(ge, track(new THREE.MeshBasicMaterial({ color: LNC[e.cls] || INK })));
        const d = new THREE.Vector3(e.b[0] - e.a[0], e.b[1] - e.a[1], 0), L = d.length(); m.position.set(e.a[0], e.a[1], e.cls === "m" ? 0.045 : 0.03); m.quaternion.setFromUnitVectors(Yax(), d.normalize()); g.add(m);
        set = (p) => { m.visible = p > 0.003; m.scale.y = Math.max(1e-4, L * p); };
      } else if (e.k === "arc") {
        const N = Math.max(10, Math.ceil((e.a1 - e.a0) * e.r / 0.12)), C = new THREE.Curve(); C.getPoint = (tt) => new THREE.Vector3(e.c[0] + e.r * Math.cos(e.a0 + (e.a1 - e.a0) * tt), e.c[1] + e.r * Math.sin(e.a0 + (e.a1 - e.a0) * tt), 0.03);
        const ge = track(new THREE.TubeGeometry(C, N, 0.016, 5, false)), m = new THREE.Mesh(ge, track(new THREE.MeshBasicMaterial({ color: LNC.h }))); g.add(m);
        set = (p) => { m.visible = p > 0.003; ge.setDrawRange(0, Math.floor(p * N) * 5 * 6); };
      } else if (e.k === "pt") {
        const m = new THREE.Mesh(track(new THREE.SphereGeometry(0.085, 12, 8)), track(new THREE.MeshBasicMaterial({ color: INK }))); m.position.set(e.p[0], e.p[1], 0.04); m.scale.z = 0.3; g.add(m);
        set = (p) => { m.visible = p > 0.01; const sc = p < 1 ? 1 + 1.6 * Math.sin(p * Math.PI) : 1; m.scale.set(sc, sc, 0.3); };
      } else if (e.k === "sec" || e.k === "rw") {
        const v = []; let pts;
        if (e.k === "rw") { const q1 = GEO.add(e.v, e.e1, 0.4), q2 = GEO.add(q1, e.e2, 0.4), q3 = GEO.add(e.v, e.e2, 0.4); pts = [e.v, q1, q2, q3]; }
        else if (e.rw) { const q1 = GEO.add(e.v, GEO.pol(e.a0), 0.5), q2 = GEO.add(q1, GEO.pol(e.a1), 0.5), q3 = GEO.add(e.v, GEO.pol(e.a1), 0.5); pts = [e.v, q1, q2, q3]; }
        else { pts = [e.v]; const N = Math.max(5, Math.ceil((e.a1 - e.a0) / 0.08)); for (let j = 0; j <= N; j++) pts.push(GEO.add(e.v, GEO.pol(e.a0 + (e.a1 - e.a0) * j / N), e.r)); }
        for (let j = 1; j < pts.length - 1; j++) v.push(pts[0][0], pts[0][1], 0.02, pts[j][0], pts[j][1], 0.02, pts[j + 1][0], pts[j + 1][1], 0.02);
        const ge = track(new THREE.BufferGeometry()); ge.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); const mm = track(new THREE.MeshBasicMaterial({ color: e.cls === "m" ? MAG : ORANGE, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false })), m = new THREE.Mesh(ge, mm); g.add(m);
        set = (p) => { m.visible = p > 0.01; mm.opacity = 0.5 * p; };
      } else if (e.k === "tx") {
        const L = addLabel("", toW(e.p), e.cls === "m" ? "m" : (e.cls === "w" ? "o" : (e.cls === "g" ? "b" : (e.cls === "pn" ? "pn" : "n"))), i); L.e = e; set = (p) => { L.k = p; };
      }
      if (set) kEls.push({ s: s, e: e, set: set, ki: i });
    }));
    const R = Math.max((w - 4.6) / 0.86, (hh - 4.2) / 0.5, 8) * 1.04; return { th: 0, ph: 0.42, R: R, t: [0, 0, 0] };
  }
  function labelTexte() {
    labels.forEach((L) => { if (L.e) { const e = L.e; L.el.innerHTML = KG.L(e.lab ? e.base + " (" + T(e.lab) + ")" : e.s); } else if (L.src) L.el.innerHTML = KG.L(L.src); });
  }
  PL.load = function (id) {
    PL.id = id; SC = KG.baue(id); SC.id = id; stopPlay();
    if (THREE) {
      clearScene(); viewW = null; const W = new Welt();
      if (SC.weltFn) SC.weltFn(W);
      SC.kviews = SC.kons.map((k, i) => bauePapier(k, i));
    }
    SC.steps.forEach((st, i) => { st.gi = i; if (st.kind === "k") st.s.gi = i; });
    pillsEl.innerHTML = SC.steps.map((s, i) => `<button class="kgp-pill" data-step="${i}">${i + 1}</button>`).join("");
    setStep(0, true);
  };
  PL.play = function (host, id) { PL.ensure(); if (PL.host && PL.host !== host) PL.host.classList.remove("kg-aktiv"); host.appendChild(PL.el); PL.host = host; host.classList.add("kg-aktiv"); PL.load(id); resize(); };
  PL.refresh = function () { if (!PL.el || !SC) return; uiTexte(); labelTexte(); renderPanel(); };
  const curMode = () => peek || mode;
  function applyMode(snap) {
    const m = curMode(), st = SC.steps[step]; let v;
    if (m === "k") { let ki = st.kind === "k" ? st.kon.idx : -1; if (ki < 0) { for (let j = step; j >= 0; j--) if (SC.steps[j].kind === "k") { ki = SC.steps[j].kon.idx; break; } if (ki < 0) ki = 0; } PL.ki = ki; v = SC.kviews[ki]; viewK = v; }
    else { v = Object.assign({}, viewW || { th: 0.5, ph: 1, R: 40, t: [0, 0, 0] }); const o = (st.kind === "w" && st.o.view) || PL.lastView; if (o) { if (o.th != null) v.th = o.th; if (o.ph != null) v.ph = o.ph; if (o.k) v.R = v.R * o.k; if (o.t) v.t = o.t; } }
    if (!v) return; let d = v.th - cam.th; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    des.th = cam.th + d; des.ph = v.ph; des.R = v.R; des.tx = v.t[0]; des.ty = v.t[1]; des.tz = v.t[2];
    if (snap || PL.shownMode !== m) { des.th = v.th; Object.assign(cam, des); }
    PL.shownMode = m; if (worldG) { worldG.visible = m === "w"; deskG.visible = m === "k"; }
    const bm = PL.el.querySelector('[data-a="mode"]'); bm.style.display = (SC.weltFn && SC.kons.length) ? "" : "none"; bm.textContent = "→ " + T(m === "w" ? UI.heft : UI.welt);
    PL.el.querySelector(".kgp-badge").textContent = SC.weltFn && SC.kons.length ? T(m === "w" ? UI.welt : UI.heft) : "";
  }
  function setStep(i, snap) {
    if (!SC) return; step = clamp(i, 0, SC.steps.length - 1); const st = SC.steps[step]; clock = 0; peek = null; mode = st.kind;
    if (st.kind === "w") {
      PL.lastView = st.o.view || null; const z = st.o.zeige == null ? null : (" " + st.o.zeige + " "); PL.zeige = z;
    }
    for (const k in groups) { const g = groups[k]; g.t = (k === "" || PL.zeige == null || PL.zeige.indexOf(" " + k + " ") >= 0) ? 1 : 0; if (snap) g.show = g.t; }
    setAuto(!!(st.kind === "w" && st.o.auto) && !reduce);
    applyMode(snap || false); uiTexte(); labelTexte(); renderPanel();
  }
  function setAuto(on) { auto = on; const b = PL.el.querySelector('[data-a="auto"]'); b.setAttribute("aria-pressed", on ? "true" : "false"); }
  function uiTexte() {
    const q = (a) => PL.el.querySelector(`[data-a="${a}"]`);
    q("prev").textContent = "← " + T(UI.zurueck); q("next").textContent = T(UI.weiter) + " →"; q("again").textContent = "⟲ " + T(UI.nochmal); q("play").textContent = timer ? "❚❚ " + T(UI.pause) : "▶ " + T(UI.play);
    q("top").textContent = T(UI.oben); q("home").textContent = T(UI.start); q("auto").textContent = T(UI.auto); PL.el.querySelector(".kgp-hint").textContent = T(UI.hint);
  }
  function stepText(st) { if (st.kind === "k") return KG.kText(st.s); const o = st.o; return { t: T(o.t), b: T(o.b), calc: o.calc ? T(o.calc) : "" }; }
  function renderPanel() {
    const st = SC.steps[step], x = stepText(st), n = SC.steps.length;
    panelEl.innerHTML = `<p class="kgp-meta">${T(UI.schritt)} ${step + 1} ${T(UI.von)} ${n}${SC.titel ? " · " + T(SC.titel) : ""}</p><h3 class="kgp-h">${x.t}</h3>${x.b}${x.calc ? `<div class="kgp-calc">${x.calc}</div>` : ""}`;
    panelEl.classList.remove("in"); void panelEl.offsetWidth; panelEl.classList.add("in");
    [...pillsEl.children].forEach((p, j) => { if (j === step) p.setAttribute("aria-current", "step"); else p.removeAttribute("aria-current"); p.title = stepText(SC.steps[j]).t.replace(/<[^>]+>/g, ""); p.classList.toggle("k", SC.steps[j].kind === "k"); });
    PL.el.querySelector('[data-a="prev"]').disabled = step === 0; PL.el.querySelector('[data-a="next"]').disabled = step === n - 1;
    PL.el.querySelector('[data-a="again"]').style.display = st.kind === "k" && st.s.op !== "note" ? "" : "none";
  }
  function stepDur(st) { return st.kind === "k" ? DAUER[st.s.op] || 3 : 1; }
  function startPlay() { if (step >= SC.steps.length - 1) setStep(0); timer = 1; PL.playT = 0; uiTexte(); }
  function stopPlay() { timer = null; if (PL.el) uiTexte(); }

  /* ---------- Bildschleife ---------- */
  let last = performance.now(); const tmp = { v: null };
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!SC || !PL.el.isConnected || !PL.el.offsetParent) return;
    clock += dt;
    const st = SC.steps[step], dur = stepDur(st);
    if (timer) { PL.playT += dt; const lese = st.kind === "k" ? dur + 3.5 : 9; if (PL.playT > lese) { PL.playT = 0; if (step < SC.steps.length - 1) { setStep(step + 1); timer = 1; uiTexte(); } else stopPlay(); } }
    if (!renderer) return;
    const kc = reduce ? 1 : 1 - Math.exp(-dt * 6), kg = reduce ? 1 : 1 - Math.exp(-dt * 5);
    if (auto && !PL.dragging()) des.th += dt * 0.3;
    cam.th += (des.th - cam.th) * kc; cam.ph += (des.ph - cam.ph) * kc; cam.R += (des.R - cam.R) * kc; cam.tx += (des.tx - cam.tx) * kc; cam.ty += (des.ty - cam.ty) * kc; cam.tz += (des.tz - cam.tz) * kc;
    const sp = Math.sin(cam.ph); camera.position.set(cam.tx + cam.R * sp * Math.sin(cam.th), cam.ty + cam.R * Math.cos(cam.ph), cam.tz + cam.R * sp * Math.cos(cam.th)); camera.lookAt(cam.tx, cam.ty, cam.tz);
    camera.near = cam.R / 60; camera.far = cam.R * 40; camera.updateProjectionMatrix();
    const m = curMode();
    for (const k in groups) { const g = groups[k]; g.show += (g.t - g.show) * kg; if (Math.abs(g.t - g.show) < 0.004) g.show = g.t; for (const o of g.items) o.apply(g.show); }
    if (m === "k") {
      const uu = reduce ? 1.5 : clock / dur, u = Math.min(1, uu);
      konG.forEach((g, i) => { g.visible = i === PL.ki; });
      const tg = konG[PL.ki]; if (tg) toolG.position.copy(tg.position);
      for (const E of kEls) { if (E.ki !== PL.ki) { if (E.e.k === "tx") E.set(0); continue; } const gi = E.s.gi, su = gi < step ? 1 : (gi > step ? 0 : u); E.set(ph(su, E.e.ph[0], E.e.ph[1])); }
      werkzeugPose(st.kind === "k" && !peek ? st.s : null, uu, dur);
    }
    renderer.render(scene, camera); camera.updateMatrixWorld();
    const w = stage.clientWidth, hh = stage.clientHeight; if (!tmp.v) tmp.v = new THREE.Vector3();
    for (const o of labels) {
      const vis = (o.space === "w" ? m === "w" : (m === "k" && o.space === PL.ki)) && o.k > 0.03;
      if (!vis) { if (o.vis !== false) { o.el.style.visibility = "hidden"; o.vis = false; } continue; }
      tmp.v.copy(o.pos).project(camera); if (tmp.v.z > 1) { o.el.style.visibility = "hidden"; o.vis = false; continue; }
      o.vis = true; o.el.style.visibility = "visible"; o.el.style.opacity = o.k.toFixed(2);
      o.el.style.transform = "translate(" + ((tmp.v.x * 0.5 + 0.5) * w + o.off[0]).toFixed(1) + "px," + ((-tmp.v.y * 0.5 + 0.5) * hh + o.off[1]).toFixed(1) + "px) translate(-50%,-50%)";
    }
  }

  /* ---------- Platzhalter: <div class="kg-play" data-sz="id"> ---------- */
  KG.platz = function (id, titel) { return `<div class="kg-play" data-sz="${id}"><button class="kg-startbtn" type="button"><span class="kg-starticon">▶</span><span>${titel || T(["3D-Animation starten", "Запустити 3D-анімацію"])}</span></button></div>`; };
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".kg-startbtn"); if (!b) return; const host = b.closest(".kg-play");
    PL.play(host, host.dataset.sz); host.scrollIntoView({ block: "nearest", behavior: "smooth" });
  });
})(window);
