/* pruefen.js — Abschlusstest, Übungsklassenarbeit (Klasse 7C) und Checkliste
   Bei jedem Durchlauf neue Zahlenwerte; der Aufbau der Übungsklassenarbeit bleibt immer gleich.
   Alle Texte zweisprachig: ["Deutsch", "Українська"]. */
(function (G) {
  "use strict";
  const KG = G.KG, T = KG.T, B = (de, uk) => T([de, uk]), L = KG.L;
  const $ = (id) => document.getElementById(id);

  /* ---------- Zufall und Zahlen ---------- */
  const RV = KG.RV = {
    pick: (a) => a[Math.floor(Math.random() * a.length)],
    int: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
    steps: (a, b, s) => { const r = []; for (let x = a; x <= b + 1e-9; x += s) r.push(Math.round(x * 100) / 100); return r; },
    shuf: (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    retry: (f) => { for (let i = 0; i < 400; i++) { const r = f(); if (r) return r; } return f(); },
    r1: (x) => Math.round(x * 10) / 10,
    farApart: (v, d) => { for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) if (Math.abs(v[i] - v[j]) < d - 1e-9) return false; return true; }
  };
  const z = (x, n) => KG.z(x, n), cm = (x) => z(RV.r1(x), 1) + " " + B("cm", "см"), m_ = (x) => z(Math.round(x)) + " " + B("m", "м");
  const deg = (r) => r * 180 / Math.PI, rad = (d) => d * Math.PI / 180;

  /* ---------- Dreiecke über die Konstruktions-Engine der Plattform berechnen ---------- */
  const GEO = KG.GEO = {
    /* SWS: Seiten b = AC, c = AB, Winkel α bei A → a = BC */
    sws(b, c, al) { const k = KG.kon(); k.seg("A", "B", c, 0).ang("A", "B", al, 1).mark("A", b, "C").join("B", "C"); return { k, a: k.d("B", "C") }; },
    /* SSS: a, b, c → Winkel γ bei C */
    sss(a, b, c) { const k = KG.kon(); k.seg("A", "B", c, 0).arc("A", b).arc("B", a).cut("C", "k:A", "k:B", 0).join("A", "C").join("B", "C");
      const P = k.P, v1 = [P.A[0] - P.C[0], P.A[1] - P.C[1]], v2 = [P.B[0] - P.C[0], P.B[1] - P.C[1]];
      const ang = (u, w) => deg(Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)));
      return { k, ga: ang(v1, v2), al: ang([P.B[0] - P.A[0], P.B[1] - P.A[1]], [P.C[0] - P.A[0], P.C[1] - P.A[1]]) }; },
    /* WSW: c = AB, α bei A, β bei B → b = AC, a = BC */
    wsw(c, al, be) { const k = KG.kon(); k.seg("A", "B", c, 0).ang("A", "B", al, 1).ang("B", "A", be, -1).cut("C", "r:A", "r:B", 0); return { k, b: k.d("A", "C"), a: k.d("B", "C") }; },
    /* SsW: c = AB, α bei A, a = BC (a > c) → b = AC */
    ssw(c, a, al) { const k = KG.kon(); k.seg("A", "B", c, 0).ang("A", "B", al, 1).arc("B", a).cut("C", "r:A", "k:B", 0).join("B", "C"); return { k, b: k.d("A", "C") }; },
    /* Höhe von C auf AB */
    hoehe(k) { const P = k.P, A = P.A, Bp = P.B, C = P.C, ux = Bp[0] - A[0], uy = Bp[1] - A[1]; return Math.abs(ux * (C[1] - A[1]) - uy * (C[0] - A[0])) / Math.hypot(ux, uy); }
  };
  /* Planfigur (Skizze) mit gegebenen (blau) und gesuchten (rot) Stücken */
  function plan(k, s, w, extra) { const P = {}; ["A", "B", "C"].forEach((n) => { if (k.P[n]) P[n] = k.P[n]; }); return KG.skizze(Object.assign({ P, s, w: w || [], poly: ["A", "B", "C"], px: 190, pad: 40 }, extra || {})); }

  const SATZERK = {
    SSS: ["Alle drei Seiten sind gegeben.", "Дано всі три сторони."],
    SWS: ["Der Winkel liegt zwischen den beiden gegebenen Seiten (α zwischen b und c, β zwischen a und c, γ zwischen a und b).", "Кут лежить між двома даними сторонами (α між b і c, β між a і c, γ між a і b)."],
    WSW: ["Beide Winkel liegen an der gegebenen Seite.", "Обидва кути прилягають до даної сторони."],
    SsW: ["Der Winkel liegt gegenüber der längeren der beiden Seiten.", "Кут лежить проти довшої з двох сторін."],
    kein: ["Entweder sind nur Winkel gegeben (WWW) oder der Winkel liegt gegenüber der kürzeren Seite. Dann gibt es verschieden große oder zwei verschiedene Dreiecke.", "Дано лише кути (WWW) або кут лежить проти коротшої сторони. Тоді є трикутники різного розміру або два різні трикутники."]
  };

  /* =====================================================================
     BAUSTEINE nach der Klassenarbeit Nr. 2 (Klasse 7C)
     ===================================================================== */
  const SATZ6 = { SSS: ["SSS (Seite – Seite – Seite)", "SSS (сторона – сторона – сторона)"], SWS: ["SWS (Seite – Winkel – Seite)", "SWS (сторона – кут – сторона)"], WSW: ["WSW (Winkel – Seite – Winkel)", "WSW (кут – сторона – кут)"], SsW: ["SsW (Seite – Seite – Winkel, der Winkel liegt der längeren der beiden Seiten gegenüber)", "SsW (сторона – сторона – кут, кут лежить проти довшої з двох сторін)"], WWW: ["WWW (Winkel – Winkel – Winkel)", "WWW (кут – кут – кут)"], kein: ["Die Konstruktion benutzt keinen Kongruenzsatz.", "Побудова не використовує жодної ознаки."], keinP: ["Es gibt keinen passenden Kongruenzsatz.", "Відповідної ознаки немає."] };
  const SATZ6FB = { SSS: ["SSS braucht drei gegebene Seiten.", "Для SSS потрібні три дані сторони."], SWS: ["Bei SWS liegt der Winkel zwischen den beiden Seiten.", "При SWS кут лежить між двома сторонами."], WSW: ["Bei WSW liegen beide Winkel an der gegebenen Seite.", "При WSW обидва кути прилягають до даної сторони."], SsW: ["Bei SsW sind zwei Seiten und der Winkel gegenüber der längeren gegeben.", "При SsW дано дві сторони і кут проти довшої."], WWW: ["WWW ist kein Kongruenzsatz – und es wurde mit Längen konstruiert.", "WWW — не ознака, а будували з довжинами."], kein: ["Die gegebenen Stücke passen zu einem Kongruenzsatz.", "Дані елементи відповідають ознаці."], keinP: ["Es gibt einen passenden Satz.", "Відповідна ознака існує."] };
  /* a) Angaben, die ein Dreieck eindeutig festlegen – genau eine von sechs */
  function eindeutigItem() {
    return RV.retry(() => {
      const art = RV.pick(["SSS", "SWS", "WSW", "SsW"]); let ok;
      if (art === "SSS") { const c = RV.int(6, 9), a = RV.int(3, c - 1), b = RV.int(c - a + 1, c); ok = `a = ${a} cm, b = ${b} cm, c = ${c} cm`; }
      if (art === "SWS") ok = RV.pick([`a = ${RV.int(3, 6)} cm, c = ${RV.int(4, 8)} cm, β = ${RV.pick(RV.steps(40, 110, 5))}°`, `b = ${RV.int(3, 6)} cm, c = ${RV.int(4, 8)} cm, α = ${RV.pick(RV.steps(40, 110, 5))}°`]);
      if (art === "WSW") { const x = RV.pick(RV.steps(40, 75, 5)), y = RV.pick(RV.steps(40, 75, 5)); ok = RV.pick([`α = ${x}°, β = ${y}°, c = ${RV.int(4, 8)} cm`, `β = ${x}°, γ = ${y}°, a = ${RV.int(4, 8)} cm`]); }
      if (art === "SsW") { const l = RV.int(6, 9), s = RV.int(3, l - 2); ok = `a = ${l} cm, b = ${s} cm, α = ${RV.pick(RV.steps(40, 100, 5))}°`; }
      const l = RV.int(5, 8), s = RV.int(3, l - 2), w = RV.pick(RV.steps(25, 40, 5)), x = RV.pick(RV.steps(40, 60, 10)), y = RV.pick(RV.steps(60, 80, 10)), big = RV.pick([100, 110, 120]), c1 = RV.int(8, 10), a1 = RV.int(2, 3), b1 = RV.int(2, c1 - a1 - 1), q = RV.int(3, 4);
      const dis = [[`a = ${s} cm, b = ${l} cm, α = ${w}°`, ["Der Winkel liegt der kürzeren Seite gegenüber – dann ist das Dreieck nicht eindeutig (es kann zwei oder gar keins geben).", "Кут лежить проти коротшої сторони — тоді трикутник неоднозначний (може бути два або жодного)."]],
        [`α = ${x}°, β = ${y}°, γ = ${180 - x - y}°`, ["Drei Winkel (WWW) legen nur die Form fest, nicht die Größe.", "Три кути (WWW) задають лише форму, а не розмір."]],
        [`a = ${a1} cm, b = ${b1} cm, c = ${c1} cm`, [`${a1} + ${b1} ist kleiner als ${c1} – es gibt gar kein Dreieck.`, `${a1} + ${b1} менше за ${c1} — трикутника взагалі немає.`]],
        [`α = ${big}°, β = ${180 - big + 10}°, a = ${RV.int(4, 6)} cm`, ["α + β ist schon größer als 180° – es gibt kein solches Dreieck.", "α + β уже більше за 180° — такого трикутника немає."]],
        [`a = ${2 * q + 1} cm, b = ${q} cm, c = ${q} cm`, [`${q} + ${q} ist kleiner als ${2 * q + 1} – die Bögen treffen sich nicht.`, `${q} + ${q} менше за ${2 * q + 1} — дуги не перетинаються.`]]];
      return { o: [[ok, ok]].concat(dis.map((d) => [d[0], d[0]])), fb: [""].concat(dis.map((d) => d[1])), e: [`Richtig ist ${ok}. ${SATZERK[art][0]}`, `Правильно: ${ok}. ${SATZERK[art][1]}`] };
    });
  }
  /* b) richtige Aussage über kongruente Dreiecke */
  const WAHR = [["Zwei Dreiecke, die in allen drei Seitenlängen übereinstimmen, sind kongruent.", "Два трикутники з рівними трьома сторонами рівні."], ["Zwei Dreiecke, die in einer Seite und den beiden anliegenden Winkeln übereinstimmen, sind kongruent.", "Два трикутники з рівними стороною і двома прилеглими кутами рівні."], ["Zwei Dreiecke, die in zwei Seiten und dem eingeschlossenen Winkel übereinstimmen, sind kongruent.", "Два трикутники з рівними двома сторонами і кутом між ними рівні."], ["Kongruente Dreiecke stimmen in allen Seiten und allen Winkeln überein.", "Рівні трикутники мають рівні всі сторони й усі кути."]];
  const FALSCH = [[["Zwei Dreiecke mit gleicher Höhe und gleicher Grundseite sind immer kongruent.", "Два трикутники з однаковою висотою та основою завжди рівні."], ["Gleiche Grundseite und Höhe ergeben nur den gleichen Flächeninhalt.", "Однакові основа і висота дають лише однакову площу."]],
    [["Zwei Dreiecke mit denselben drei Winkeln sind immer kongruent.", "Два трикутники з однаковими трьома кутами завжди рівні."], ["WWW legt die Größe nicht fest.", "WWW не визначає розміру."]],
    [["Zwei Dreiecke, die in zwei Seiten und einem beliebigen Winkel übereinstimmen, sind immer kongruent.", "Два трикутники з двома рівними сторонами і довільним кутом завжди рівні."], ["Der Winkel muss eingeschlossen sein (SWS) oder der längeren Seite gegenüberliegen (SsW).", "Кут має бути між сторонами (SWS) або проти довшої (SsW)."]],
    [["Kongruente Dreiecke haben gleich lange Seiten, aber unterschiedlich große Winkel.", "Рівні трикутники мають рівні сторони, але різні кути."], ["Bei kongruenten Dreiecken stimmen auch alle Winkel überein.", "У рівних трикутників рівні й усі кути."]],
    [["Zwei Dreiecke mit demselben Flächeninhalt sind immer kongruent.", "Два трикутники з однаковою площею завжди рівні."], ["Gleicher Flächeninhalt geht auch mit ganz verschiedenen Formen.", "Однакова площа можлива і при різній формі."]],
    [["Zwei Dreiecke mit gleichem Umfang sind immer kongruent.", "Два трикутники з однаковим периметром завжди рівні."], ["Gleicher Umfang legt die Seiten nicht einzeln fest.", "Однаковий периметр не визначає окремих сторін."]],
    [["Zwei Dreiecke, die in einer Seite und einem Winkel übereinstimmen, sind immer kongruent.", "Два трикутники з рівними стороною і кутом завжди рівні."], ["Zwei Stücke reichen nie – man braucht drei passende.", "Двох елементів замало — потрібні три відповідні."]],
    [["Zwei Dreiecke mit gleich langen Höhen sind immer kongruent.", "Два трикутники з рівними висотами завжди рівні."], ["Höhen allein legen die Seiten nicht fest.", "Самі висоти не визначають сторін."]]];
  function aussageItem() { const w = RV.pick(WAHR), f = RV.shuf(FALSCH).slice(0, 5); return { o: [w].concat(f.map((x) => x[0])), fb: [""].concat(f.map((x) => x[1])), e: [`Richtig: „${w[0]}“`, `Правильно: «${w[1]}»`] }; }
  /* 2) Paare von Dreiecken: kongruent nach …? */
  const PAAR6 = ["SsW", "nn", "SWS", "WSW", "WWW", "SSS"], PAARTXT = { SSS: ["kongruent nach SSS", "рівні за SSS"], SWS: ["kongruent nach SWS", "рівні за SWS"], WSW: ["kongruent nach WSW", "рівні за WSW"], SsW: ["kongruent nach SsW", "рівні за SsW"], WWW: ["kongruent nach WWW", "рівні за WWW"], nn: ["nicht notwendig kongruent", "не обов’язково рівні"] };
  function paarItem(art) {
    let a, b, e; const n = (x) => x;
    if (art === "SSS") { const c = RV.int(7, 9), p = RV.int(4, c - 1), q = RV.int(c - p + 1, c - 1); a = `AB = ${p} cm, BC = ${q} cm, CA = ${c} cm`; b = `DE = ${p} cm, EF = ${q} cm, FD = ${c} cm`; e = ["Alle drei Seiten stimmen überein: SSS.", "Усі три сторони рівні: SSS."]; }
    if (art === "SWS") { const p = RV.int(4, 7), q = RV.int(4, 8), w = RV.pick(RV.steps(40, 110, 5)); a = `AB = ${p} cm, ∠B = ${w}°, BC = ${q} cm`; b = `DE = ${p} cm, ∠E = ${w}°, EF = ${q} cm`; e = ["Zwei Seiten und der eingeschlossene Winkel stimmen überein: SWS.", "Дві сторони й кут між ними рівні: SWS."]; }
    if (art === "WSW") { const p = RV.int(5, 8), x = RV.pick(RV.steps(40, 70, 5)), y = RV.pick(RV.steps(50, 80, 5)); a = `GH = ${p} cm, ∠G = ${x}°, ∠H = ${y}°`; b = `JK = ${p} cm, ∠J = ${x}°, ∠K = ${y}°`; e = ["Eine Seite und die beiden anliegenden Winkel stimmen überein: WSW.", "Сторона і два прилеглі кути рівні: WSW."]; }
    if (art === "SsW") { const l = RV.int(6, 9), s = RV.int(3, l - 2), w = RV.pick(RV.steps(40, 95, 5)); a = `GH = ${l} cm, HI = ${s} cm, ∠I = ${w}°`; b = `JK = ${l} cm, KL = ${s} cm, ∠L = ${w}°`; e = [`Der Winkel bei I liegt GH = ${l} cm gegenüber, der längeren Seite: SsW.`, `Кут при I лежить проти GH = ${l} см, довшої сторони: SsW.`]; }
    if (art === "nn") { const l = RV.int(6, 9), s = RV.int(3, l - 2), w = RV.pick(RV.steps(25, 40, 5)); a = `GH = ${s} cm, HI = ${l} cm, ∠I = ${w}°`; b = `JK = ${s} cm, KL = ${l} cm, ∠L = ${w}°`; e = [`Der Winkel bei I liegt der kürzeren Seite GH = ${s} cm gegenüber. Dann kann es zwei verschiedene Dreiecke geben.`, `Кут при I лежить проти коротшої сторони GH = ${s} см. Тоді може бути два різні трикутники.`]; }
    const pre = art === "SSS" || art === "SWS" ? ["Dreieck ABC", "Dreieck DEF"] : ["Dreieck GHI", "Dreieck JKL"], ukp = art === "SSS" || art === "SWS" ? ["Трикутник ABC", "Трикутник DEF"] : ["Трикутник GHI", "Трикутник JKL"];
    const rest = PAAR6.filter((k) => k !== art);
    return { q: [`${pre[0]}: ${a}. ${pre[1]}: ${b}.`, `${ukp[0]}: ${a}. ${ukp[1]}: ${b}.`], o: [PAARTXT[art]].concat(rest.map((k) => PAARTXT[k])), fb: [""].concat(rest.map((k) => k === "WWW" ? ["WWW ist kein Kongruenzsatz.", "WWW — не ознака."] : k === "nn" ? ["Die Angaben passen zu einem Kongruenzsatz.", "Дані відповідають ознаці."] : SATZ6FB[k === "SsW" ? "SsW" : k])), e };
  }
  function wwwItem() { const x = RV.pick(RV.steps(30, 50, 5)), y = RV.pick(RV.steps(55, 75, 5)), g = 180 - x - y;
    const o = [["nicht notwendig kongruent: Gleiche Winkel legen nur die Form fest, nicht die Größe der Dreiecke.", "не обов’язково рівні: однакові кути задають лише форму, а не розмір."], ["nicht notwendig kongruent: Man müsste zusätzlich die Winkelsumme prüfen.", "не обов’язково рівні: треба ще перевірити суму кутів."], ["kongruent, denn die gleichen Winkel liegen an den gleichen Ecken.", "рівні, бо однакові кути лежать при однакових вершинах."], ["kongruent, denn die Winkel stimmen in beiden Dreiecken überein (WWW).", "рівні, бо кути в обох трикутниках однакові (WWW)."], ["nicht notwendig kongruent: Die beiden Dreiecke sind nicht ähnlich.", "не обов’язково рівні: трикутники не подібні."], ["kongruent, denn die Winkelsumme beträgt in beiden Dreiecken 180°.", "рівні, бо сума кутів в обох 180°."]];
    return { q: [`Dreieck MNO: ∠M = ${x}°, ∠N = ${y}°, ∠O = ${g}°. Dreieck PQR: ∠P = ${x}°, ∠Q = ${y}°, ∠R = ${g}°. Begründe deine Entscheidung.`, `Трикутник MNO: ∠M = ${x}°, ∠N = ${y}°, ∠O = ${g}°. Трикутник PQR: ∠P = ${x}°, ∠Q = ${y}°, ∠R = ${g}°. Обґрунтуй рішення.`], o, fb: ["", ["Die Winkelsumme ist in jedem Dreieck 180° – sie hilft hier nicht.", "Сума кутів завжди 180° — тут це не допомагає."], ["Auch die Lage der Winkel legt die Größe nicht fest.", "Розташування кутів теж не визначає розміру."], ["WWW ist kein Kongruenzsatz.", "WWW — не ознака."], ["Die Dreiecke sind ähnlich (gleiche Form) – nur die Größe kann verschieden sein.", "Трикутники подібні — лише розмір може відрізнятися."], ["Die Winkelsumme 180° gilt für alle Dreiecke.", "Сума 180° справджується для всіх трикутників."]], e: ["Ein Dreieck und seine Vergrößerung haben dieselben Winkel, sind aber verschieden groß.", "Трикутник і його збільшення мають однакові кути, але різний розмір."] }; }
  /* 3) Konstruktionsfilm */
  function filmItem(satz) {
    satz = satz || RV.pick(["SSS", "SWS", "WSW", "SsW"]); let k;
    if (satz === "SSS") { const c = RV.int(5, 7), a = RV.int(3, c - 1), b = RV.int(c - a + 1, c); k = KG.kon(); k.seg("A", "B", c, 0).arc("A", b).arc("B", a).cut("C", "k:A", "k:B", 0).join("A", "C").join("B", "C"); }
    if (satz === "SWS") { const c = RV.int(5, 7), b = RV.int(3, 6), w = RV.pick(RV.steps(45, 100, 5)); k = KG.kon(); k.seg("A", "B", c, 0).ang("A", "B", w, 1).mark("A", b, "C").join("B", "C"); }
    if (satz === "WSW") { const c = RV.int(5, 7), x = RV.pick(RV.steps(40, 70, 5)), y = RV.pick(RV.steps(45, 75, 5)); k = KG.kon(); k.seg("A", "B", c, 0).ang("A", "B", x, 1).ang("B", "A", y, -1).cut("C", "r:A", "r:B", 0).join("A", "C").join("B", "C"); }
    if (satz === "SsW") { const a = RV.int(4, 5), c = RV.int(a + 1, 7), w = RV.pick(RV.steps(60, 80, 5)); k = KG.kon(); k.seg("B", "C", a, 0).ang("C", "B", w, -1).arc("B", c).cut("A", "r:C", "k:B", 0).join("A", "B"); }
    const order = ["WWW", "SsW", "WSW", "kein", "SSS", "SWS"], rest = order.filter((x) => x !== satz);
    return { satz, film: KG.filmHtml(k, { cls: "kg-film-ka", sc: 20 }), o: [SATZ6[satz]].concat(rest.map((x) => SATZ6[x])), fb: [""].concat(rest.map((x) => SATZ6FB[x])), e: { SSS: ["Es werden eine Strecke und zwei Kreisbögen gezeichnet: drei Seiten – SSS.", "Креслять відрізок і дві дуги: три сторони — SSS."], SWS: ["Eine Seite, der Winkel an ihrem Ende und die zweite Seite auf dem Schenkel: SWS.", "Сторона, кут при її кінці і друга сторона на стороні кута: SWS."], WSW: ["Eine Seite und an beiden Enden ein Winkel: WSW.", "Сторона і кути при обох її кінцях: WSW."], SsW: ["Seite, Winkel an einem Ende und ein Kreisbogen um das andere Ende; der Winkel liegt der längeren Seite gegenüber: SsW.", "Сторона, кут при одному кінці й дуга навколо іншого; кут проти довшої сторони: SsW."] }[satz] };
  }
  /* 4) Sachaufgabe SSS mit Maßstab 1 : 100 */
  const ORTE = [["Ein dreieckiges Beet", "Трикутна клумба", "das Beet", "клумбу", "alle Beete", "усі клумби", "des Beetes", "клумби"], ["Ein dreieckiger Spielplatz", "Трикутний майданчик", "den Spielplatz", "майданчик", "alle Spielplätze", "усі майданчики", "des Spielplatzes", "майданчика"], ["Ein dreieckiger Sandkasten", "Трикутна пісочниця", "den Sandkasten", "пісочницю", "alle Sandkästen", "усі пісочниці", "des Sandkastens", "пісочниці"], ["Eine dreieckige Terrasse", "Трикутна тераса", "die Terrasse", "терасу", "alle Terrassen", "усі тераси", "der Terrasse", "тераси"]];
  function beetDaten() { return RV.retry(() => { const AB = RV.int(6, 9), BC = RV.int(4, AB - 1), CA = RV.int(Math.max(BC, AB - BC + 2), AB - 1); if (CA <= BC && BC !== CA) return null; const r = GEO.sss(BC, CA, AB), g = Math.round(r.ga); if (g < 50 || g > 105) return null;
    const al = Math.round(r.al), be = 180 - Math.round(r.ga) - al; const v = [g, al, be, 90, 180 - g, g + 12].filter((x, i, A) => A.indexOf(x) === i); if (v.length < 6 || !RV.farApart(v, 6)) return null; return { AB, BC, CA, g, v, r, ort: RV.pick(ORTE) }; }); }
  /* 5) zwei Seiten und ein Winkel gegenüber der kürzeren Seite */
  function zweiDaten() { return RV.retry(() => { const b = RV.int(7, 9), a = RV.int(5, b - 1), al = RV.pick(RV.steps(30, 45, 5)), h = b * Math.sin(rad(al)); if (!(a > h + 0.5 && a < b - 0.3)) return null;
    const k = KG.kon(); k.seg("A", "C", b, 0).ang("A", "C", al, 1).arc("C", a).cut("B₁", "r:A", "k:C", 0).cut("B₂", "r:A", "k:C", 1).join("C", "B₁").join("C", "B₂"); const c1 = k.d("A", "B₁"), c2 = k.d("A", "B₂"); if (Math.abs(c1 - c2) < 1) return null; return { a, b, al, k, c1, c2 }; }); }
  /* 6) Zweistufige Konstruktion */
  const ZW = [[["Für ein Dachfenster soll eine dreieckige Glasscheibe ABC angefertigt werden. Ihre Grundseite AB ist genauso lang wie die Diagonale eines rechteckigen Fensterrahmens", "Для мансардного вікна треба виготовити трикутне скло ABC. Його основа AB така ж довга, як діагональ прямокутної віконної рами"], ["die Glasscheibe", "скло"], ["Glasscheibe", "скла"]], [["Für ein Segelboot soll ein dreieckiges Vorsegel ABC genäht werden. Seine Grundseite AB ist genauso lang wie die Diagonale eines rechteckigen Segellatten-Rahmens", "Для вітрильника треба пошити трикутний передній парус ABC. Його основа AB така ж довга, як діагональ прямокутної рами з рейок"], ["das Vorsegel", "парус"], ["Vorsegels", "паруса"]], [["Für ein Schulfest wird ein dreieckiger Wimpel ABC gebastelt. Seine Grundseite AB ist genauso lang wie die Diagonale einer rechteckigen Pappe", "Для шкільного свята роблять трикутний вимпел ABC. Його основа AB така ж довга, як діагональ прямокутного картону"], ["den Wimpel", "вимпел"], ["Wimpels", "вимпела"]]];
  function zweiStufenDaten() { return RV.retry(() => { const p = RV.int(4, 5), q = RV.int(5, 7), d = Math.hypot(p, q), x = RV.pick(RV.steps(45, 60, 5)), y = RV.pick(RV.steps(55, 75, 5)); if (x + y > 130 || x === y) return null; const r = GEO.wsw(d, x, y), a = RV.r1(r.a); const v = [a, RV.r1(r.b), RV.r1(a - 1.3), RV.r1(a + 1.1), RV.r1(a + 2.2), RV.r1(p + q - 2)]; if (!RV.farApart(v, 0.4)) return null; return { p, q, d, x, y, r, a, v, ctx: RV.pick(ZW) }; }); }

  /* =====================================================================
     ABSCHLUSSTEST: 20 Fragen in sechs Blöcken wie die Klassenarbeit, bei jedem Start neue Zahlen
     ===================================================================== */
  const mc = (q, it, extra) => Object.assign({ t: "mc", q, o: it.o, e: it.e }, extra || {});
  const TG = [
    () => mc(["Gib an, bei welcher Angabe ein Dreieck ABC bis auf Kongruenz eindeutig festgelegt ist.", "Вкажи, за яких даних трикутник ABC визначений однозначно (з точністю до рівності)."], eindeutigItem(), { blk: 1 }),
    () => mc(["Gib an, welche Aussage über kongruente Dreiecke richtig ist.", "Вкажи, яке твердження про рівні трикутники правильне."], aussageItem()),
    () => RV.pick([
      { t: "tf", q: ["Stimmen zwei Dreiecke in allen drei Winkeln überein, dann sind sie kongruent.", "Якщо в двох трикутниках рівні всі три кути, то вони рівні."], a: false, e: ["Falsch: Drei Winkel (WWW) legen nur die Form fest, nicht die Größe.", "Неправильно: три кути (WWW) задають лише форму, а не розмір."] },
      { t: "tf", q: ["Bei SsW muss der gegebene Winkel der längeren Seite gegenüberliegen.", "При SsW даний кут має лежати проти довшої сторони."], a: true, e: ["Richtig. Liegt er der kürzeren Seite gegenüber, kann es zwei Dreiecke geben.", "Правильно. Якщо проти коротшої — може бути два трикутники."] },
      { t: "tf", q: ["Kongruente Dreiecke haben auch den gleichen Flächeninhalt.", "Рівні трикутники мають і однакову площу."], a: true, e: ["Richtig. Sie passen genau aufeinander.", "Правильно. Вони точно накладаються."] },
      { t: "tf", q: ["Zwei Dreiecke mit gleichem Flächeninhalt sind immer kongruent.", "Два трикутники з однаковою площею завжди рівні."], a: false, e: ["Falsch. Gleich groß heißt nicht gleich geformt.", "Неправильно. Однакова площа — не однакова форма."] }]),
    () => { const it = paarItem(RV.pick(["SSS", "SWS"])); return mc(it.q, it, { blk: 2, q: [`Müssen die Dreiecke kongruent sein? ${it.q[0]}`, `Чи обов’язково трикутники рівні? ${it.q[1]}`] }); },
    () => { const it = paarItem(RV.pick(["WSW", "SsW", "nn"])); return mc(it.q, it, { q: [`Müssen die Dreiecke kongruent sein? ${it.q[0]}`, `Чи обов’язково трикутники рівні? ${it.q[1]}`] }); },
    () => { const it = wwwItem(); return mc(it.q, it); },
    () => { const it = filmItem(RV.pick(["SSS", "SWS"])); return mc(["Der Filmstreifen zeigt Bild für Bild, wie ein Dreieck konstruiert wird. Mit welchem Kongruenzsatz wurde konstruiert?", "Кінострічка показує кадр за кадром побудову трикутника. За якою ознакою будували?"], it, { blk: 3, film: it.film }); },
    () => { const it = filmItem(RV.pick(["WSW", "SsW"])); return mc(["Der Filmstreifen zeigt eine weitere Konstruktion. Welcher Kongruenzsatz wurde benutzt?", "Кінострічка показує ще одну побудову. Яку ознаку використано?"], it, { film: it.film }); },
    () => { const s = RV.pick([10, 20, 50, 100]), x = RV.pick(RV.steps(2, 9, 0.5)) * s; return { t: "num", blk: 4, q: [`Maßstab „1 cm für ${s} m“. Eine Strecke ist in Wirklichkeit ${z(x)} m lang. Wie lang ist sie in der Zeichnung?`, `Масштаб «1 см за ${s} м». Відрізок у дійсності ${z(x)} м. Яка довжина на кресленні?`], a: x / s, tol: 0.05, u: B("cm", "см"), e: [`${z(x)} m : ${s} = ${z(x / s)} cm.`, `${z(x)} м : ${s} = ${z(x / s)} см.`] }; },
    () => { const s = RV.pick([10, 20, 25, 50]), x = RV.pick(RV.steps(2.5, 8.5, 0.1)); return { t: "num", q: [`Maßstab „1 cm für ${s} m“. In deiner Zeichnung misst du ${z(x, 1)} cm. Wie lang ist die Strecke in Wirklichkeit?`, `Масштаб «1 см за ${s} м». На кресленні ти вимірюєш ${z(x, 1)} см. Яка справжня довжина?`], a: Math.round(x * s * 10) / 10, tol: 0.5, u: B("m", "м"), e: [`${z(x, 1)} cm · ${s} = ${z(x * s)} m.`, `${z(x, 1)} см · ${s} = ${z(x * s)} м.`] }; },
    () => { const d = beetDaten(); return { t: "mc", q: [`${d.ort[0]} ABC hat die Seiten AB = ${d.AB} m, BC = ${d.BC} m und CA = ${d.CA} m. Welcher Kongruenzsatz zeigt, dass alle Dreiecke mit diesen Maßen gleich geformt und gleich groß sind?`, `${d.ort[1]} ABC має сторони AB = ${d.AB} м, BC = ${d.BC} м і CA = ${d.CA} м. Яка ознака показує, що всі трикутники з такими розмірами однакові?`], o: [SATZ6.SSS, SATZ6.keinP, SATZ6.SWS, SATZ6.WSW, SATZ6.SsW, SATZ6.WWW], e: ["Drei Seiten sind gegeben: SSS.", "Дано три сторони: SSS."] }; },
    () => { const d = beetDaten(); return { t: "num", q: [`${d.ort[0]} ABC: AB = ${d.AB} m, BC = ${d.BC} m, CA = ${d.CA} m. Konstruiere im Maßstab 1 : 100 und miss den größten Winkel (bei C).`, `${d.ort[1]} ABC: AB = ${d.AB} м, BC = ${d.BC} м, CA = ${d.CA} м. Побудуй у масштабі 1 : 100 і виміряй найбільший кут (при C).`], a: d.g, tol: 2.5, u: "°", fig: plan(d.r.k, [["A", "B", d.AB + " m", "g"], ["B", "C", d.BC + " m", "g"], ["A", "C", d.CA + " m", "g"]], [["C", "A", "B", "?", "q"]]), e: [`1 m ≙ 1 cm. Strecke AB = ${d.AB} cm, Bögen ${d.CA} cm um A und ${d.BC} cm um B. Winkel bei C ≈ ${d.g}°.`, `1 м ≙ 1 см. AB = ${d.AB} см, дуги ${d.CA} см навколо A і ${d.BC} см навколо B. Кут при C ≈ ${d.g}°.`] }; },
    () => { const al = RV.pick(RV.steps(25, 95, 5)), be = RV.pick(RV.steps(25, 150 - al, 5)), g = 180 - al - be; return { t: "num", q: [`In einem Dreieck ist α = ${al}° und β = ${be}°. Wie groß ist γ?`, `У трикутнику α = ${al}° і β = ${be}°. Чому дорівнює γ?`], a: g, tol: 0.5, u: "°", e: [`γ = 180° − ${al}° − ${be}° = ${g}°.`, `γ = 180° − ${al}° − ${be}° = ${g}°.`] }; },
    () => { const d = zweiDaten(); return { t: "mc", blk: 5, q: [`Von einem Dreieck ABC kennt man b = AC = ${d.b} cm, a = BC = ${d.a} cm und α = ${d.al}°. Wie viele verschiedene Dreiecke gibt es?`, `Про трикутник ABC відомо: b = AC = ${d.b} см, a = BC = ${d.a} см і α = ${d.al}°. Скільки різних трикутників існує?`], o: [["genau zwei", "рівно два"], ["genau eins", "рівно один"], ["keins", "жодного"], ["unendlich viele", "безліч"]], e: [`α liegt der kürzeren Seite a gegenüber. Der Bogen um C mit ${d.a} cm schneidet den freien Schenkel zweimal.`, `α лежить проти коротшої сторони a. Дуга навколо C радіусом ${d.a} см перетинає сторону кута двічі.`] }; },
    () => { const d = zweiDaten(); return { t: "num", q: [`b = AC = ${d.b} cm, a = BC = ${d.a} cm, α = ${d.al}°. Konstruiere beide Dreiecke und miss die längere der beiden möglichen Seiten c = AB.`, `b = AC = ${d.b} см, a = BC = ${d.a} см, α = ${d.al}°. Побудуй обидва трикутники й виміряй довшу з двох можливих сторін c = AB.`], a: RV.r1(Math.max(d.c1, d.c2)), tol: 0.25, u: B("cm", "см"), e: [`Die beiden Schnittpunkte liegen bei c ≈ ${z(RV.r1(Math.min(d.c1, d.c2)), 1)} cm und c ≈ ${z(RV.r1(Math.max(d.c1, d.c2)), 1)} cm.`, `Дві точки перетину: c ≈ ${z(RV.r1(Math.min(d.c1, d.c2)), 1)} см і c ≈ ${z(RV.r1(Math.max(d.c1, d.c2)), 1)} см.`] }; },
    () => { const d = zweiDaten(); return { t: "num", q: [`b = AC = ${d.b} cm, a = BC = ${d.a} cm, α = ${d.al}°. Miss die kürzere der beiden möglichen Seiten c = AB.`, `b = AC = ${d.b} см, a = BC = ${d.a} см, α = ${d.al}°. Виміряй коротшу з двох можливих сторін c = AB.`], a: RV.r1(Math.min(d.c1, d.c2)), tol: 0.25, u: B("cm", "см"), fig: KG.svgKon(d.k, { rand: 0.8, sc: 22 }), e: [`Zweiter Schnittpunkt: c ≈ ${z(RV.r1(Math.min(d.c1, d.c2)), 1)} cm.`, `Друга точка перетину: c ≈ ${z(RV.r1(Math.min(d.c1, d.c2)), 1)} см.`] }; },
    () => { const p = RV.int(3, 6), q = RV.int(4, 8), d = Math.hypot(p, q); return { t: "num", blk: 6, q: [`Ein Rechteck hat die Seiten ${p} cm und ${q} cm. Konstruiere das rechtwinklige Teildreieck (SWS) und miss die Diagonale.`, `Прямокутник має сторони ${p} см і ${q} см. Побудуй прямокутний трикутник (SWS) і виміряй діагональ.`], a: RV.r1(d), tol: 0.25, u: B("cm", "см"), e: [`Zwei Seiten mit dem rechten Winkel dazwischen: SWS. Diagonale ≈ ${z(RV.r1(d), 1)} cm.`, `Дві сторони з прямим кутом між ними: SWS. Діагональ ≈ ${z(RV.r1(d), 1)} см.`] }; },
    () => { const d = zweiStufenDaten(); return { t: "num", q: [`${d.ctx[0][0]} mit den Seitenlängen ${d.p} cm und ${d.q} cm. Die Winkel an der Grundseite betragen α = ${d.x}° und β = ${d.y}°. Konstruiere und miss die Seite a = BC.`, `${d.ctx[0][1]} зі сторонами ${d.p} см і ${d.q} см. Кути при основі α = ${d.x}° і β = ${d.y}°. Побудуй і виміряй сторону a = BC.`], a: d.a, tol: 0.3, u: B("cm", "см"), e: [`Diagonale ≈ ${z(RV.r1(d.d), 1)} cm (SWS), dann WSW mit α und β: a ≈ ${z(d.a, 1)} cm.`, `Діагональ ≈ ${z(RV.r1(d.d), 1)} см (SWS), потім WSW з α і β: a ≈ ${z(d.a, 1)} см.`] }; },
    () => ({ t: "mc", q: ["Eine Grundseite wird als Diagonale eines Rechtecks konstruiert, danach das Dreieck mit den beiden Winkeln an der Grundseite. Welche Kongruenzsätze werden benutzt?", "Основу будують як діагональ прямокутника, потім трикутник з двома кутами при основі. Які ознаки використано?"], o: [["1. Teilkonstruktion: SWS · Dreieck ABC: WSW", "1-ша побудова: SWS · трикутник ABC: WSW"], ["1. Teilkonstruktion: SWS · Dreieck ABC: SWS", "1-ша побудова: SWS · трикутник ABC: SWS"], ["1. Teilkonstruktion: SSS · Dreieck ABC: SsW", "1-ша побудова: SSS · трикутник ABC: SsW"], ["1. Teilkonstruktion: SsW · Dreieck ABC: SSS", "1-ша побудова: SsW · трикутник ABC: SSS"], ["1. Teilkonstruktion: SSS · Dreieck ABC: WSW", "1-ша побудова: SSS · трикутник ABC: WSW"], ["1. Teilkonstruktion: WSW · Dreieck ABC: SWS", "1-ша побудова: WSW · трикутник ABC: SWS"]], e: ["Rechteckseiten mit rechtem Winkel dazwischen: SWS. Grundseite mit zwei anliegenden Winkeln: WSW.", "Сторони прямокутника з прямим кутом: SWS. Основа з двома прилеглими кутами: WSW."] }),
    () => { const g = RV.pick(RV.steps(30, 120, 10)), b = (180 - g) / 2; return { t: "num", q: [`Ein gleichschenkliges Dreieck hat an der Spitze γ = ${g}°. Wie groß ist ein Basiswinkel?`, `Рівнобедрений трикутник має при вершині γ = ${g}°. Чому дорівнює кут при основі?`], a: b, tol: 0.5, u: "°", e: [`(180° − ${g}°) : 2 = ${z(b)}°.`, `(180° − ${g}°) : 2 = ${z(b)}°.`] }; }
  ];
  const BLK = { 1: ["Kongruenzsätze anwenden", "Застосування ознак"], 2: ["Kongruente Dreiecke erkennen", "Розпізнавання рівних трикутників"], 3: ["Der Konstruktionsfilm", "Фільм побудови"], 4: ["Maßstab und Konstruktion aus drei Seiten", "Масштаб і побудова за трьома сторонами"], 5: ["Zwei Seiten und ein Winkel", "Дві сторони і кут"], 6: ["Zweistufige Konstruktion", "Двоетапна побудова"] };

  let TEST = [], tPts = 0;
  const TYP = { mc: ["Auswahl", "Вибір"], tf: ["Richtig oder falsch?", "Правильно чи ні?"], num: ["Konstruieren oder rechnen", "Побудувати або обчислити"] };
  function regenTest() { TEST = TG.map((g) => g()); tPts = 0; }
  KG.regenTest = regenTest; KG.testData = () => TEST;
  function parseNum(s) { s = String(s).replace(/\s/g, "").replace(",", ".").replace(/[^0-9.\-]/g, ""); const v = parseFloat(s); return isNaN(v) ? null : v; }
  function testHtml() {
    if (!TEST.length) regenTest();
    let h = `<div class="nv-lede">${B("<b>Abschlusstest.</b> 20 Fragen in sechs Blöcken – in derselben Reihenfolge wie die Klassenarbeit: Kongruenzsätze anwenden, kongruente Dreiecke erkennen, Konstruktionsfilm, Konstruktion aus drei Seiten, zwei Seiten und ein Winkel, zweistufige Konstruktion. Bei jedem Start gibt es neue Zahlen. Bei Konstruktionsfragen zeichnest du in dein Heft und gibst den gemessenen Wert ein – kleine Messabweichungen werden akzeptiert. Für jede richtige Antwort beim ersten Versuch gibt es einen Punkt.", "<b>Підсумковий тест.</b> 20 питань у шести блоках — у тому ж порядку, що й контрольна: застосування ознак, розпізнавання рівних трикутників, фільм побудови, побудова за трьома сторонами, дві сторони і кут, двоетапна побудова. Щоразу нові числа. У завданнях на побудову кресли в зошиті й вводь виміряне значення — невеликі похибки допускаються. За кожну правильну відповідь з першої спроби — один бал.")}</div>`;
    TEST.forEach((q, i) => {
      if (q.blk) h += `<h3 class="kgt-blk">${B("Block", "Блок")} ${q.blk} · ${T(BLK[q.blk])}</h3>`;
      h += `<div class="kgt-card" data-t="${i}"><div class="kgt-head"><span class="kgt-typ">${T(TYP[q.t])}</span><span class="kgt-nr">${B("Frage", "Питання")} ${i + 1}</span></div>${q.film || ""}${q.fig ? `<div class="kgt-fig">${q.fig}</div>` : ""}<p class="kgt-q">${L(q.q)}</p>`;
      if (q.t === "mc") { if (!q.ord) q.ord = RV.shuf(q.o.map((_, k) => k)); h += `<div class="kg-opts">${q.ord.map((k) => `<button class="kg-opt kgt-o" type="button" data-k="${k}">${L(q.o[k])}</button>`).join("")}</div>`; }
      if (q.t === "tf") h += `<div class="kg-opts kgt-row"><button class="kg-opt kgt-o" type="button" data-k="1">${B("richtig", "правильно")}</button><button class="kg-opt kgt-o" type="button" data-k="0">${B("falsch", "неправильно")}</button></div>`;
      if (q.t === "num") h += `<div class="kg-btnrow"><input class="kg-input kgt-in" inputmode="decimal" autocomplete="off" aria-label="${B("Antwort", "Відповідь")}"> <span>${q.u}</span><button class="kg-btn kgt-chk" type="button">${B("Prüfen", "Перевірити")}</button><button class="kg-btn kgt-show" type="button">${B("Lösung zeigen", "Показати розв’язок")}</button></div>`;
      h += `<div class="kg-fb"></div></div>`;
    });
    h += `<div class="kgt-score"><span id="kgt-score">${tPts} ${B("von", "з")} ${TEST.length} ${B("Punkten", "балів")}</span><button class="kg-btn" type="button" id="kgt-reset">${B("Test neu starten", "Почати тест заново")}</button></div>`;
    return h;
  }
  function testAnswer(card, ok, msg) {
    const i = +card.dataset.t, q = TEST[i], fb = card.querySelector(".kg-fb");
    if (!q.done) { q.done = 1; if (ok) { tPts++; const s = $("kgt-score"); if (s) s.textContent = `${tPts} ${B("von", "з")} ${TEST.length} ${B("Punkten", "балів")}`; } }
    card.classList.toggle("ok", ok); card.classList.toggle("no", !ok);
    fb.className = "kg-fb " + (ok ? "ok" : "no"); fb.innerHTML = msg;
  }

  /* =====================================================================
     ÜBUNGSKLASSENARBEIT – Aufbau wie Klassenarbeit Nr. 2 (7C): 6 Aufgaben, 30 Punkte, 45 Minuten
     Aufgabe 1 (AFB I, 4 P) · 2 (AFB I, 6 P) · 3 (AFB II, 2 P) · 4 (AFB II, 7 P) · 5 (AFB II, 6 P) · 6 (AFB III, 5 P)
     Auswahlaufgaben mit sechs Antworten (A–F). Konstruktionen: Selbstkontrolle mit Bewertungsraster.
     ===================================================================== */
  const ok6 = (t) => { if (!t) return null; if (t.o) { const seen = {}; for (const o of t.o) { const k = T(o).replace(/\s/g, ""); if (seen[k]) return null; seen[k] = 1; } } return t; };
  function bauArbeit() {
    const A = [];
    const M = (id, pts, q, it, extra) => A.push(Object.assign({ id, pts, kind: "mc", q, o: it.o, fb: it.fb, e: it.e }, extra || {}));
    const R = (id, pts, q, krit, extra) => A.push(Object.assign({ id, pts, kind: "rub", q, krit }, extra || {}));
    /* Aufgabe 1 */
    M("1a", 2, ["Gib an, bei welcher der folgenden Angaben ein Dreieck ABC bis auf Kongruenz eindeutig festgelegt ist.", "Вкажи, за яких із наведених даних трикутник ABC визначений однозначно (з точністю до рівності)."], RV.retry(() => ok6(eindeutigItem())));
    M("1b", 2, ["Gib an, welche der folgenden Aussagen über kongruente Dreiecke richtig ist.", "Вкажи, яке з тверджень про рівні трикутники правильне."], aussageItem());
    /* Aufgabe 2 */
    const p1 = paarItem(RV.pick(["SSS", "SWS"])), p2 = paarItem(RV.pick(["WSW", "SsW", "nn"])), p3 = wwwItem();
    M("2a", 2, p1.q, p1); M("2b", 2, p2.q, p2); M("2c", 2, p3.q, p3);
    /* Aufgabe 3 */
    const f = filmItem(); M("3", 2, ["Der Filmstreifen zeigt Bild für Bild, wie ein Dreieck ABC konstruiert wird. Gib an, mit Hilfe welches Kongruenzsatzes die Konstruktion durchgeführt wurde.", "Кінострічка кадр за кадром показує побудову трикутника ABC. Вкажи, за якою ознакою виконано побудову."], f, { film: f.film });
    /* Aufgabe 4 */
    const d = beetDaten(), o = d.ort;
    R("4a", 4, [`Konstruiere ${o[2]} im Maßstab 1 : 100 (1 cm in der Zeichnung entspricht 1 m in der Wirklichkeit). Fertige zuerst eine Planfigur an.`, `Побудуй ${o[3]} в масштабі 1 : 100 (1 см на кресленні відповідає 1 м). Спочатку зроби планову фігуру.`],
      [[1, ["Planfigur mit Beschriftung und den gegebenen Maßen", "Планова фігура з позначеннями й даними"]], [1, [`Strecke AB = ${d.AB} cm genau gezeichnet`, `Відрізок AB = ${d.AB} см накреслено точно`]], [1, [`Kreisbögen mit ${d.CA} cm um A und ${d.BC} cm um B`, `Дуги ${d.CA} см навколо A і ${d.BC} см навколо B`]], [1, ["Punkt C als Schnittpunkt, Dreieck verbunden und beschriftet, Konstruktionslinien sichtbar", "Точка C як перетин, трикутник з’єднано й позначено, лінії побудови видно"]]],
      { los: KG.filmHtml(d.r.k, { sc: 20 }) });
    M("4b", 1, [`Wähle den Kongruenzsatz, der zeigt, dass ${o[4]} mit diesen Maßen gleich geformt und gleich groß sind.`, `Обери ознаку, яка показує, що ${o[5]} з такими розмірами однакові за формою і розміром.`], { o: [SATZ6.SSS, SATZ6.keinP, SATZ6.SWS, SATZ6.WSW, SATZ6.SsW, SATZ6.WWW], fb: ["", SATZ6FB.keinP, SATZ6FB.SWS, SATZ6FB.WSW, SATZ6FB.SsW, SATZ6FB.WWW], e: ["Alle drei Seiten sind gegeben: SSS.", "Дано всі три сторони: SSS."] });
    const v4 = d.v.slice(0, 6), fb4 = { [d.v[1]]: ["Das ist der Winkel bei A.", "Це кут при A."], [d.v[2]]: ["Das ist der Winkel bei B.", "Це кут при B."], 90: ["Das Dreieck ist nicht rechtwinklig – miss nach.", "Трикутник не прямокутний — виміряй ще раз."], [180 - d.g]: ["Falsche Skala am Geodreieck: Das ist der Nebenwinkel.", "Не та шкала на косинці: це суміжний кут."], [d.g + 12]: ["Zu ungenau – miss noch einmal sorgfältig.", "Неточно — виміряй ще раз уважно."] };
    M("4c", 2, [`Miss den größten Winkel ${o[6]} (bei C) und wähle die passende Größe.`, `Виміряй найбільший кут ${o[7]} (при C) і обери відповідну величину.`], { o: v4.map((x) => [x + "°", x + "°"]), fb: [""].concat(v4.slice(1).map((x) => fb4[x] || ["Zu ungenau.", "Неточно."])), e: [`Winkel bei C ≈ ${d.g}°. Er liegt der längsten Seite AB gegenüber.`, `Кут при C ≈ ${d.g}°. Він лежить проти найдовшої сторони AB.`] }, { sort: true });
    A[A.length - 3].kopf = [`${o[0]} ABC soll angelegt werden. Es gilt: AB = ${d.AB} m, BC = ${d.BC} m und CA = ${d.CA} m.`, `${o[1]} ABC має бути облаштована. Відомо: AB = ${d.AB} м, BC = ${d.BC} м і CA = ${d.CA} м.`];
    /* Aufgabe 5 */
    const z5 = zweiDaten();
    R("5a", 6, ["Konstruiere alle Dreiecke ABC, die diese Angaben erfüllen. Fertige zuerst eine Planfigur an.", "Побудуй усі трикутники ABC, що задовольняють ці дані. Спочатку зроби планову фігуру."],
      [[1, ["Planfigur mit den gegebenen Stücken", "Планова фігура з даними елементами"]], [1, [`Seite b = AC = ${z5.b} cm und Winkel α = ${z5.al}° bei A richtig angetragen, freier Schenkel lang genug`, `Сторону b = AC = ${z5.b} см і кут α = ${z5.al}° при A відкладено правильно, сторона кута достатньо довга`]], [1, [`Kreisbogen um C mit a = ${z5.a} cm`, `Дуга навколо C радіусом a = ${z5.a} см`]], [2, ["Beide Schnittpunkte B₁ und B₂ gefunden", "Знайдено обидві точки перетину B₁ і B₂"]], [1, [`Beide Dreiecke AB₁C und AB₂C gezeichnet und beschriftet (AB₁ ≈ ${z(RV.r1(Math.max(z5.c1, z5.c2)), 1)} cm, AB₂ ≈ ${z(RV.r1(Math.min(z5.c1, z5.c2)), 1)} cm)`, `Обидва трикутники AB₁C і AB₂C накреслено й позначено (AB₁ ≈ ${z(RV.r1(Math.max(z5.c1, z5.c2)), 1)} см, AB₂ ≈ ${z(RV.r1(Math.min(z5.c1, z5.c2)), 1)} см)`]]],
      { kopf: [`Von einem Dreieck ABC kennt man: b = AC = ${z5.b} cm, a = BC = ${z5.a} cm und α = ${z5.al}°.`, `Про трикутник ABC відомо: b = AC = ${z5.b} см, a = BC = ${z5.a} см і α = ${z5.al}°.`], los: KG.filmHtml(z5.k, { sc: 18 }), hinweis: ["Der Winkel α liegt der kürzeren Seite a gegenüber. Deshalb schneidet der Bogen den Schenkel zweimal: Es gibt zwei Dreiecke.", "Кут α лежить проти коротшої сторони a. Тому дуга перетинає сторону кута двічі: є два трикутники."] });
    /* Aufgabe 6 */
    const s6 = zweiStufenDaten(), c6 = s6.ctx;
    const k6 = KG.kon(); k6.seg("P", "Q", s6.q, 0).ang("P", "Q", 90, 1).mark("P", s6.p, "R").join("Q", "R").meas("Q", "R");
    R("6a", 1, ["Fertige eine Planskizze an.", "Зроби планову скіцу."], [[1, ["Rechteck mit Diagonale und Dreieck ABC mit AB = Diagonale; α und β eingetragen", "Прямокутник з діагоналлю і трикутник ABC з AB = діагональ; позначено α і β"]]],
      { kopf: [`${c6[0][0]} mit den Seitenlängen ${s6.p} cm und ${s6.q} cm (Maße der Zeichnung). Die Winkel an der Grundseite betragen α = ${s6.x}° und β = ${s6.y}°.`, `${c6[0][1]} зі сторонами ${s6.p} см і ${s6.q} см (розміри креслення). Кути при основі α = ${s6.x}° і β = ${s6.y}°.`] });
    R("6b", 2, [`Konstruiere ${c6[1][0]} ABC.`, `Побудуй ${c6[1][1]} ABC.`], [[1, [`Diagonale des Rahmens konstruiert (rechter Winkel, ${s6.p} cm und ${s6.q} cm): ≈ ${z(RV.r1(s6.d), 1)} cm`, `Побудовано діагональ (прямий кут, ${s6.p} см і ${s6.q} см): ≈ ${z(RV.r1(s6.d), 1)} см`]], [1, [`Dreieck ABC mit AB = Diagonale, α = ${s6.x}°, β = ${s6.y}°, beschriftet`, `Трикутник ABC з AB = діагональ, α = ${s6.x}°, β = ${s6.y}°, позначено`]]],
      { los: KG.filmHtml(k6, { sc: 18, max: 4 }) + KG.filmHtml(s6.r.k, { sc: 18, max: 4 }) });
    M("6c", 1, ["Wähle die Kongruenzsätze, die du bei der Konstruktion verwendet hast (Diagonale des Rahmens und Dreieck ABC).", "Обери ознаки, які ти використав у побудові (діагональ рами і трикутник ABC)."], { o: [["1. Teilkonstruktion: SWS · Dreieck ABC: WSW", "1-ша побудова: SWS · трикутник ABC: WSW"], ["1. Teilkonstruktion: SWS · Dreieck ABC: SWS", "1-ша побудова: SWS · трикутник ABC: SWS"], ["1. Teilkonstruktion: SSS · Dreieck ABC: SsW", "1-ша побудова: SSS · трикутник ABC: SsW"], ["1. Teilkonstruktion: SsW · Dreieck ABC: SSS", "1-ша побудова: SsW · трикутник ABC: SSS"], ["1. Teilkonstruktion: SSS · Dreieck ABC: WSW", "1-ша побудова: SSS · трикутник ABC: WSW"], ["1. Teilkonstruktion: WSW · Dreieck ABC: SWS", "1-ша побудова: WSW · трикутник ABC: SWS"]], fb: ["", ["Beim Dreieck ABC sind eine Seite und zwei Winkel gegeben.", "Для трикутника ABC дано сторону і два кути."], ["Im Rahmen sind zwei Seiten mit dem rechten Winkel gegeben, keine drei Seiten.", "У рамі дано дві сторони з прямим кутом, а не три сторони."], ["Im Rahmen liegt der rechte Winkel zwischen den Seiten.", "У рамі прямий кут лежить між сторонами."], ["Die Diagonale kennst du vorher nicht – die dritte Seite fehlt für SSS.", "Діагональ спочатку невідома — для SSS бракує третьої сторони."], ["Vertauscht: zuerst SWS, dann WSW.", "Переплутано: спочатку SWS, потім WSW."]], e: ["Rechteckseiten mit dem rechten Winkel dazwischen: SWS. Grundseite mit zwei anliegenden Winkeln: WSW.", "Сторони прямокутника з прямим кутом між ними: SWS. Основа з двома прилеглими кутами: WSW."] });
    const v6 = s6.v.slice(), fb6 = [["", ""], ["Das ist die Seite b = AC.", "Це сторона b = AC."], ["Zu ungenau – prüfe Diagonale und Winkel.", "Неточно — перевір діагональ і кути."], ["Zu ungenau – prüfe Diagonale und Winkel.", "Неточно — перевір діагональ і кути."], ["Die Winkel wurden vermutlich vertauscht oder falsch abgelesen.", "Імовірно, кути переплутано або неправильно зчитано."], [`Als Grundseite wurde nicht die Diagonale, sondern ${s6.p} + ${s6.q} − 2 cm genommen – Diagonale prüfen.`, `За основу взято не діагональ — перевір діагональ.`]];
    M("6d", 1, [`Miss die Länge der Seite a ${c6[2][0]} und wähle die passende Länge.`, `Виміряй довжину сторони a ${c6[2][1]} і обери відповідну.`], { o: v6.map((x) => [z(x, 1) + " cm", z(x, 1) + " см"]), fb: fb6, e: [`AB ≈ ${z(RV.r1(s6.d), 1)} cm, a = BC ≈ ${z(s6.a, 1)} cm.`, `AB ≈ ${z(RV.r1(s6.d), 1)} см, a = BC ≈ ${z(s6.a, 1)} см.`] }, { sort: true });
    return A;
  }
  const AUFG = [{ n: 1, t: ["Kongruenzsätze anwenden", "Застосування ознак рівності"], afb: 1, p: 4, min: 2, ids: ["1a", "1b"], hint: ["Wähle jeweils genau eine Antwort.", "Обери по одній відповіді."] }, { n: 2, t: ["Kongruente Dreiecke erkennen", "Розпізнавання рівних трикутників"], afb: 1, p: 6, min: 4, ids: ["2a", "2b", "2c"], hint: ["Entscheide jeweils, ob die beiden Dreiecke kongruent sein müssen. Wähle gegebenenfalls den Kongruenzsatz.", "Виріши, чи обов’язково трикутники рівні. За потреби обери ознаку."] }, { n: 3, t: ["Der Konstruktionsfilm", "Фільм побудови"], afb: 2, p: 2, min: 4, ids: ["3"] }, { n: 4, t: ["Konstruktion aus drei Seiten", "Побудова за трьома сторонами"], afb: 2, p: 7, min: 8, ids: ["4a", "4b", "4c"] }, { n: 5, t: ["Dreieck aus zwei Seiten und einem Winkel", "Трикутник за двома сторонами і кутом"], afb: 2, p: 6, min: 7, ids: ["5a"] }, { n: 6, t: ["Zweistufige Konstruktion", "Двоетапна побудова"], afb: 3, p: 5, min: 14, ids: ["6a", "6b", "6c", "6d"] }];
  let AT = [], ORD = {}, ANS = {}, RUB = {}, DONE = false;
  function regenArbeit() { AT = RV.retry(() => { try { return bauArbeit(); } catch (e) { return null; } }); ORD = {}; AT.forEach((t) => { if (t.kind === "mc") ORD[t.id] = t.sort ? t.o.map((_, i) => i).sort((a, b) => parseFloat(T(t.o[a]).replace(",", ".")) - parseFloat(T(t.o[b]).replace(",", "."))) : RV.shuf(t.o.map((_, i) => i)); }); ANS = {}; RUB = {}; DONE = false; }
  KG.regenArbeit = regenArbeit; KG.arbeitData = () => AT;
  const BAND = { 1: ["afb1", "●", "AFB I"], 2: ["afb2", "◆", "AFB II"], 3: ["afb3", "▲", "AFB III"] };
  function note(p) { const G = [[89, 1, ["sehr gut", "відмінно"]], [76, 2, ["gut", "добре"]], [60, 3, ["befriedigend", "задовільно"]], [45, 4, ["ausreichend", "достатньо"]], [20, 5, ["mangelhaft", "незадовільно"]], [0, 6, ["ungenügend", "дуже погано"]]]; for (const g of G) if (p >= g[0]) return g; }
  const byId = (id) => AT.find((t) => t.id === id);
  function arbeitHtml() {
    if (!AT.length) regenArbeit();
    let h = `<div class="ka-kopf"><span>Gymnasium Walsrode</span><span>${B("Mathematik – 7C", "Математика – 7C")}</span><span>Eri, ${B("Dezember", "грудень")} 2026</span></div>
      <h2 class="ka-titel">${B("Übungsklassenarbeit Nr. 2", "Тренувальна контрольна № 2")}</h2>
      <p class="ka-thema">${B("Thema: Kongruenz von Dreiecken und Dreieckskonstruktionen · Arbeitszeit 45 min · 30 Punkte", "Тема: рівність трикутників і побудова трикутників · час 45 хв · 30 балів")}</p>
      <div class="nv-box"><p><b>${B("Hinweise", "Вказівки")}</b></p><ul class="ka-hinw"><li>${B("Hilfsmittel: Geodreieck, Zirkel, Bleistift, Radiergummi. Konstruiere sauber, lasse alle Konstruktionslinien sichtbar und beschrifte die Eckpunkte.", "Засоби: косинець, циркуль, олівець, гумка. Будуй акуратно, залишай усі лінії побудови й позначай вершини.")}</li><li>${B("Konstruktionen zeichnest du in dein Heft. Nach der Abgabe vergleichst du mit der Musterlösung und bewertest dich mit dem Bewertungsraster selbst – in der echten Arbeit bewertet deine Lehrkraft.", "Побудови виконуй у зошиті. Після здачі порівняй зі зразком і оціни себе за критеріями — у справжній роботі оцінює вчитель.")}</li><li>${B("Auswahlaufgaben: genau eine Antwort (A bis F). Nur die richtige Antwort gibt die volle Punktzahl.", "Завдання з вибором: рівно одна відповідь (A–F). Лише правильна дає повний бал.")}</li><li>${B("Mit „Neue Arbeit“ bekommst du neue Zahlen – der Aufbau bleibt wie in der Klassenarbeit.", "«Нова робота» дає нові числа — структура як у контрольній.")}</li></ul></div>
      <div class="nv-table-wrap"><table class="nv-table ka-ptab"><tr><th>${B("Aufgabe", "Завдання")}</th>${AUFG.map((a) => `<th>${a.n}</th>`).join("")}<th>${B("Summe", "Разом")}</th></tr><tr><td>${B("max. Punkte", "макс. бали")}</td>${AUFG.map((a) => `<td>${a.p}</td>`).join("")}<td>30</td></tr><tr><td>${B("erreicht", "отримано")}</td>${AUFG.map((a) => `<td id="ua-p${a.n}"></td>`).join("")}<td id="ua-psum"></td></tr></table></div>`;
    AUFG.forEach((a) => {
      const b = BAND[a.afb], first = byId(a.ids[0]);
      h += `<div class="ka-task" id="ua-a${a.n}"><div class="ka-band ${b[0]}"><span>${b[1]} ${B("Aufgabe", "Завдання")} ${a.n} – ${T(a.t)}</span><span>${b[2]} · ${a.p} ${B("P", "б.")} · ${B("ca.", "≈")} ${a.min} ${B("min", "хв")}</span></div><div class="ka-body">${a.hint ? `<p class="kg-cap">${T(a.hint)}</p>` : ""}${first.kopf ? `<p class="ka-kopftext">${L(first.kopf)}</p>` : ""}`;
      a.ids.forEach((id) => {
        const t = byId(id), lab = id.length > 1 ? id.slice(1) + ") " : "";
        h += `<div class="ka-teil-aufg" id="ua-${id}"><p class="ka-q"><b>${lab}</b>${L(t.q)} <span class="ka-pkt">[${id} · ${t.pts} ${B("P", "б.")}${t.kind === "rub" ? " · " + B("Konstruktion im Heft", "побудова в зошиті") : ""}]</span></p>${t.film || ""}`;
        if (t.kind === "mc") { h += `<div class="ka-opts">` + ORD[id].map((k, j) => `<label class="ka-opt"><input type="radio" name="ua-${id}" value="${k}"${ANS[id] === k ? " checked" : ""}${DONE ? " disabled" : ""}><span class="ka-l">${"ABCDEF"[j]}</span><span>${L(t.o[k])}</span></label>`).join("") + `</div>`; }
        else h += `<div class="ka-zf">${B("Zeichenfläche: Konstruiere in deinem Heft.", "Місце для креслення: будуй у зошиті.")}</div><div class="ka-rub" id="rub-${id}" hidden><p><b>${B("Musterlösung", "Зразок розв’язання")}</b>${t.hinweis ? " – " + L(t.hinweis) : ""}</p>${t.los || ""}<p><b>${B("Bewertungsraster – kreuze an, was in deiner Zeichnung stimmt", "Критерії оцінювання — познач, що правильно в твоєму кресленні")}:</b></p>${t.krit.map((c, j) => `<label class="ka-krit"><input type="checkbox" data-rub="${id}" data-j="${j}"${(RUB[id] || {})[j] ? " checked" : ""}> <span>${L(c[1])}</span> <b>(${c[0]} P)</b></label>`).join("")}</div>`;
        h += `<div class="ka-fb" hidden></div></div>`;
      });
      h += `</div></div>`;
    });
    h += `<div class="ka-leiste"><span id="ua-prog"></span><button class="kg-btn" type="button" id="ua-abgabe">${B("Abgeben und auswerten", "Здати й перевірити")}</button><button class="kg-btn" type="button" id="ua-neu">${B("Neue Arbeit", "Нова робота")}</button></div><div id="ua-result" class="ka-result" hidden></div>`;
    return h;
  }
  function prog() { const e = $("ua-prog"); if (!e) return; const n = AT.filter((t) => t.kind === "mc").length; e.textContent = `${Object.keys(ANS).length} ${B("von", "з")} ${n} ${B("Auswahlaufgaben beantwortet", "завдань з вибором виконано")}`; }
  function punkte() {
    const P = {}; let sum = 0;
    AUFG.forEach((a) => { let p = 0; a.ids.forEach((id) => { const t = byId(id); if (t.kind === "mc") { if (ANS[id] === 0) p += t.pts; } else { const r = RUB[id] || {}; t.krit.forEach((c, j) => { if (r[j]) p += c[0]; }); } }); P[a.n] = p; sum += p; });
    return { P, sum };
  }
  function ergebnis() {
    const r = punkte(), res = $("ua-result"); if (!res) return;
    AUFG.forEach((a) => { const c = $("ua-p" + a.n); if (c) c.textContent = r.P[a.n]; }); $("ua-psum").textContent = r.sum;
    const pct = Math.round(r.sum / 30 * 1000) / 10, g = note(r.sum / 30 * 100), afb = { 1: 0, 2: 0, 3: 0 }; AUFG.forEach((a) => { afb[a.afb] += r.P[a.n]; });
    res.hidden = false;
    res.innerHTML = `<h3>${B("Auswertung", "Результат")}</h3><div class="nv-table-wrap"><table class="nv-table"><tr><th>${B("Bereich", "Рівень")}</th><th>${B("Punkte", "Бали")}</th><th>${B("möglich", "можливо")}</th></tr><tr><td>AFB I (${B("Aufgaben", "завдання")} 1–2)</td><td>${afb[1]}</td><td>10</td></tr><tr><td>AFB II (${B("Aufgaben", "завдання")} 3–5)</td><td>${afb[2]}</td><td>15</td></tr><tr><td>AFB III (${B("Aufgabe", "завдання")} 6)</td><td>${afb[3]}</td><td>5</td></tr><tr><th>${B("Summe", "Разом")}</th><th>${r.sum}</th><th>30</th></tr></table></div><p class="ka-res">${r.sum} ${B("von 30 Punkten", "з 30 балів")} (${String(pct).replace(".", ",")} %) – ${B("Note", "оцінка")} ${g[1]} (${T(g[2])})</p><p class="kg-cap">${B("Die Punkte für die Konstruktionen (4a, 5a, 6a, 6b) stammen aus deiner Selbstkontrolle mit dem Bewertungsraster. Kreuze dort an, was in deiner Zeichnung stimmt – die Summe passt sich sofort an. Notengrenzen: 1 ab 89 %, 2 ab 76 %, 3 ab 60 %, 4 ab 45 %, 5 ab 20 %.", "Бали за побудови (4a, 5a, 6a, 6b) — з твоєї самоперевірки за критеріями. Познач, що правильно в кресленні, — сума одразу зміниться. Межі оцінок: 1 від 89 %, 2 від 76 %, 3 від 60 %, 4 від 45 %, 5 від 20 %.")}</p>`;
  }
  function abgabe(still) {
    DONE = true;
    AT.forEach((t) => {
      const box = $("ua-" + t.id); if (!box) return; const fb = box.querySelector(".ka-fb");
      if (t.kind === "rub") { const rb = $("rub-" + t.id); if (rb) rb.hidden = false; return; }
      const c = ANS[t.id], ok = c === 0, pos = (k) => "ABCDEF"[ORD[t.id].indexOf(k)];
      box.querySelectorAll("input").forEach((r) => { r.disabled = true; const k = +r.value, lab = r.closest(".ka-opt"); if (k === 0) lab.classList.add("right"); else if (k === c) lab.classList.add("wrong"); });
      fb.hidden = false; fb.className = "ka-fb " + (ok ? "ok" : (c === undefined ? "none" : "bad"));
      fb.innerHTML = ok ? `<b>${B("Richtig.", "Правильно.")}</b> ${L(t.e)}` : (c === undefined ? `<b>${B("Nicht bearbeitet.", "Не виконано.")}</b> ${B("Richtig ist", "Правильно")} ${pos(0)}: ${L(t.e)}` : `<b>${B("Leider falsch.", "На жаль, неправильно.")}</b> ${B("Deine Antwort", "Твоя відповідь")} ${pos(c)}: ${L(t.fb[c] || ["", ""])}<br><b>${B("Richtig ist", "Правильно")} ${pos(0)}:</b> ${L(t.e)}`);
    });
    ergebnis(); if (!still) $("ua-result").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  KG.arbeitSet = (id, k) => { ANS[id] = k; }; KG.arbeitAbgabe = () => abgabe(true); KG.arbeitRub = (id, j, v) => { (RUB[id] = RUB[id] || {})[j] = v; if (DONE) ergebnis(); };

  /* =====================================================================
     CHECKLISTE (Aufbau wie in den Plattformen Elektrizitätslehre und Flächeninhalte)
     ===================================================================== */
  const SEITE = { "theorie:t0": ["1.0 Fundament", "1.0 Основа"], "theorie:t1": ["1.1 Kongruent", "1.1 Рівні фігури"], "theorie:t2": ["1.2 Drei Angaben", "1.2 Три дані"], "theorie:t3": ["1.3 SSS", "1.3 SSS"], "theorie:t4": ["1.4 SWS", "1.4 SWS"], "theorie:t5": ["1.5 WSW", "1.5 WSW"], "theorie:t6": ["1.6 SsW", "1.6 SsW"], "theorie:t7": ["1.7 Drei Winkel", "1.7 Три кути"], "theorie:t8": ["1.8 Satz erkennen", "1.8 Розпізнати ознаку"], "theorie:t9": ["1.9 Sachaufgaben", "1.9 Текстові задачі"], "theorie:t10": ["Zusammenfassung", "Підсумок"], "loes:a5": ["Musterlösung 5", "Зразок 5"], "loes:a8": ["Musterlösung 8", "Зразок 8"], "loes:a10": ["Musterlösung 10", "Зразок 10"], "loes:a11": ["Musterlösung 11", "Зразок 11"], "loes:a12": ["Musterlösung 12", "Зразок 12"], aufg1: ["Aufgaben mit Lernhilfen", "Завдання з підказками"], aufg2: ["Aufgaben ohne Lernhilfen", "Завдання без підказок"], wissen: ["Wissensspeicher", "Довідник"], test: ["Abschlusstest", "Підсумковий тест"], arbeit: ["Übungsklassenarbeit", "Тренувальна контрольна"] };
  const CK = [
    { name: ["Grundlagen", "Основи"], k: [
      { id: "c1", t: ["Ich kann erklären, was „kongruent“ bedeutet, und weiß, dass ein Dreieck sechs Stücke hat (drei Seiten, drei Winkel).", "Я можу пояснити, що означає «рівні (конгруентні)», і знаю, що трикутник має шість елементів (три сторони, три кути)."], karten: [], ka: ["1b"], s: ["theorie:t1", "theorie:t2"], f: [] },
      { id: "c2", t: ["Ich kann Ecken, Seiten und Winkel im Dreieck richtig bezeichnen (a liegt gegenüber A, γ liegt zwischen a und b).", "Я можу правильно позначати вершини, сторони й кути (a проти A, γ між a і b)."], karten: [], ka: ["2a", "2b"], s: ["theorie:t0"], f: ["F7"] },
      { id: "c3", t: ["Ich kann mit dem Geodreieck Winkel genau antragen und messen und dabei die richtige Skala ablesen.", "Я можу косинцем точно відкладати й вимірювати кути, зчитуючи правильну шкалу."], karten: [2, 3], ka: ["4c", "6d"], s: ["theorie:t0"], f: ["F5", "F6"] },
      { id: "c4", t: ["Ich kann mit der Winkelsumme 180° einen fehlenden Winkel berechnen.", "Я можу обчислити невідомий кут за сумою кутів 180°."], karten: [18], ka: [], s: ["theorie:t0", "test"], f: ["F8"] },
      { id: "c5", t: ["Ich kann Längen mit einem Maßstab umrechnen (Wirklichkeit → Zeichnung und zurück).", "Я можу перераховувати довжини за масштабом (дійсність → креслення і назад)."], karten: [7, 11], ka: ["4a"], s: ["theorie:t9", "wissen"], f: ["F9"] }] },
    { name: ["Dreiecke nach den Kongruenzsätzen konstruieren", "Побудова трикутників за ознаками"], k: [
      { id: "c6", t: ["Ich kann ein Dreieck nach SSS mit Zirkel konstruieren.", "Я можу побудувати трикутник за SSS циркулем."], karten: [1, 5], ka: ["4a", "4b"], s: ["theorie:t3", "aufg1"], f: ["F1"] },
      { id: "c7", t: ["Ich kann ein Dreieck nach SWS konstruieren (Winkel zwischen den beiden Seiten).", "Я можу побудувати трикутник за SWS (кут між двома сторонами)."], karten: [2, 6], ka: ["6b", "6c"], s: ["theorie:t4", "aufg1"], f: ["F2"] },
      { id: "c8", t: ["Ich kann ein Dreieck nach WSW konstruieren (beide Winkel an der gegebenen Seite).", "Я можу побудувати трикутник за WSW (обидва кути при даній стороні)."], karten: [3], ka: ["6b", "6c"], s: ["theorie:t5", "aufg1"], f: ["F4"] },
      { id: "c9", t: ["Ich kann ein Dreieck nach SsW konstruieren und den richtigen Schnittpunkt wählen.", "Я можу побудувати трикутник за SsW і вибрати правильну точку перетину."], karten: [4], ka: ["2b"], s: ["theorie:t6", "aufg1"], f: ["F3"] },
      { id: "c19", t: ["Ich kann an einem Filmstreifen (Bild für Bild) erkennen, nach welchem Kongruenzsatz konstruiert wurde.", "Я можу за кінострічкою (кадр за кадром) визначити, за якою ознакою виконано побудову."], karten: [1, 2, 3, 4], ka: ["3"], s: ["theorie:t8", "test"], f: [] },
      { id: "c10", t: ["Ich kann zu gegebenen Stücken den passenden Kongruenzsatz angeben.", "Я можу назвати ознаку, що відповідає даним елементам."], karten: [], ka: ["1a", "2a", "2b"], s: ["theorie:t8", "test"], f: [] },
      { id: "c11", t: ["Ich weiß, wann es kein oder kein eindeutiges Dreieck gibt: zu kurze Seiten, nur drei Winkel (WWW), Winkel gegenüber der kürzeren Seite.", "Я знаю, коли трикутника немає або він неоднозначний: закороткі сторони, лише кути (WWW), кут проти коротшої сторони."], karten: [13, 14, 15], ka: ["1a", "2c", "5a"], s: ["theorie:t7", "wissen"], f: [] }] },
    { name: ["Sachaufgaben lösen", "Розв’язування текстових задач"], k: [
      { id: "c12", t: ["Ich kann in einer Sachaufgabe das Dreieck finden, eine Skizze anfertigen und den Kongruenzsatz nennen.", "Я можу знайти трикутник у задачі, зробити ескіз і назвати ознаку."], karten: [7, 8, 9, 10], ka: ["4a"], s: ["theorie:t9", "loes:a5"], f: ["F9"] },
      { id: "c13", t: ["Ich kann eine gesuchte Höhe oder Breite als Senkrechte zeichnen und messen (Flussbreite, Turmhöhe).", "Я можу накреслити й виміряти шукану висоту чи ширину як перпендикуляр (ширина річки, висота вежі)."], karten: [9, 11], ka: [], s: ["loes:a8", "aufg2"], f: [] },
      { id: "c14", t: ["Ich kann gemessene Längen zurückrechnen, das Ergebnis prüfen und einen Antwortsatz schreiben.", "Я можу перерахувати виміряні довжини, перевірити результат і записати відповідь."], karten: [8, 12], ka: ["4a", "4c"], s: ["loes:a11", "aufg2"], f: ["F9"] }] },
    { name: ["Begründen und untersuchen (AFB III)", "Обґрунтування й дослідження (AFB III)"], k: [
      { id: "c15", t: ["Ich kann mit einem Kongruenzsatz begründen, dass zwei Teildreiecke einer Figur kongruent sind (Drachen, gleichschenkliges Dreieck, Parallelogramm).", "Я можу ознакою обґрунтувати рівність двох трикутників у фігурі (дельтоїд, рівнобедрений трикутник, паралелограм)."], karten: [16, 18], ka: ["2c", "4b"], s: ["theorie:t10"], f: [] },
      { id: "c16", t: ["Ich kann untersuchen, ob es zu gegebenen Stücken kein, ein oder zwei Dreiecke gibt.", "Я можу дослідити, чи існує за даними елементами жоден, один чи два трикутники."], karten: [13, 14], ka: ["5a"], s: ["theorie:t6", "theorie:t7"], f: [] },
      { id: "c17", t: ["Ich kann einen Messplan entwickeln, um eine unzugängliche Entfernung zu bestimmen (Standlinie und zwei Winkel).", "Я можу скласти план вимірювань для недоступної відстані (база і два кути)."], karten: [15, 17], ka: [], s: ["loes:a10", "loes:a12"], f: [] }] },
    { name: ["Zweistufige Konstruktionen (AFB III)", "Двоетапні побудови (AFB III)"], k: [
      { id: "c20", t: ["Ich kann eine zweistufige Konstruktion planen: Planskizze, erst eine Hilfslänge (z. B. die Diagonale eines Rechtecks nach SWS), dann das Dreieck (z. B. nach WSW).", "Я можу спланувати двоетапну побудову: скіца, спочатку допоміжна довжина (напр. діагональ прямокутника за SWS), потім трикутник (напр. за WSW)."], karten: [6, 3], ka: ["6a", "6b", "6c", "6d"], s: ["theorie:t9", "test"], f: [] }] },
    { name: ["Prüfungsformat", "Формат контрольної"], k: [
      { id: "c18", t: ["Ich kann in 45 Minuten alle sechs Aufgaben bearbeiten, Konstruktionen sauber mit sichtbaren Konstruktionslinien zeichnen und die Auswahlaufgaben (A–F) sicher ankreuzen.", "Я можу за 45 хвилин виконати всі шість завдань, акуратно креслити з видимими лініями побудови й упевнено відповідати на завдання з вибором (A–F)."], karten: [], ka: ["alle"], s: ["arbeit", "test"], f: [] }] }
  ];
  const LV = [[4, ["Kann ich sehr sicher", "Вмію дуже впевнено"]], [3, ["Kann ich sicher", "Вмію впевнено"]], [2, ["Kann ich mit Einschränkungen", "Вмію частково"]], [1, ["Kann ich noch nicht", "Ще не вмію"]]];
  let CST = {}; try { CST = JSON.parse(localStorage.getItem("kg7-check") || "{}") || {}; } catch (e) { CST = {}; }
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  function filme() { const L0 = []; (KG.VID || []).forEach((v) => L0.push({ nr: "F" + (L0.length + 1), titel: T(v[2]), url: "https://www.youtube.com/watch?v=" + v[1], quelle: v[5] })); return L0; }
  function ckHtml() {
    const KT = {}; (KG.KARTEN || []).forEach((k) => { KT[k.nr] = T(k.titel); }); const FM = {}; filme().forEach((f) => { FM[f.nr] = f; });
    const chK = (n) => `<a class="ck-chip" href="lernkarten.html#k${n}" title="${esc(KT[n] || "")}">${B("Karte", "Картка")} ${n}</a>`;
    const chA = (a) => a === "alle" ? `<button type="button" class="ck-chip" data-ka="alle">${B("alle Aufgaben", "усі завдання")}</button>` : `<button type="button" class="ck-chip" data-ka="${a}">${B("Aufg.", "Завд.")} ${a}</button>`;
    const chS = (s) => `<button type="button" class="ck-chip page" data-goto="${s.indexOf(":") < 0 && s !== "test" && s !== "arbeit" ? s : s}">${esc(T(SEITE[s] || [s, s]))}</button>`;
    const chF = (n) => { const f = FM[n]; return f ? `<a class="ck-chip film" href="${esc(f.url)}" target="_blank" rel="noopener" title="${esc(f.titel)}">${B("Film", "Відео")} ${n}</a>` : ""; };
    let tot = 0, h = `<div class="ck"><div class="ck-school"><span>Gymnasium Walsrode</span><span>${B("Mathematik – Klasse 7C", "Математика – 7C клас")}</span><span>${B("Checkliste zur Mathematikarbeit · Eri, Dezember 2026", "Чек-лист до контрольної · Eri, грудень 2026")}</span></div>
      <h2 class="ck-titel">☑ ${B("Checkliste: Kongruenzsätze", "Чек-лист: ознаки рівності трикутників")}</h2>
      <p class="nv-lede">${B("Schätze dich bei jeder Kompetenz ehrlich ein. Jede Zeile nennt die passenden Lernkarten, die Aufgaben der Übungsklassenarbeit, die Seiten dieser Plattform und Lehrfilme – alles anklickbar. Die Übungsklassenarbeit ist wie die Klassenarbeit Nr. 2 aufgebaut: 45 Minuten, 30 Punkte; Aufgaben 1–2 AFB I (10 P), 3–5 AFB II (15 P), 6 AFB III (5 P).", "Чесно оціни себе за кожною компетенцією. У кожному рядку — відповідні картки, завдання тренувальної контрольної, сторінки платформи та відео; усе можна натиснути. Тренувальна контрольна побудована як контрольна № 2: 45 хвилин, 30 балів; завдання 1–2 AFB I (10 б.), 3–5 AFB II (15 б.), 6 AFB III (5 б.).")}</p>
      <div class="ck-legend">${LV.map((l) => `<div class="ck-lg s${l[0]}">${T(l[1])}</div>`).join("")}</div>
      <div class="ck-sticky"><div class="ck-sum" aria-live="polite"><span><b id="ckN">0</b> ${B("von", "з")} <b>${CK.reduce((a, g) => a + g.k.length, 0)}</b> ${B("eingeschätzt", "оцінено")}</span><div class="ck-meter" id="ckMeter" aria-hidden="true"></div><span id="ckCnt"></span><button class="kg-btn" id="ckReset" type="button">${B("Zurücksetzen", "Скинути")}</button></div></div>`;
    CK.forEach((g) => {
      h += `<h3 class="ck-h">${T(g.name)}</h3><div class="ck-grp">`;
      g.k.forEach((c) => { tot++;
        h += `<div class="ck-row" id="ck-${c.id}"><p class="ck-txt">${T(c.t)}</p><div class="ck-meta"><span>${B("Lernkarten", "Картки")}: ${c.karten.length ? c.karten.map(chK).join(" ") : `<span class="ck-chip none">${B("keine Lernkarte", "немає картки")}</span>`}</span><span>${B("Übungsklassenarbeit", "Тренувальна контрольна")}: ${c.ka.length ? c.ka.map(chA).join(" ") : `<span class="ck-chip none">–</span>`}</span><span>${B("Seiten", "Сторінки")}: ${c.s.map(chS).join(" ")}</span><span>${B("Lehrfilme", "Відео")}: ${c.f.length ? c.f.map(chF).join(" ") : `<span class="ck-chip none">${B("kein passender Film", "немає відео")}</span>`}</span></div><div class="ck-opts" role="radiogroup">` +
          LV.map((l) => `<label class="ck-cell c${l[0]}"><input type="radio" name="ck-${c.id}" value="${l[0]}"${CST[c.id] === l[0] ? " checked" : ""}><span>${T(l[1])}</span></label>`).join("") + `</div></div>`; });
      h += `</div>`;
    });
    h += `<section class="ck-rec" id="ckRec" hidden><h3>${B("Dein Lernplan", "Твій план навчання")}</h3><div id="ckRecBody"></div></section>
      <details class="ck-verz"><summary>${B("Verzeichnis der Lehrfilme", "Перелік відео")}</summary><p class="ck-vh">${B("Die Nummern F1, F2 … zählen die Filme im Tab „Videos“ von oben nach unten durch.", "Номери F1, F2 … нумерують відео у вкладці «Відео» згори донизу.")}</p><ul>${filme().map((f) => `<li><b>${f.nr}</b> <a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.titel)}</a> <span class="ck-sek">(${esc(f.quelle)})</span></li>`).join("")}</ul></details>
      <p class="ck-note">${B("Deine Einschätzungen bleiben in diesem Browser gespeichert und werden nicht übertragen. Kompetenzen ohne Aufgabe in der Übungsklassenarbeit stecken in mehreren Aufgaben oder kommen im Abschlusstest vor. In der Übungsklassenarbeit und im Abschlusstest ändern sich die Zahlen bei jedem neuen Versuch, der Aufbau bleibt gleich.", "Твої оцінки зберігаються лише в цьому браузері. Компетенції без завдання в контрольній є в кількох завданнях або в підсумковому тесті. У тренувальній контрольній і тесті числа щоразу нові, структура та сама.")}</p></div>`;
    KG._ck = { chK, chA, chS, chF, KT, FM };
    return h;
  }
  function ckPaint() {
    const list = document.querySelector(".ck"); if (!list) return; const H = KG._ck; let n = 0; const cnt = { 1: 0, 2: 0, 3: 0, 4: 0 }, tot = CK.reduce((a, g) => a + g.k.length, 0);
    const need = {}, ss = {}, fs = {}, kas = {}; let weak = 0;
    CK.forEach((g) => g.k.forEach((c) => { const v = CST[c.id], row = $("ck-" + c.id); if (!row) return; row.className = "ck-row" + (v ? " r" + v : ""); if (v) { cnt[v]++; n++; }
      if (v === 1 || v === 2) { weak++; c.karten.forEach((k) => { need[k] = Math.min(need[k] || 9, v); }); c.ka.forEach((a) => { if (a !== "alle") kas[a] = 1; }); c.s.forEach((s) => { ss[s] = 1; }); c.f.forEach((f) => { fs[f] = 1; }); } }));
    $("ckN").textContent = n; $("ckMeter").innerHTML = [4, 3, 2, 1].map((k) => `<i class="m${k}" style="width:${cnt[k] / tot * 100}%"></i>`).join("");
    $("ckCnt").textContent = `${B("sehr sicher", "дуже впевнено")} ${cnt[4]} · ${B("sicher", "впевнено")} ${cnt[3]} · ${B("mit Einschr.", "частково")} ${cnt[2]} · ${B("noch nicht", "ще ні")} ${cnt[1]}`;
    const rec = $("ckRec"); if (!weak) { rec.hidden = true; return; } rec.hidden = false;
    const ks = Object.keys(need).sort((a, b) => need[a] - need[b] || a - b), ak = Object.keys(kas).sort((a, b) => a - b), fk = Object.keys(fs);
    let r = `<p>${B("Fange bei den Kompetenzen mit „noch nicht“ an, dann „mit Einschränkungen“. Arbeite für jede Kompetenz zuerst die Seite durch, dann die Lernkarte, dann die Aufgabe der Übungsklassenarbeit.", "Почни з компетенцій «ще не вмію», потім «частково». Для кожної спочатку опрацюй сторінку, потім картку, потім завдання контрольної.")}</p><p><b>${B("Seiten", "Сторінки")}:</b> ${Object.keys(ss).map(H.chS).join(" ")}</p>`;
    if (ks.length) r += `<p><b>${B("Lernkarten", "Картки")}:</b> ${ks.map((k) => H.chK(k) + " " + esc(H.KT[k] || "")).join(" · ")}</p>`;
    if (ak.length) r += `<p><b>${B("Übungsklassenarbeit", "Тренувальна контрольна")}:</b> ${ak.map(H.chA).join(" ")} – ${B("bei jedem neuen Versuch mit neuen Zahlen.", "щоразу з новими числами.")}</p>`;
    if (fk.length) r += `<p><b>${B("Lehrfilme", "Відео")}:</b> ${fk.map((f) => H.chF(f) + " " + esc((H.FM[f] || {}).titel || "")).join(" · ")}</p>`;
    $("ckRecBody").innerHTML = r;
  }
  function ckTop() { const s = $("kg-sticky"), p = $("panel-check"); if (s && p) p.style.setProperty("--ck-top", Math.round(s.getBoundingClientRect().height) + "px"); }

  /* =====================================================================
     KLAPPKARTEN (für den Tab Lernkarten)
     ===================================================================== */
  const FLASH = [
    ["a", ["Kongruent", "Рівні"], ["Was heißt „kongruent“?", "Що означає «рівні (конгруентні)»?"], ["Deckungsgleich: Die Dreiecke passen genau aufeinander. Alle Seiten und alle Winkel stimmen überein.", "Трикутники точно накладаються. Усі сторони й кути рівні."]],
    ["a", ["Bezeichnungen", "Позначення"], ["Welche Seite liegt der Ecke A gegenüber?", "Яка сторона лежить проти вершини A?"], ["Die Seite <b>a</b> (= BC). Der Winkel bei A heißt α.", "Сторона <b>a</b> (= BC). Кут при A — α."]],
    ["a", ["Winkelsumme", "Сума кутів"], ["Wie groß sind die drei Winkel eines Dreiecks zusammen?", "Чому дорівнює сума трьох кутів трикутника?"], ["<b>180°</b>. Also γ = 180° − α − β.", "<b>180°</b>. Отже γ = 180° − α − β."]],
    ["b", ["SSS", "SSS"], ["Was ist bei SSS gegeben, und wie konstruierst du?", "Що дано при SSS і як будувати?"], ["Drei Seiten. Eine Seite zeichnen, zwei Kreisbögen mit den anderen Längen, Schnittpunkt = dritte Ecke.", "Три сторони. Накреслити одну, дві дуги з іншими довжинами, перетин — третя вершина."]],
    ["b", ["SWS", "SWS"], ["Wo liegt bei SWS der Winkel?", "Де лежить кут при SWS?"], ["<b>Zwischen</b> den beiden gegebenen Seiten – dort, wo sie zusammenstoßen.", "<b>Між</b> двома даними сторонами — там, де вони сходяться."]],
    ["c", ["WSW", "WSW"], ["Was ist bei WSW gegeben?", "Що дано при WSW?"], ["Eine Seite und die <b>beiden Winkel an ihren Enden</b>. Die Schenkel schneiden sich in der dritten Ecke.", "Сторона і <b>два кути при її кінцях</b>. Сторони кутів перетинаються в третій вершині."]],
    ["c", ["SsW", "SsW"], ["Was ist bei SsW wichtig?", "Що важливо при SsW?"], ["Der Winkel liegt gegenüber der <b>längeren</b> Seite. Sonst kann es zwei Dreiecke geben.", "Кут лежить проти <b>довшої</b> сторони. Інакше може бути два трикутники."]],
    ["d", ["WWW", "WWW"], ["Reichen drei Winkel?", "Чи достатньо трьох кутів?"], ["Nein. Drei Winkel legen nur die Form fest, nicht die Größe – wie ein Foto und seine Vergrößerung.", "Ні. Три кути задають лише форму, не розмір — як фото і його збільшення."]],
    ["d", ["Dreiecksungleichung", "Нерівність трикутника"], ["Wann kann man aus drei Seiten kein Dreieck zeichnen?", "Коли з трьох сторін трикутник не побудувати?"], ["Wenn die beiden kürzeren Seiten zusammen nicht länger sind als die längste. Dann treffen sich die Bögen nicht.", "Коли дві коротші разом не довші за найдовшу. Тоді дуги не перетинаються."]],
    ["e", ["Maßstab", "Масштаб"], ["Was bedeutet „1 cm für 10 m“?", "Що означає «1 см за 10 м»?"], ["Meter durch 10 → Zentimeter im Heft. Am Ende Zentimeter mal 10 → Meter. Winkel ändern sich nicht.", "Метри ділимо на 10 → сантиметри в зошиті. Наприкінці см × 10 → метри. Кути не змінюються."]],
    ["e", ["Sachaufgaben", "Текстові задачі"], ["Welche Schritte hat der Fahrplan für Sachaufgaben?", "Які кроки плану для текстових задач?"], ["Skizze · Dreieck suchen · Kongruenzsatz · Maßstab · zeichnen und messen · umrechnen · Antwortsatz.", "Ескіз · знайти трикутник · ознака · масштаб · накреслити й виміряти · перерахувати · відповідь."]],
    ["e", ["Breite und Höhe", "Ширина і висота"], ["Wie bestimmst du die Breite eines Flusses aus der Zeichnung?", "Як визначити ширину річки з креслення?"], ["Senkrechte (Lot) vom Punkt am anderen Ufer auf die Standlinie zeichnen und messen.", "Провести перпендикуляр від точки на іншому березі до бази й виміряти."]],
    ["f", ["Begründen", "Обґрунтування"], ["Warum teilt die Diagonale AC einen Drachen in zwei kongruente Dreiecke?", "Чому діагональ AC ділить дельтоїд на два рівні трикутники?"], ["SSS: AB = AD, CB = CD und AC gehört zu beiden Dreiecken.", "SSS: AB = AD, CB = CD, а AC належить обом трикутникам."]],
    ["f", ["Gleichschenklig", "Рівнобедрений"], ["Warum sind im gleichschenkligen Dreieck die Basiswinkel gleich?", "Чому в рівнобедреному трикутнику кути при основі рівні?"], ["Die Linie von der Spitze zur Mitte der Basis teilt es in zwei Dreiecke, die nach SSS kongruent sind.", "Лінія від вершини до середини основи ділить його на два трикутники, рівні за SSS."]],
    ["f", ["Messplan", "План вимірювань"], ["Wie misst man die Entfernung zu einem Schiff vom Ufer aus?", "Як виміряти з берега відстань до корабля?"], ["Standlinie AB abmessen, bei A und B die Winkel zum Schiff messen, nach WSW zeichnen.", "Відміряти базу AB, виміряти кути при A і B, будувати за WSW."]],
    ["b", ["Zirkel", "Циркуль"], ["Wofür brauchst du den Zirkel bei Konstruktionen?", "Навіщо циркуль у побудовах?"], ["Für Kreisbögen: Alle Punkte auf dem Bogen haben denselben Abstand vom Mittelpunkt (SSS und SsW).", "Для дуг: усі точки дуги рівновіддалені від центра (SSS і SsW)."]]
  ];
  KG.klappkarten = function () { return `<h3>${B("Schnell wiederholen: Klappkarten", "Швидке повторення: картки-перевертні")}</h3><p class="kg-cap">${B("Kurze Frage-Antwort-Karten zu allen Themen. Antippen zum Umdrehen.", "Короткі картки «питання — відповідь». Натисни, щоб перевернути.")}</p><div class="kg-flipgrid">` + FLASH.map((c) => `<div class="kg-flip ${c[0]}" tabindex="0" role="button"><div class="kg-flip-in"><div class="kg-flip-f kg-flip-vorn"><div class="kg-flip-tag">${T(c[1])}</div><div class="kg-flip-body">${T(c[2])}</div><div class="kg-flip-hint">${B("Antippen ↻", "Натисни ↻")}</div></div><div class="kg-flip-f kg-flip-hinten"><div class="kg-flip-tag">${B("Antwort", "Відповідь")}</div><div class="kg-flip-body">${T(c[3])}</div><div class="kg-flip-hint">${B("Antippen ↻", "Натисни ↻")}</div></div></div></div>`).join("") + `</div>`; };

  /* =====================================================================
     TABS anmelden und Ereignisse
     ===================================================================== */
  KG.REG("test", function () { return testHtml(); });
  KG.REG("arbeit", function () { const h = arbeitHtml(); setTimeout(() => { prog(); if (DONE) abgabe(true); }, 0); return h; });
  KG.REG("check", function () { const h = ckHtml(); setTimeout(() => { ckPaint(); ckTop(); }, 0); return h; });
  G.addEventListener("resize", ckTop);
  document.addEventListener("click", (e) => {
    const t = e.target; let b;
    if ((b = t.closest(".kgt-o"))) { const card = b.closest(".kgt-card"), q = TEST[+card.dataset.t], k = +b.dataset.k, ok = q.t === "tf" ? ((k === 1) === q.a) : k === 0;
      if (ok) card.querySelectorAll(".kgt-o").forEach((x) => { x.disabled = true; });
      b.classList.add(ok ? "ok" : "no"); testAnswer(card, ok, ok ? `<b>${B("Richtig!", "Правильно!")}</b> ${L(q.e)}` : `<b>${B("Noch nicht.", "Ще ні.")}</b> ${B("Versuche es noch einmal.", "Спробуй ще раз.")}`); return; }
    if ((b = t.closest(".kgt-chk"))) { const card = b.closest(".kgt-card"); testNum(card); return; }
    if ((b = t.closest(".kgt-show"))) { const card = b.closest(".kgt-card"), q = TEST[+card.dataset.t]; q.done = 1; const fb = card.querySelector(".kg-fb"); fb.className = "kg-fb ok"; fb.innerHTML = `<b>${B("Lösung", "Розв’язок")}: ${z(q.a)} ${q.u}.</b> ${L(q.e)}`; return; }
    if (t.closest("#kgt-reset")) { regenTest(); $("panel-test").innerHTML = testHtml(); G.scrollTo({ top: 0 }); return; }
    if (t.closest("#ua-abgabe")) { abgabe(false); return; }
    if (t.closest("#ua-neu")) { regenArbeit(); $("panel-arbeit").innerHTML = arbeitHtml(); prog(); G.scrollTo({ top: 0 }); return; }
    if ((b = t.closest("[data-ka]"))) { KG.zeigeTab("arbeit"); const n = b.dataset.ka; if (n !== "alle") setTimeout(() => { const el = $("ua-" + n); if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); el.classList.add("ck-flash"); setTimeout(() => el.classList.remove("ck-flash"), 1600); } }, 60); return; }
    if (t.closest("#ckReset")) { CST = {}; try { localStorage.setItem("kg7-check", "{}"); } catch (e2) { } document.querySelectorAll(".ck input").forEach((r) => { r.checked = false; }); ckPaint(); return; }
    if ((b = t.closest(".kg-flip"))) { b.classList.toggle("flipped"); return; }
  });
  function testNum(card) {
    const q = TEST[+card.dataset.t], inp = card.querySelector(".kgt-in"), v = parseNum(inp.value);
    if (v == null) { const fb = card.querySelector(".kg-fb"); fb.className = "kg-fb no"; fb.innerHTML = B("Gib eine Zahl ein.", "Введи число."); return; }
    const d = Math.abs(v - q.a);
    if (d <= q.tol) testAnswer(card, true, `<b>${B("Richtig!", "Правильно!")}</b> ${B("Genauer Wert", "Точне значення")}: ${z(q.a)} ${q.u}. ${L(q.e)}`);
    else testAnswer(card, false, d <= q.tol * 3 ? `<b>${B("Fast.", "Майже.")}</b> ${B("Du bist nah dran. Zeichne und miss noch einmal genau.", "Ти близько. Накресли й виміряй ще раз точно.")}` : `<b>${B("Noch nicht.", "Ще ні.")}</b> ${B("Prüfe Werte, Winkelskala und Maßstab.", "Перевір значення, шкалу кутів і масштаб.")}`);
  }
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (e.key === "Enter" && t.classList && t.classList.contains("kgt-in")) testNum(t.closest(".kgt-card"));
    if ((e.key === "Enter" || e.key === " ") && t.classList && t.classList.contains("kg-flip")) { e.preventDefault(); t.classList.toggle("flipped"); }
  });
  document.addEventListener("change", (e) => {
    const r = e.target; if (r.type !== "radio" && r.type !== "checkbox") return;
    if (/^ua-/.test(r.name)) { if (!DONE) { ANS[r.name.slice(3)] = +r.value; prog(); } return; }
    if (r.dataset && r.dataset.rub) { KG.arbeitRub(r.dataset.rub, +r.dataset.j, r.checked); return; }
    if (/^ck-/.test(r.name)) { CST[r.name.slice(3)] = parseInt(r.value, 10); try { localStorage.setItem("kg7-check", JSON.stringify(CST)); } catch (e2) { } ckPaint(); }
  });
})(window);
