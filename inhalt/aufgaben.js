/* aufgaben.js — 16 Textaufgaben (je Kongruenzsatz 2 mit gestuften Lernhilfen, 2 ohne) mit 3D-Musterlösung.
   Jede Aufgabe beschreibt die Konstruktion einmal (kon). Daraus entstehen Abbildung, 3D-Welt, Musterlösung, Lernhilfe 3 und der Prüfwert. */
(function (KG) {
  "use strict";
  const H = KG.H, T = KG.T, z = KG.z;
  const C = { gras: 0xa9c79a, wasser: 0x5fa8e0, platz: 0xcfc6ae, sand: 0xe2d3a4 };

  function def(a) {
    const k0 = KG.kon(); a.kon(k0); k0.fin();
    const f = a.f || 1, wand = a.ebene === "wand";
    const tri = a.tri(a.erg0 || ["?", "?"]), triE = a.tri(a.erg);
    a.lsg = a.wert(k0);
    a.fig = function () { const P = {}; a.pts.forEach((n) => { P[n] = k0.P[n]; }); return KG.skizze({ P: P, poly: a.poly, s: tri.s, w: tri.w, rw: tri.rw, n: tri.n, px: a.px || 290 }); };
    /* Lernhilfe 3: Liste der Konstruktionsschritte */
    if (a.hilfen) {
      const liste = (i) => { const alt = KG.lang; KG.lang = i ? "uk" : "de"; const li = k0.steps.filter((s) => s.op !== "note").map((s) => "<li>" + KG.kText(s).t + (s.op === "seg" || s.op === "mark" ? " (" + z(s.len) + (i ? " см" : " cm") + ")" : (s.op === "arc" ? " (r = " + z(s.r) + (i ? " см" : " cm") + ")" : "")) + "</li>").join(""); KG.lang = alt; return li; };
      a.hilfen = [a.hilfen[0], a.hilfen[1], ["<p>So gehst du vor:</p><ol>" + liste(0) + "</ol><p>Rechne am Ende mit dem Maßstab um.</p>", "<p>Так треба діяти:</p><ol>" + liste(1) + "</ol><p>Наприкінці перерахуй за масштабом.</p>"]];
      if (!a.f) a.hilfen[2] = [a.hilfen[2][0].replace("<p>Rechne am Ende mit dem Maßstab um.</p>", ""), a.hilfen[2][1].replace("<p>Наприкінці перерахуй за масштабом.</p>", "")];
    }
    KG.aufgabe(a);
    KG.szene(a.sz, function (S) {
      S.titel = a.titel;
      S.welt(function (W) {
        const P = {}; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
        a.pts.forEach((n) => { const p = k0.P[n], x = p[0] * f, y = p[1] * f; P[n] = wand ? [x, y, 0] : W.g(x, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
        const R = Math.max(x1 - x0, y1 - y0) * 0.62, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        W.mass(R, wand ? [cx, cy * 0.9, 0] : [cx, 0, -cy]); if (a.boden !== false) W.boden({ c: a.boden == null ? C.gras : a.boden });
        if (a.welt) a.welt(W, P, R / 10);
        W.tag("tri"); W.dreieck(P, { fl: a.poly, s: tri.s, w: (tri.w || []).map((w) => [w[0], w[1], w[2], w[3], w[5] || 1.5, w[4]]), rw: tri.rw, n: tri.n });
        W.tag("erg"); W.dreieck(P, { fl: a.poly, s: triE.s, w: (triE.w || []).map((w) => [w[0], w[1], w[2], w[3], w[5] || 1.5, w[4]]), rw: triE.rw, n: triE.n });
      });
      const vw = wand ? { th: 0.3, ph: 1.28 } : { th: 0.35, ph: 0.95 }, vt = wand ? { th: 0, ph: 1.45 } : { th: 0, ph: 0.25 };
      S.w({ zeige: "tri", view: vw, auto: false, t: ["Die Situation verstehen", "Зрозумій ситуацію"], b: [a.text[0] + "<p>Sieh dir das 3D-Modell an. Du kannst es drehen. <span class='tb'>Blau</span> ist gegeben. <span class='tm'>Rot</span> ist gesucht.</p>", a.text[1] + "<p>Розглянь 3D-модель. Її можна обертати. <span class='tb'>Синє</span> — дано. <span class='tm'>Червоне</span> — шукане.</p>"] });
      S.w({ zeige: "tri", view: vt, t: ["Das Dreieck und der Kongruenzsatz", "Трикутник і ознака рівності"], b: a.dreieck, calc: H.satz(a.satz, "<div>" + a.geg[0] + "</div>", "<div>" + a.geg[1] + "</div>") });
      const k = S.kon();
      if (a.f) H.mst(k, a.f, a.u, a.rows);
      else k.note({ t: ["Zeichnen in echter Größe", "Креслимо у справжньому розмірі"], b: ["<p>Die Längen passen ins Heft. Du brauchst keinen Maßstab. " + (a.u === "cm" ? "" : "Wir nehmen einfach <b>1 cm für 1 " + a.u + "</b>.") + "</p>", "<p>Довжини вміщаються в зошит. Масштаб не потрібен. " + (a.u === "cm" ? "" : "Беремо просто <b>1 см за 1 " + ({ m: "м", km: "км" })[a.u] + "</b>.") + "</p>"] });
      a.kon(k);
      if (a.f && a.umr) H.umr(k, a.umr[0], a.umr[1], a.f, a.u);
      S.w({ zeige: "erg", view: vw, auto: true, t: ["Antwort", "Відповідь"], b: H.plus(H.ans(a.antwort[0], a.antwort[1]), ["<p>Dein Ergebnis darf ein wenig abweichen. Beim Zeichnen und Messen entstehen kleine Fehler.</p>", "<p>Твій результат може трохи відрізнятися. Під час креслення та вимірювання виникають невеликі похибки.</p>"]) });
    });
  }

  /* ============================== SSS ============================== */
  def({
    id: "sss1", sz: "l-sss1", nr: "SSS 1", satz: "SSS", u: "m", einheit: "°", nk: 0, tol: 2.5,
    titel: ["Das dreieckige Blumenbeet", "Трикутна клумба"],
    text: ["<p>Im Schulgarten gibt es ein dreieckiges Beet. An den Ecken stehen drei Pflöcke A, B und C.</p><p>Die Seiten sind <b>9 m</b>, <b>6 m</b> und <b>8 m</b> lang.</p><p>An der Ecke A soll eine Bank stehen. Der Gärtner fragt: <b>Wie groß ist der Winkel an der Ecke A?</b></p>", "<p>У шкільному саду є трикутна клумба. У кутах стоять три кілочки A, B і C.</p><p>Сторони мають довжину <b>9 м</b>, <b>6 м</b> і <b>8 м</b>.</p><p>У куті A має стояти лавка. Садівник питає: <b>який кут при вершині A?</b></p>"],
    frage: ["Winkel bei A", "Кут при A"], pts: ["A", "B", "C"], poly: ["A", "B", "C"],
    kon: (k) => { k.seg("A", "B", 9, 0, { lab: "9 m" }).arc("A", 6).arc("B", 8).cut("C", "k:A", "k:B", 0).join("A", "C").join("B", "C").measAng("A", "B", "C"); },
    wert: (k) => 60.6, erg: ["≈ 61°", "≈ 61°"],
    tri: (e) => ({ s: [["A", "B", "9 m", "g"], ["A", "C", "6 m", "g"], ["B", "C", "8 m", "g"]], w: [["A", "B", "C", e, "q"]] }),
    welt: (W, P, u) => { ["A", "B", "C"].forEach((n) => W.zyl(P[n], 0.12 * u, 1.2 * u, { c: 0x7a5230 })); W.baum([P.B[0] + 3 * u, 0, P.B[2] - 4 * u], 2); W.baum([P.A[0] - 3 * u, 0, P.A[2] - 6 * u], 1.6); },
    dreieck: ["<p>Die drei Pflöcke bilden das Dreieck ABC. Du kennst <b>alle drei Seiten</b>. Du kennst keinen Winkel.</p><p>Drei Seiten reichen. Es gibt nur ein Dreieck mit diesen Seiten.</p>", "<p>Три кілочки утворюють трикутник ABC. Ти знаєш <b>усі три сторони</b>. Жодного кута ти не знаєш.</p><p>Трьох сторін достатньо. Існує лише один трикутник із такими сторонами.</p>"],
    geg: ["AB = 9 m · AC = 6 m · BC = 8 m", "AB = 9 м · AC = 6 м · BC = 8 м"],
    antwort: ["Der Winkel an der Ecke A ist etwa <b>61°</b> groß.", "Кут при вершині A дорівнює приблизно <b>61°</b>."],
    hilfen: [["<p>Mache zuerst eine kleine Skizze. Schreibe die drei Längen an die Seiten. Markiere den gesuchten Winkel bei A rot.</p><p>Frage dich: Was kenne ich? Drei Seiten.</p>", "<p>Спочатку зроби маленький ескіз. Підпиши три довжини біля сторін. Познач шуканий кут при A червоним.</p><p>Запитай себе: що я знаю? Три сторони.</p>"],
    ["<p>Drei Seiten sind gegeben. Das ist der Kongruenzsatz <b>SSS</b>.</p><p>Zeichne mit <b>1 cm für 1 m</b>. Du brauchst den Zirkel. Am Ende misst du den Winkel bei A mit dem Geodreieck.</p>", "<p>Дано три сторони. Це ознака <b>SSS</b>.</p><p>Кресли в масштабі <b>1 см за 1 м</b>. Потрібен циркуль. Наприкінці виміряй кут при A косинцем.</p>"]]
  });
  def({
    id: "sss2", sz: "l-sss2", nr: "SSS 2", satz: "SSS", u: "m", einheit: "°", nk: 0, tol: 2,
    titel: ["Ist die Ecke rechtwinklig?", "Чи прямий цей кут?"],
    text: ["<p>Der Hausmeister zeichnet ein Spielfeld auf den Schulhof. Die Ecke A soll ein rechter Winkel sein.</p><p>Er prüft das mit dem Maßband. Auf der einen Linie misst er <b>8 m</b> bis B. Auf der anderen Linie misst er <b>6 m</b> bis C. Von B nach C sind es <b>10 m</b>.</p><p><b>Wie groß ist der Winkel bei A?</b> Ist es wirklich ein rechter Winkel?</p>", "<p>Завгосп малює ігрове поле на шкільному подвір’ї. Кут A має бути прямим.</p><p>Він перевіряє це рулеткою. Уздовж однієї лінії він відміряє <b>8 м</b> до B. Уздовж другої — <b>6 м</b> до C. Від B до C виходить <b>10 м</b>.</p><p><b>Який кут при A?</b> Чи справді він прямий?</p>"],
    frage: ["Winkel bei A", "Кут при A"], pts: ["A", "B", "C"], poly: ["A", "B", "C"], boden: C.platz,
    kon: (k) => { k.seg("A", "B", 8, 0, { lab: "8 m" }).arc("A", 6).arc("B", 10).cut("C", "k:A", "k:B", 0).join("A", "C").join("B", "C").measAng("A", "B", "C"); },
    wert: (k) => 90, erg: ["≈ 90°", "≈ 90°"],
    tri: (e) => ({ s: [["A", "B", "8 m", "g"], ["A", "C", "6 m", "g"], ["B", "C", "10 m", "g"]], w: [["A", "B", "C", e, "q"]] }),
    welt: (W, P, u) => { W.linie(P.A, [P.A[0] + 14, 0.02, P.A[2]], { c: 0xffffff, r: 0.05 }); W.linie(P.A, [P.A[0], 0.02, P.A[2] - 10], { c: 0xffffff, r: 0.05 }); W.figur([P.A[0] - 1.5, 0, P.A[2] + 1.5], { k: 1.6 }); },
    dreieck: ["<p>Die drei Messpunkte bilden das Dreieck ABC. Der Hausmeister kennt <b>alle drei Seiten</b>.</p><p>Nach SSS gibt es nur ein solches Dreieck. Also steht auch der Winkel bei A fest. Du kannst ihn in der Zeichnung messen.</p>", "<p>Три точки вимірювання утворюють трикутник ABC. Завгосп знає <b>всі три сторони</b>.</p><p>За SSS існує лише один такий трикутник. Отже, кут при A теж визначений. Його можна виміряти на кресленні.</p>"],
    geg: ["AB = 8 m · AC = 6 m · BC = 10 m", "AB = 8 м · AC = 6 м · BC = 10 м"],
    antwort: ["Der Winkel bei A ist <b>90°</b> groß. Die Ecke ist rechtwinklig.", "Кут при A дорівнює <b>90°</b>. Кут прямий."],
    hilfen: [["<p>Skizziere das Dreieck ABC. Schreibe 8 m, 6 m und 10 m an die Seiten. Der gesuchte Winkel liegt bei A.</p>", "<p>Накресли ескіз трикутника ABC. Підпиши 8 м, 6 м і 10 м. Шуканий кут лежить при A.</p>"],
    ["<p>Alle drei Seiten sind gegeben: Kongruenzsatz <b>SSS</b>. Zeichne mit 1 cm für 1 m. Beginne mit AB = 8 cm. Den Punkt C findest du mit zwei Kreisbögen.</p>", "<p>Дано всі три сторони: ознака <b>SSS</b>. Кресли 1 см за 1 м. Почни з AB = 8 см. Точку C знайдеш двома дугами.</p>"]]
  });
  def({
    id: "sss3", sz: "l-sss3", nr: "SSS 3", satz: "SSS", u: "m", einheit: ["m", "м"], tol: 0.25, ebene: "wand", boden: false,
    titel: ["Der Dachgiebel", "Фронтон даху"],
    text: ["<p>Ein Haus ist <b>8 m</b> breit. Die beiden Dachbalken sind je <b>5,5 m</b> lang. Sie treffen sich oben in der Spitze C.</p><p><b>Wie hoch ist der Giebel?</b> Gesucht ist die Höhe von der Spitze C senkrecht bis zur Linie AB.</p>", "<p>Будинок має ширину <b>8 м</b>. Дві балки даху мають довжину по <b>5,5 м</b>. Вони сходяться вгорі у вершині C.</p><p><b>Яка висота фронтону?</b> Шукаємо висоту від вершини C перпендикулярно до лінії AB.</p>"],
    frage: ["Höhe des Giebels", "Висота фронтону"], pts: ["A", "B", "C", "F"], poly: ["A", "B", "C"],
    kon: (k) => { k.seg("A", "B", 8, 0, { lab: "8 m" }).arc("A", 5.5).arc("B", 5.5).cut("C", "k:A", "k:B", 0).join("A", "C").join("B", "C").lot("C", "A", "B", "F").meas("C", "F", { off: 1 }); },
    wert: (k) => k.d("C", "F"), erg: ["≈ 3,8 m", "≈ 3,8 м"],
    tri: (e) => ({ s: [["A", "B", "8 m", "g"], ["A", "C", "5,5 m", "g"], ["B", "C", "5,5 m", "g"], ["C", "F", e, "q", 1]], rw: [["F", "B", "C"]] }),
    welt: (W, P, u) => { W.box([4, -5.3, -3], 40, 0.3, 30, { c: 0xa9c79a }); W.box([4, -5, -3], 8, 5, 6, { c: 0xe7d7bd }); W.flaeche([[0, 0, 0], [8, 0, 0], [8, 0, -6], [0, 0, -6]], { c: 0xcbb89a, op: 1 }); W.flaeche([P.A, P.C, [P.C[0], P.C[1], -6], [0, 0, -6]], { c: 0xb5523b, op: 0.9 }); W.flaeche([P.B, P.C, [P.C[0], P.C[1], -6], [8, 0, -6]], { c: 0xa3462f, op: 0.9 }); },
    dreieck: ["<p>Der Giebel ist das Dreieck ABC. Du kennst alle drei Seiten: 8 m, 5,5 m und 5,5 m.</p><p>Die Höhe ist keine Dreiecksseite. Du zeichnest erst das Dreieck. Dann zeichnest du die Höhe ein und misst sie.</p>", "<p>Фронтон — це трикутник ABC. Ти знаєш усі три сторони: 8 м, 5,5 м і 5,5 м.</p><p>Висота не є стороною трикутника. Спочатку накресли трикутник. Потім проведи висоту й виміряй її.</p>"],
    geg: ["AB = 8 m · AC = 5,5 m · BC = 5,5 m", "AB = 8 м · AC = 5,5 м · BC = 5,5 м"],
    antwort: ["Der Giebel ist etwa <b>3,8 m</b> hoch.", "Фронтон має висоту приблизно <b>3,8 м</b>."]
  });
  def({
    id: "sss4", sz: "l-sss4", nr: "SSS 4", satz: "SSS", f: 50, u: "m", rows: [450, 350, 300], einheit: "°", nk: 0, tol: 2.5, boden: C.wasser,
    titel: ["Drei Bojen auf dem See", "Три буї на озері"],
    text: ["<p>Für ein Segelrennen liegen drei Bojen A, B und C im See. Die Strecken sind: AB = <b>450 m</b>, AC = <b>350 m</b> und BC = <b>300 m</b>.</p><p>Die Boote fahren von B nach A und dann weiter nach C. <b>Wie groß ist der Winkel an der Boje A?</b></p>", "<p>Для вітрильних перегонів на озері стоять три буї A, B і C. Відстані: AB = <b>450 м</b>, AC = <b>350 м</b> і BC = <b>300 м</b>.</p><p>Човни пливуть від B до A, а потім до C. <b>Який кут біля буя A?</b></p>"],
    frage: ["Winkel bei A", "Кут при A"], pts: ["A", "B", "C"], poly: ["A", "B", "C"],
    kon: (k) => { k.seg("A", "B", 9, 0, { lab: "450 m" }).arc("A", 7).arc("B", 6).cut("C", "k:A", "k:B", 0).join("A", "C").join("B", "C").measAng("A", "B", "C"); },
    wert: (k) => 41.75, erg: ["≈ 42°", "≈ 42°"],
    tri: (e) => ({ s: [["A", "B", "450 m", "g"], ["A", "C", "350 m", "g"], ["B", "C", "300 m", "g"]], w: [["A", "B", "C", e, "q"]] }),
    welt: (W, P, u) => { ["A", "B", "C"].forEach((n) => W.zyl(P[n], 0.35 * u, 0.9 * u, { c: 0xff8a1f, r2: 0.05 * u })); W.boot([P.B[0] - 2 * u, 0, P.B[2] + 1.5 * u], 0, 1.4); },
    dreieck: ["<p>Die drei Bojen bilden das Dreieck ABC. Alle drei Seiten sind gegeben. Kein Winkel ist gegeben.</p>", "<p>Три буї утворюють трикутник ABC. Дано всі три сторони. Жодного кута не дано.</p>"],
    geg: ["AB = 450 m · AC = 350 m · BC = 300 m", "AB = 450 м · AC = 350 м · BC = 300 м"],
    antwort: ["Der Winkel an der Boje A ist etwa <b>42°</b> groß.", "Кут біля буя A дорівнює приблизно <b>42°</b>."]
  });

  /* ============================== SWS ============================== */
  def({
    id: "sws1", sz: "l-sws1", nr: "SWS 1", satz: "SWS", f: 5, u: "m", rows: [35, 50], einheit: ["m", "м"], nk: 0, tol: 1.6,
    titel: ["Wie breit ist der Teich?", "Яка ширина ставка?"],
    text: ["<p>Lena will wissen, wie breit der Teich ist. Sie kann nicht durch das Wasser messen.</p><p>Sie stellt sich an den Punkt P. Von dort misst sie <b>35 m</b> bis zum Ufer A und <b>50 m</b> bis zum Ufer B. Zwischen den beiden Richtungen liegt ein Winkel von <b>80°</b>.</p><p><b>Wie breit ist der Teich von A nach B?</b></p>", "<p>Лена хоче дізнатися ширину ставка. Виміряти через воду вона не може.</p><p>Вона стає в точку P. Звідти вона вимірює <b>35 м</b> до берега A і <b>50 м</b> до берега B. Між двома напрямками кут <b>80°</b>.</p><p><b>Яка ширина ставка від A до B?</b></p>"],
    frage: ["Breite AB", "Ширина AB"], pts: ["P", "A", "B"], poly: ["P", "A", "B"],
    kon: (k) => { k.seg("P", "A", 7, 0, { lab: "35 m" }).ang("P", "A", 80, 1).mark("P", 10, "B", { lab: "50 m" }).join("A", "B").meas("A", "B"); },
    wert: (k) => k.d("A", "B") * 5, erg: ["≈ 56 m", "≈ 56 м"], umr: ["AB", 11.2],
    tri: (e) => ({ s: [["P", "A", "35 m", "g"], ["P", "B", "50 m", "g"], ["A", "B", e, "q"]], w: [["P", "A", "B", "80°"]] }),
    welt: (W, P, u) => { const a = P.A, b = P.B; W.wasser([[a[0] + 1, 0, a[2] + 3], [a[0] + 9, 0, a[2] - 12], [b[0] + 14, 0, b[2] - 3], [b[0] + 2, 0, b[2] - 4], [a[0] - 9, 0, a[2] - 18]]); W.figur(P.P, { k: 3 }); W.baum([P.P[0] - 6, 0, P.P[2] - 10], 2.4); },
    dreieck: ["<p>P, A und B bilden ein Dreieck. Du kennst zwei Seiten: PA = 35 m und PB = 50 m.</p><p>Der Winkel 80° liegt bei P. Das ist genau <b>zwischen</b> den beiden Seiten.</p>", "<p>P, A і B утворюють трикутник. Ти знаєш дві сторони: PA = 35 м і PB = 50 м.</p><p>Кут 80° лежить при P. Це саме <b>між</b> цими двома сторонами.</p>"],
    geg: ["Seite PA = 35 m · Winkel bei P = 80° · Seite PB = 50 m", "сторона PA = 35 м · кут при P = 80° · сторона PB = 50 м"],
    antwort: ["Der Teich ist von A nach B etwa <b>56 m</b> breit.", "Ширина ставка від A до B — приблизно <b>56 м</b>."],
    hilfen: [["<p>Mache eine Skizze: Punkt P, von dort zwei Strecken zu A und B. Schreibe 35 m und 50 m daran. Trage den Winkel 80° bei P ein. Gesucht ist die Strecke AB.</p>", "<p>Зроби ескіз: точка P, від неї два відрізки до A і B. Підпиши 35 м і 50 м. Познач кут 80° при P. Шукаємо відрізок AB.</p>"],
    ["<p>Zwei Seiten und der Winkel dazwischen: Kongruenzsatz <b>SWS</b>.</p><p>Maßstab: <b>1 cm für 5 m</b>. Dann ist PA = 7 cm und PB = 10 cm. Du brauchst nur das Geodreieck.</p>", "<p>Дві сторони і кут між ними: ознака <b>SWS</b>.</p><p>Масштаб: <b>1 см за 5 м</b>. Тоді PA = 7 см і PB = 10 см. Потрібен лише косинець.</p>"]]
  });
  def({
    id: "sws2", sz: "l-sws2", nr: "SWS 2", satz: "SWS", u: "km", einheit: ["km", "км"], tol: 0.3, boden: C.wasser,
    titel: ["Zwei Schiffe verlassen den Hafen", "Два кораблі виходять із порту"],
    text: ["<p>Zwei Schiffe fahren gleichzeitig vom Hafen H los. Sie fahren in verschiedene Richtungen. Zwischen den Richtungen liegt ein Winkel von <b>55°</b>.</p><p>Nach einer Stunde ist das Schiff A <b>9 km</b> vom Hafen entfernt. Das Schiff B ist <b>6 km</b> entfernt.</p><p><b>Wie weit sind die beiden Schiffe jetzt voneinander entfernt?</b></p>", "<p>Два кораблі одночасно виходять із порту H. Вони пливуть у різних напрямках. Між напрямками кут <b>55°</b>.</p><p>Через годину корабель A на відстані <b>9 км</b> від порту. Корабель B — на відстані <b>6 км</b>.</p><p><b>Яка тепер відстань між кораблями?</b></p>"],
    frage: ["Entfernung AB", "Відстань AB"], pts: ["H", "A", "B"], poly: ["H", "A", "B"],
    kon: (k) => { k.seg("H", "A", 9, 0, { lab: "9 km" }).ang("H", "A", 55, 1).mark("H", 6, "B", { lab: "6 km" }).join("A", "B").meas("A", "B"); },
    wert: (k) => k.d("A", "B"), erg: ["≈ 7,4 km", "≈ 7,4 км"],
    tri: (e) => ({ s: [["H", "A", "9 km", "g"], ["H", "B", "6 km", "g"], ["A", "B", e, "q"]], w: [["H", "A", "B", "55°"]] }),
    welt: (W, P, u) => { W.box([P.H[0] - 1.2, 0, P.H[2] + 0.4], 2.4, 0.25, 1.6, { c: 0xcfc6ae }); W.haus([P.H[0] - 1.6, 0.25, P.H[2] + 0.5], 0.9, 0.6, 0.7); W.boot(P.A, 0, 1.3); W.boot(P.B, 0.96, 1.3); },
    dreieck: ["<p>Der Hafen und die beiden Schiffe bilden das Dreieck HAB. Du kennst HA = 9 km und HB = 6 km.</p><p>Der Winkel 55° liegt beim Hafen. Er liegt <b>zwischen</b> den beiden Seiten.</p>", "<p>Порт і два кораблі утворюють трикутник HAB. Ти знаєш HA = 9 км і HB = 6 км.</p><p>Кут 55° лежить біля порту. Він лежить <b>між</b> цими двома сторонами.</p>"],
    geg: ["Seite HA = 9 km · Winkel bei H = 55° · Seite HB = 6 km", "сторона HA = 9 км · кут при H = 55° · сторона HB = 6 км"],
    antwort: ["Die beiden Schiffe sind etwa <b>7,4 km</b> voneinander entfernt.", "Відстань між кораблями — приблизно <b>7,4 км</b>."],
    hilfen: [["<p>Skizze: Der Hafen H ist eine Ecke. Von H gehen zwei Strecken aus: 9 km zu A und 6 km zu B. Bei H liegt der Winkel 55°. Gesucht ist AB.</p>", "<p>Ескіз: порт H — це вершина. Від H ідуть два відрізки: 9 км до A і 6 км до B. При H кут 55°. Шукаємо AB.</p>"],
    ["<p>Zwei Seiten und der Winkel dazwischen: Kongruenzsatz <b>SWS</b>.</p><p>Zeichne mit <b>1 cm für 1 km</b>. Beginne mit HA = 9 cm. Trage dann bei H den Winkel 55° an.</p>", "<p>Дві сторони і кут між ними: ознака <b>SWS</b>.</p><p>Кресли <b>1 см за 1 км</b>. Почни з HA = 9 см. Потім відклади при H кут 55°.</p>"]]
  });
  def({
    id: "sws3", sz: "l-sws3", nr: "SWS 3", satz: "SWS", u: "cm", einheit: ["cm", "см"], tol: 0.2, ebene: "wand", px: 200, boden: false,
    titel: ["Die Zeiger der Uhr", "Стрілки годинника"],
    text: ["<p>Eine Wanduhr zeigt genau <b>2 Uhr</b>. Der große Zeiger ist <b>4,5 cm</b> lang. Der kleine Zeiger ist <b>3 cm</b> lang.</p><p>Um 2 Uhr liegt zwischen den beiden Zeigern ein Winkel von <b>60°</b>.</p><p><b>Wie weit sind die beiden Zeigerspitzen voneinander entfernt?</b></p>", "<p>Настінний годинник показує рівно <b>2 годину</b>. Велика стрілка має довжину <b>4,5 см</b>. Мала стрілка — <b>3 см</b>.</p><p>О 2 годині між стрілками кут <b>60°</b>.</p><p><b>Яка відстань між кінчиками стрілок?</b></p>"],
    frage: ["Abstand AB", "Відстань AB"], pts: ["M", "A", "B"], poly: ["M", "A", "B"],
    kon: (k) => { k.seg("M", "A", 4.5, 90).ang("M", "A", 60, -1).mark("M", 3, "B").join("A", "B").meas("A", "B"); },
    wert: (k) => k.d("A", "B"), erg: ["≈ 4 cm", "≈ 4 см"],
    tri: (e) => ({ s: [["M", "A", "4,5 cm", "g"], ["M", "B", "3 cm", "g"], ["A", "B", e, "q"]], w: [["M", "A", "B", "60°"]] }),
    welt: (W, P, u) => { const g = W.zyl([0, 0, -0.35], 5.4, 0.2, { c: 0xfbf7ee }); g.rotation.x = Math.PI / 2; g.position.set(0, 0, -0.15); for (let i = 0; i < 12; i++) { const t = i * Math.PI / 6; W.punkt([4.9 * Math.sin(t), 4.9 * Math.cos(t), 0], { r: 0.25, c: 0x55606e }); } },
    dreieck: ["<p>Die Mitte M und die beiden Zeigerspitzen A und B bilden ein Dreieck. Die Zeiger sind zwei Seiten: 4,5 cm und 3 cm.</p><p>Der Winkel 60° liegt bei M. Er liegt <b>zwischen</b> den beiden Zeigern.</p>", "<p>Центр M і кінчики стрілок A і B утворюють трикутник. Стрілки — це дві сторони: 4,5 см і 3 см.</p><p>Кут 60° лежить при M. Він лежить <b>між</b> стрілками.</p>"],
    geg: ["Seite MA = 4,5 cm · Winkel bei M = 60° · Seite MB = 3 cm", "сторона MA = 4,5 см · кут при M = 60° · сторона MB = 3 см"],
    antwort: ["Die Zeigerspitzen sind etwa <b>4 cm</b> voneinander entfernt.", "Відстань між кінчиками стрілок — приблизно <b>4 см</b>."]
  });
  def({
    id: "sws4", sz: "l-sws4", nr: "SWS 4", satz: "SWS", f: 400, u: "m", rows: [3200, 2400], einheit: ["m", "м"], nk: 0, tol: 130,
    titel: ["Von der Hütte zum See und zum Gipfel", "Від хатини до озера і до вершини"],
    text: ["<p>An einer Berghütte H beginnen zwei gerade Wanderwege. Der eine Weg führt <b>3200 m</b> weit zum Gipfel G. Der andere führt <b>2400 m</b> weit zum See S.</p><p>Zwischen den beiden Wegen liegt ein Winkel von <b>110°</b>.</p><p>Eine Seilbahn soll den Gipfel direkt mit dem See verbinden. <b>Wie lang wird die Strecke von G nach S?</b></p>", "<p>Біля гірської хатини H починаються дві прямі стежки. Одна веде <b>3200 м</b> до вершини G. Друга веде <b>2400 м</b> до озера S.</p><p>Між стежками кут <b>110°</b>.</p><p>Канатна дорога має з’єднати вершину прямо з озером. <b>Яка довжина відрізка від G до S?</b></p>"],
    frage: ["Strecke GS", "Відрізок GS"], pts: ["H", "G", "S"], poly: ["H", "G", "S"],
    kon: (k) => { k.seg("H", "G", 8, 0, { lab: "3200 m" }).ang("H", "G", 110, 1).mark("H", 6, "S", { lab: "2400 m" }).join("G", "S").meas("G", "S"); },
    wert: (k) => k.d("G", "S") * 400, erg: ["≈ 4600 m", "≈ 4600 м"], umr: ["GS", 11.5],
    tri: (e) => ({ s: [["H", "G", "3200 m", "g"], ["H", "S", "2400 m", "g"], ["G", "S", e, "q"]], w: [["H", "G", "S", "110°"]] }),
    welt: (W, P, u) => { W.haus(P.H, 1.3 * u, 0.8 * u, 1.1 * u, { c: 0x9a6b43 }); W.zyl(P.G, 2.6 * u, 2.4 * u, { c: 0x9aa3ad, r2: 0.2 * u }); W.zyl([P.S[0], 0.01 * u, P.S[2]], 1.6 * u, 0.04 * u, { c: 0x4f9fe0 }); W.baum([P.H[0] + 3 * u, 0, P.H[2] - 3 * u], 1.8); W.baum([P.H[0] - 2 * u, 0, P.H[2] + 2 * u], 1.5); },
    dreieck: ["<p>Hütte, Gipfel und See bilden das Dreieck HGS. Du kennst HG = 3200 m und HS = 2400 m.</p><p>Der Winkel 110° liegt bei der Hütte. Er liegt <b>zwischen</b> den beiden Wegen.</p>", "<p>Хатина, вершина й озеро утворюють трикутник HGS. Ти знаєш HG = 3200 м і HS = 2400 м.</p><p>Кут 110° лежить біля хатини. Він лежить <b>між</b> стежками.</p>"],
    geg: ["Seite HG = 3200 m · Winkel bei H = 110° · Seite HS = 2400 m", "сторона HG = 3200 м · кут при H = 110° · сторона HS = 2400 м"],
    antwort: ["Die Strecke vom Gipfel zum See ist etwa <b>4600 m</b> lang. Das sind 4,6 km.", "Відрізок від вершини до озера має довжину приблизно <b>4600 м</b>. Це 4,6 км."]
  });

  /* ============================== WSW ============================== */
  def({
    id: "wsw1", sz: "l-wsw1", nr: "WSW 1", satz: "WSW", f: 2, u: "m", rows: [20], einheit: ["m", "м"], nk: 0, tol: 0.7, ebene: "wand",
    titel: ["Wie hoch ist der Baum?", "Яка висота дерева?"],
    text: ["<p>Tim will die Höhe eines Baumes bestimmen. Er legt sich <b>20 m</b> vom Baum entfernt auf den Boden (Punkt S).</p><p>Er peilt die Baumspitze T an. Die Blicklinie und der Boden bilden einen Winkel von <b>35°</b>. Der Baum steht senkrecht.</p><p><b>Wie hoch ist der Baum?</b></p>", "<p>Тім хоче визначити висоту дерева. Він лягає на землю за <b>20 м</b> від дерева (точка S).</p><p>Він наводить на верхівку T. Лінія погляду і земля утворюють кут <b>35°</b>. Дерево стоїть вертикально.</p><p><b>Яка висота дерева?</b></p>"],
    frage: ["Höhe FT", "Висота FT"], pts: ["S", "F", "T"], poly: ["S", "F", "T"],
    kon: (k) => { k.seg("S", "F", 10, 0, { lab: "20 m" }).ang("F", "S", 90, -1).ang("S", "F", 35, 1).cut("T", "r:F", "r:S", 0).meas("F", "T"); },
    wert: (k) => k.d("F", "T") * 2, erg: ["≈ 14 m", "≈ 14 м"], umr: ["FT", 7.0],
    tri: (e) => ({ s: [["S", "F", "20 m", "g"], ["S", "T", "", "n"], ["F", "T", e, "q"]], w: [["S", "F", "T", "35°", "", 2.2]], rw: [["F", "S", "T"]] }),
    welt: (W, P, u) => { W.zyl(P.F, 0.5, 6, { c: 0x7a5230, r2: 0.3 }); W.kugel([P.F[0], 9.5, 0], 4.6, { c: 0x3f8f4a }); W.figur([P.S[0] - 0.6, 0, 1.2], { k: 1.3 }); },
    dreieck: ["<p>Tim (S), der Fuß des Baumes (F) und die Spitze (T) bilden ein Dreieck.</p><p>Du kennst die Seite SF = 20 m. An dieser Seite liegen zwei Winkel: 35° bei S und <b>90°</b> bei F. Denn der Baum steht senkrecht.</p>", "<p>Тім (S), основа дерева (F) і верхівка (T) утворюють трикутник.</p><p>Ти знаєш сторону SF = 20 м. При цій стороні лежать два кути: 35° при S і <b>90°</b> при F. Бо дерево стоїть вертикально.</p>"],
    geg: ["Winkel bei S = 35° · Seite SF = 20 m · Winkel bei F = 90°", "кут при S = 35° · сторона SF = 20 м · кут при F = 90°"],
    antwort: ["Der Baum ist etwa <b>14 m</b> hoch.", "Дерево має висоту приблизно <b>14 м</b>."],
    hilfen: [["<p>Skizze von der Seite: Boden waagerecht, Baum senkrecht. S ist links, F ist der Fuß des Baumes, T die Spitze. Schreibe 20 m an SF. Trage 35° bei S ein. Wo ist der rechte Winkel?</p>", "<p>Ескіз збоку: земля горизонтально, дерево вертикально. S ліворуч, F — основа дерева, T — верхівка. Підпиши 20 м біля SF. Познач 35° при S. Де прямий кут?</p>"],
    ["<p>Eine Seite und die beiden Winkel an dieser Seite: Kongruenzsatz <b>WSW</b>. Der zweite Winkel ist der rechte Winkel bei F.</p><p>Maßstab: <b>1 cm für 2 m</b>. Dann ist SF = 10 cm.</p>", "<p>Сторона і два кути при ній: ознака <b>WSW</b>. Другий кут — прямий кут при F.</p><p>Масштаб: <b>1 см за 2 м</b>. Тоді SF = 10 см.</p>"]]
  });
  def({
    id: "wsw2", sz: "l-wsw2", nr: "WSW 2", satz: "WSW", f: 10, u: "m", rows: [60], einheit: ["m", "м"], nk: 0, tol: 2.6,
    titel: ["Wie breit ist der Fluss?", "Яка ширина річки?"],
    text: ["<p>Am anderen Ufer eines Flusses steht ein Baum C. Mia steht genau gegenüber am Punkt A. Sie geht am Ufer <b>60 m</b> weit bis zum Punkt B.</p><p>Bei A ist der Winkel zwischen dem Ufer und der Linie zum Baum <b>90°</b>. Bei B misst Mia <b>55°</b>.</p><p><b>Wie breit ist der Fluss?</b> Gesucht ist die Strecke AC.</p>", "<p>На другому березі річки стоїть дерево C. Мія стоїть точно навпроти в точці A. Вона проходить берегом <b>60 м</b> до точки B.</p><p>При A кут між берегом і лінією до дерева — <b>90°</b>. При B Мія вимірює <b>55°</b>.</p><p><b>Яка ширина річки?</b> Шукаємо відрізок AC.</p>"],
    frage: ["Breite AC", "Ширина AC"], pts: ["A", "B", "C"], poly: ["A", "B", "C"],
    kon: (k) => { k.seg("A", "B", 6, 0, { lab: "60 m" }).ang("A", "B", 90, 1).ang("B", "A", 55, -1).cut("C", "r:A", "r:B", 0).meas("A", "C"); },
    wert: (k) => k.d("A", "C") * 10, erg: ["≈ 86 m", "≈ 86 м"], umr: ["AC", 8.6],
    tri: (e) => ({ s: [["A", "B", "60 m", "g"], ["B", "C", "", "n"], ["A", "C", e, "q"]], w: [["B", "A", "C", "55°"]], rw: [["A", "B", "C"]] }),
    welt: (W, P, u) => { W.wasser([[-90, 0, -8], [160, 0, -8], [160, 0, -78], [-90, 0, -78]]); W.baum(P.C, 2.6); W.figur([P.A[0], 0, P.A[2] + 4], { k: 3 }); W.baum([110, 0, -95], 2); W.baum([-40, 0, -100], 2.3); },
    dreieck: ["<p>A, B und der Baum C bilden ein Dreieck. Du kennst die Seite AB = 60 m.</p><p>An dieser Seite liegen zwei Winkel: 90° bei A und 55° bei B.</p>", "<p>A, B і дерево C утворюють трикутник. Ти знаєш сторону AB = 60 м.</p><p>При цій стороні лежать два кути: 90° при A і 55° при B.</p>"],
    geg: ["Winkel bei A = 90° · Seite AB = 60 m · Winkel bei B = 55°", "кут при A = 90° · сторона AB = 60 м · кут при B = 55°"],
    antwort: ["Der Fluss ist etwa <b>86 m</b> breit.", "Ширина річки — приблизно <b>86 м</b>."],
    hilfen: [["<p>Skizze von oben: Das Ufer ist eine gerade Linie mit A und B. Der Baum C liegt auf der anderen Seite. Schreibe 60 m an AB. Trage 90° bei A und 55° bei B ein. Gesucht ist AC.</p>", "<p>Ескіз згори: берег — пряма лінія з точками A і B. Дерево C на другому боці. Підпиши 60 м біля AB. Познач 90° при A і 55° при B. Шукаємо AC.</p>"],
    ["<p>Eine Seite und die beiden Winkel an ihr: Kongruenzsatz <b>WSW</b>.</p><p>Maßstab: <b>1 cm für 10 m</b>. Dann ist AB = 6 cm. Die beiden neuen Linien schneiden sich im Punkt C.</p>", "<p>Сторона і два кути при ній: ознака <b>WSW</b>.</p><p>Масштаб: <b>1 см за 10 м</b>. Тоді AB = 6 см. Дві нові лінії перетинаються в точці C.</p>"]]
  });
  def({
    id: "wsw3", sz: "l-wsw3", nr: "WSW 3", satz: "WSW", f: 10, u: "m", rows: [100], einheit: ["m", "м"], nk: 0, tol: 2.6, ebene: "wand",
    titel: ["Wie hoch fliegt der Ballon?", "На якій висоті летить куля?"],
    text: ["<p>Ein Heißluftballon C schwebt über einem Feld. Anna (A) und Ben (B) stehen <b>100 m</b> voneinander entfernt. Der Ballon ist genau über der Linie zwischen ihnen.</p><p>Anna sieht den Ballon unter einem Winkel von <b>65°</b> zum Boden. Ben sieht ihn unter <b>50°</b>.</p><p><b>Wie hoch fliegt der Ballon?</b> Gesucht ist die Höhe von C senkrecht bis zum Boden.</p>", "<p>Повітряна куля C висить над полем. Анна (A) і Бен (B) стоять на відстані <b>100 м</b> одне від одного. Куля точно над лінією між ними.</p><p>Анна бачить кулю під кутом <b>65°</b> до землі. Бен бачить її під кутом <b>50°</b>.</p><p><b>На якій висоті летить куля?</b> Шукаємо висоту від C перпендикулярно до землі.</p>"],
    frage: ["Höhe CF", "Висота CF"], pts: ["A", "B", "C", "F"], poly: ["A", "B", "C"],
    kon: (k) => { k.seg("A", "B", 10, 0, { lab: "100 m" }).ang("A", "B", 65, 1).ang("B", "A", 50, -1).cut("C", "r:A", "r:B", 0).lot("C", "A", "B", "F").meas("C", "F", { off: 1 }); },
    wert: (k) => k.d("C", "F") * 10, erg: ["≈ 77 m", "≈ 77 м"], umr: ["CF", 7.7],
    tri: (e) => ({ s: [["A", "B", "100 m", "g"], ["A", "C", "", "n"], ["B", "C", "", "n"], ["C", "F", e, "q", 1]], w: [["A", "B", "C", "65°"], ["B", "A", "C", "50°"]], rw: [["F", "B", "C"]] }),
    welt: (W, P, u) => { W.kugel([P.C[0], P.C[1] + 9, 0], 8, { c: 0xe8a13a }); W.box([P.C[0], P.C[1] - 0.5, 0], 3, 2.5, 3, { c: 0x7a5230 }); W.figur([P.A[0], 0, 3], { k: 2.2 }); W.figur([P.B[0], 0, 3], { k: 2.2, c: 0xb5523b }); },
    dreieck: ["<p>Anna, Ben und der Ballon bilden das Dreieck ABC. Du kennst die Seite AB = 100 m und die beiden Winkel an ihr: 65° und 50°.</p><p>Die Höhe ist keine Dreiecksseite. Du zeichnest erst das Dreieck. Dann zeichnest du die Höhe ein.</p>", "<p>Анна, Бен і куля утворюють трикутник ABC. Ти знаєш сторону AB = 100 м і два кути при ній: 65° і 50°.</p><p>Висота не є стороною трикутника. Спочатку накресли трикутник. Потім проведи висоту.</p>"],
    geg: ["Winkel bei A = 65° · Seite AB = 100 m · Winkel bei B = 50°", "кут при A = 65° · сторона AB = 100 м · кут при B = 50°"],
    antwort: ["Der Ballon fliegt etwa <b>77 m</b> hoch.", "Куля летить на висоті приблизно <b>77 м</b>."]
  });
  def({
    id: "wsw4", sz: "l-wsw4", nr: "WSW 4", satz: "WSW", u: "km", einheit: ["km", "км"], tol: 0.3, boden: C.wasser,
    titel: ["Das Schiff vor der Küste", "Корабель біля узбережжя"],
    text: ["<p>An der Küste stehen zwei Beobachter A und B. Sie sind <b>8 km</b> voneinander entfernt. Beide sehen dasselbe Schiff S auf dem Meer.</p><p>Bei A liegt zwischen der Küstenlinie und der Blicklinie ein Winkel von <b>48°</b>. Bei B sind es <b>67°</b>.</p><p><b>Wie weit ist das Schiff vom Beobachter A entfernt?</b></p>", "<p>На узбережжі стоять два спостерігачі A і B. Відстань між ними <b>8 км</b>. Обидва бачать той самий корабель S у морі.</p><p>При A між лінією берега і лінією погляду кут <b>48°</b>. При B — <b>67°</b>.</p><p><b>Яка відстань від корабля до спостерігача A?</b></p>"],
    frage: ["Entfernung AS", "Відстань AS"], pts: ["A", "B", "S"], poly: ["A", "B", "S"],
    kon: (k) => { k.seg("A", "B", 8, 0, { lab: "8 km" }).ang("A", "B", 48, 1).ang("B", "A", 67, -1).cut("S", "r:A", "r:B", 0).meas("A", "S"); },
    wert: (k) => k.d("A", "S"), erg: ["≈ 8,1 km", "≈ 8,1 км"],
    tri: (e) => ({ s: [["A", "B", "8 km", "g"], ["B", "S", "", "n"], ["A", "S", e, "q"]], w: [["A", "B", "S", "48°"], ["B", "A", "S", "67°"]] }),
    welt: (W, P, u) => { W.flaeche([[-12, 0.01, 0.3], [22, 0.01, 0.3], [22, 0.01, 12], [-12, 0.01, 12]], { c: 0xe2d3a4, op: 1 }); W.boot(P.S, 0.4, 1.5); W.figur([P.A[0], 0, 0.6], { k: 1.3 }); W.figur([P.B[0], 0, 0.6], { k: 1.3, c: 0xb5523b }); },
    dreieck: ["<p>Die beiden Beobachter und das Schiff bilden das Dreieck ABS. Du kennst die Seite AB = 8 km.</p><p>An dieser Seite liegen die Winkel 48° (bei A) und 67° (bei B).</p>", "<p>Два спостерігачі й корабель утворюють трикутник ABS. Ти знаєш сторону AB = 8 км.</p><p>При цій стороні лежать кути 48° (при A) і 67° (при B).</p>"],
    geg: ["Winkel bei A = 48° · Seite AB = 8 km · Winkel bei B = 67°", "кут при A = 48° · сторона AB = 8 км · кут при B = 67°"],
    antwort: ["Das Schiff ist etwa <b>8,1 km</b> vom Beobachter A entfernt.", "Корабель на відстані приблизно <b>8,1 км</b> від спостерігача A."]
  });

  /* ============================== SsW ============================== */
  def({
    id: "ssw1", sz: "l-ssw1", nr: "SsW 1", satz: "SsW", u: "m", einheit: ["m", "м"], tol: 0.3, ebene: "wand", boden: C.platz,
    titel: ["Die Leiter der Feuerwehr", "Пожежна драбина"],
    text: ["<p>Eine Feuerwehrleiter ist <b>12 m</b> lang. Ihr Fuß L steht <b>4 m</b> vor der Hauswand. Die Hauswand steht senkrecht auf dem Boden.</p><p><b>Wie hoch reicht die Leiter an der Wand?</b> Gesucht ist die Strecke vom Wandfuß W bis zum oberen Ende T.</p>", "<p>Пожежна драбина має довжину <b>12 м</b>. Її основа L стоїть за <b>4 м</b> від стіни будинку. Стіна стоїть вертикально.</p><p><b>До якої висоти дістає драбина?</b> Шукаємо відрізок від низу стіни W до верхнього кінця T.</p>"],
    frage: ["Höhe WT", "Висота WT"], pts: ["W", "L", "T"], poly: ["W", "L", "T"],
    kon: (k) => { k.seg("W", "L", 4, 0, { lab: "4 m" }).ang("W", "L", 90, 1).arc("L", 12).cut("T", "r:W", "k:L", 0).join("L", "T").meas("W", "T"); },
    wert: (k) => k.d("W", "T"), erg: ["≈ 11,3 m", "≈ 11,3 м"],
    tri: (e) => ({ s: [["W", "L", "4 m", "g"], ["L", "T", "12 m", "g"], ["W", "T", e, "q"]], rw: [["W", "L", "T"]] }),
    welt: (W, P, u) => { W.box([-3, 0, 0], 6, 14, 8, { c: 0xe7d7bd }); W.box([P.L[0] + 2.2, 0, 0], 4.5, 1.6, 2.2, { c: 0xd6453d }); },
    dreieck: ["<p>Wandfuß W, Leiterfuß L und Leiterende T bilden ein Dreieck. Du kennst zwei Seiten: WL = 4 m und LT = 12 m.</p><p>Bei W ist ein rechter Winkel. Er liegt <b>nicht</b> zwischen den beiden Seiten. Er liegt <b>gegenüber der Leiter</b>. Die Leiter ist die <b>längere</b> Seite.</p>", "<p>Низ стіни W, основа драбини L і її кінець T утворюють трикутник. Ти знаєш дві сторони: WL = 4 м і LT = 12 м.</p><p>При W прямий кут. Він <b>не</b> лежить між цими сторонами. Він лежить <b>проти драбини</b>. Драбина — <b>довша</b> сторона.</p>"],
    geg: ["Seite WL = 4 m · Seite LT = 12 m · Winkel bei W = 90° (gegenüber der längeren Seite)", "сторона WL = 4 м · сторона LT = 12 м · кут при W = 90° (проти довшої сторони)"],
    antwort: ["Die Leiter reicht etwa <b>11,3 m</b> hoch.", "Драбина дістає до висоти приблизно <b>11,3 м</b>."],
    hilfen: [["<p>Skizze von der Seite: Boden waagerecht, Wand senkrecht. Die Leiter lehnt schräg. Schreibe 4 m an den Boden und 12 m an die Leiter. Wo ist der rechte Winkel?</p>", "<p>Ескіз збоку: земля горизонтально, стіна вертикально. Драбина стоїть похило. Підпиши 4 м біля землі та 12 м біля драбини. Де прямий кут?</p>"],
    ["<p>Zwei Seiten und ein Winkel. Der Winkel liegt gegenüber der längeren Seite: Kongruenzsatz <b>SsW</b>.</p><p>Zeichne mit <b>1 cm für 1 m</b>. Zeichne WL und den rechten Winkel bei W. Die Leiter trägst du mit dem Zirkel ab: Kreisbogen um L mit 12 cm.</p>", "<p>Дві сторони і кут. Кут лежить проти довшої сторони: ознака <b>SsW</b>.</p><p>Кресли <b>1 см за 1 м</b>. Накресли WL і прямий кут при W. Драбину відклади циркулем: дуга навколо L радіусом 12 см.</p>"]]
  });
  def({
    id: "ssw2", sz: "l-ssw2", nr: "SsW 2", satz: "SsW", u: "km", einheit: ["km", "км"], tol: 0.3,
    titel: ["Der neue Radweg", "Нова велодоріжка"],
    text: ["<p>Vom Dorf A führt eine gerade Straße <b>4 km</b> weit zur Mühle B. Von der Mühle führt eine gerade Straße <b>6 km</b> weit zum See C.</p><p>Ein neuer Radweg soll gerade vom Dorf A zum See C führen. Im Dorf A liegt zwischen der Straße zur Mühle und dem Radweg ein Winkel von <b>50°</b>.</p><p><b>Wie lang wird der Radweg?</b></p>", "<p>Від села A пряма дорога веде <b>4 км</b> до млина B. Від млина пряма дорога веде <b>6 км</b> до озера C.</p><p>Нова велодоріжка має вести прямо від села A до озера C. У селі A між дорогою до млина і велодоріжкою кут <b>50°</b>.</p><p><b>Яка буде довжина велодоріжки?</b></p>"],
    frage: ["Radweg AC", "Велодоріжка AC"], pts: ["A", "B", "C"], poly: ["A", "B", "C"],
    kon: (k) => { k.seg("A", "B", 4, 0, { lab: "4 km" }).ang("A", "B", 50, 1).arc("B", 6).cut("C", "r:A", "k:B", 0).join("B", "C").meas("A", "C"); },
    wert: (k) => k.d("A", "C"), erg: ["≈ 7,7 km", "≈ 7,7 км"],
    tri: (e) => ({ s: [["A", "B", "4 km", "g"], ["B", "C", "6 km", "g"], ["A", "C", e, "q"]], w: [["A", "B", "C", "50°"]] }),
    welt: (W, P, u) => { W.haus([P.A[0] - 0.5, 0, P.A[2] + 0.5], 0.5, 0.35, 0.45); W.haus([P.A[0] - 1.1, 0, P.A[2] - 0.2], 0.45, 0.3, 0.4, { c: 0xd9e2ee }); W.zyl([P.B[0] + 0.5, 0, P.B[2] + 0.4], 0.25, 0.8, { c: 0xe7d7bd, r2: 0.18 }); W.zyl([P.C[0] + 0.9, 0.01, P.C[2] - 0.6], 1.0, 0.02, { c: 0x4f9fe0 }); },
    dreieck: ["<p>Dorf, Mühle und See bilden das Dreieck ABC. Du kennst AB = 4 km und BC = 6 km.</p><p>Der Winkel 50° liegt bei A. Er liegt <b>gegenüber</b> der Seite BC. Die Seite BC ist die <b>längere</b> der beiden Seiten.</p>", "<p>Село, млин і озеро утворюють трикутник ABC. Ти знаєш AB = 4 км і BC = 6 км.</p><p>Кут 50° лежить при A. Він лежить <b>проти</b> сторони BC. Сторона BC — <b>довша</b> з двох.</p>"],
    geg: ["Seite AB = 4 km · Seite BC = 6 km · Winkel bei A = 50° (gegenüber der längeren Seite)", "сторона AB = 4 км · сторона BC = 6 км · кут при A = 50° (проти довшої сторони)"],
    antwort: ["Der Radweg wird etwa <b>7,7 km</b> lang.", "Велодоріжка матиме довжину приблизно <b>7,7 км</b>."],
    hilfen: [["<p>Skizze: Dreieck ABC. Schreibe 4 km an AB und 6 km an BC. Trage 50° bei A ein. Gesucht ist AC. Prüfe: Liegt der Winkel zwischen den beiden bekannten Seiten?</p>", "<p>Ескіз: трикутник ABC. Підпиши 4 км біля AB і 6 км біля BC. Познач 50° при A. Шукаємо AC. Перевір: чи лежить кут між двома відомими сторонами?</p>"],
    ["<p>Der Winkel liegt nicht zwischen den Seiten. Er liegt gegenüber der längeren Seite BC: Kongruenzsatz <b>SsW</b>.</p><p>Zeichne mit <b>1 cm für 1 km</b>. Zeichne AB und den Winkel bei A. Die Seite BC trägst du mit dem Zirkel ab: Kreisbogen um B mit 6 cm.</p>", "<p>Кут не лежить між сторонами. Він лежить проти довшої сторони BC: ознака <b>SsW</b>.</p><p>Кресли <b>1 см за 1 км</b>. Накресли AB і кут при A. Сторону BC відклади циркулем: дуга навколо B радіусом 6 см.</p>"]]
  });
  def({
    id: "ssw3", sz: "l-ssw3", nr: "SsW 3", satz: "SsW", u: "m", einheit: ["m", "м"], tol: 0.2, ebene: "wand", boden: false,
    titel: ["Der Mast des Segelboots", "Щогла вітрильника"],
    text: ["<p>Der Mast eines Segelboots ist <b>8 m</b> hoch. Er steht senkrecht auf dem Deck. Von der Mastspitze T führt ein <b>10 m</b> langes Drahtseil schräg nach vorn zum Bug B.</p><p><b>Wie weit ist der Bug vom Mastfuß M entfernt?</b></p>", "<p>Щогла вітрильника має висоту <b>8 м</b>. Вона стоїть вертикально на палубі. Від верхівки щогли T натягнуто трос завдовжки <b>10 м</b> навскіс уперед до носа човна B.</p><p><b>Яка відстань від носа до основи щогли M?</b></p>"],
    frage: ["Strecke MB", "Відрізок MB"], pts: ["M", "T", "B"], poly: ["M", "T", "B"],
    kon: (k) => { k.seg("M", "T", 8, 90, { lab: "8 m" }).ang("M", "T", 90, -1).arc("T", 10).cut("B", "r:M", "k:T", 0).join("T", "B").meas("M", "B"); },
    wert: (k) => k.d("M", "B"), erg: ["≈ 6 m", "≈ 6 м"],
    tri: (e) => ({ s: [["M", "T", "8 m", "g"], ["T", "B", "10 m", "g"], ["M", "B", e, "q"]], rw: [["M", "T", "B"]] }),
    welt: (W, P, u) => { W.box([1.5, -1.0, 0], 70, 0.2, 50, { c: 0x5fa8e0 }); W.box([1.5, -1.1, 0], 10.5, 1.1, 3, { c: 0xf4f1ea }); W.zyl([0, 0, 0.05], 0.12, 8, { c: 0x7a5230 }); W.flaeche([[-0.2, 7.6, 0.02], [-0.2, 1, 0.02], [-3.4, 1, 0.02]], { c: 0xffffff, op: 0.9 }); },
    dreieck: ["<p>Mastfuß M, Mastspitze T und Bug B bilden ein Dreieck. Du kennst MT = 8 m und TB = 10 m.</p><p>Bei M ist ein rechter Winkel. Er liegt <b>gegenüber</b> dem Seil TB. Das Seil ist die <b>längere</b> Seite.</p>", "<p>Основа щогли M, верхівка T і ніс B утворюють трикутник. Ти знаєш MT = 8 м і TB = 10 м.</p><p>При M прямий кут. Він лежить <b>проти</b> троса TB. Трос — <b>довша</b> сторона.</p>"],
    geg: ["Seite MT = 8 m · Seite TB = 10 m · Winkel bei M = 90° (gegenüber der längeren Seite)", "сторона MT = 8 м · сторона TB = 10 м · кут при M = 90° (проти довшої сторони)"],
    antwort: ["Der Bug ist etwa <b>6 m</b> vom Mastfuß entfernt.", "Ніс човна на відстані приблизно <b>6 м</b> від основи щогли."]
  });
  def({
    id: "ssw4", sz: "l-ssw4", nr: "SsW 4", satz: "SsW", f: 10, u: "m", rows: [90, 120], einheit: ["m", "м"], nk: 0, tol: 3.2,
    titel: ["Wege im Park", "Доріжки в парку"],
    text: ["<p>Im Park führt ein gerader Weg vom Eingang E <b>90 m</b> weit zum Brunnen B. Vom Brunnen führt ein gerader Weg <b>120 m</b> weit zum Spielplatz S.</p><p>Ein dritter Weg soll gerade vom Eingang E zum Spielplatz S führen. Am Eingang liegt zwischen dem Weg zum Brunnen und dem neuen Weg ein Winkel von <b>70°</b>.</p><p><b>Wie lang wird der neue Weg?</b></p>", "<p>У парку пряма доріжка веде від входу E <b>90 м</b> до фонтана B. Від фонтана пряма доріжка веде <b>120 м</b> до ігрового майданчика S.</p><p>Третя доріжка має вести прямо від входу E до майданчика S. Біля входу між доріжкою до фонтана і новою доріжкою кут <b>70°</b>.</p><p><b>Яка буде довжина нової доріжки?</b></p>"],
    frage: ["Weg ES", "Доріжка ES"], pts: ["E", "B", "S"], poly: ["E", "B", "S"],
    kon: (k) => { k.seg("E", "B", 9, 0, { lab: "90 m" }).ang("E", "B", 70, 1).arc("B", 12).cut("S", "r:E", "k:B", 0).join("B", "S").meas("E", "S"); },
    wert: (k) => k.d("E", "S") * 10, erg: ["≈ 116 m", "≈ 116 м"], umr: ["ES", 11.6],
    tri: (e) => ({ s: [["E", "B", "90 m", "g"], ["B", "S", "120 m", "g"], ["E", "S", e, "q"]], w: [["E", "B", "S", "70°"]] }),
    welt: (W, P, u) => { W.zyl(P.B, 6, 1.5, { c: 0x9aa3ad }); W.zyl([P.B[0], 1.5, P.B[2]], 5, 0.3, { c: 0x4f9fe0 }); W.box([P.S[0] + 10, 0, P.S[2] - 8], 10, 0.4, 10, { c: 0xe2d3a4 }); W.baum([40, 0, -45], 2.2); W.baum([70, 0, -70], 2.6); W.baum([20, 0, -85], 2); W.baum([-15, 0, -30], 2.4); },
    dreieck: ["<p>Eingang, Brunnen und Spielplatz bilden das Dreieck EBS. Du kennst EB = 90 m und BS = 120 m.</p><p>Der Winkel 70° liegt bei E. Er liegt <b>gegenüber</b> der Seite BS. Die Seite BS ist die <b>längere</b> Seite.</p>", "<p>Вхід, фонтан і майданчик утворюють трикутник EBS. Ти знаєш EB = 90 м і BS = 120 м.</p><p>Кут 70° лежить при E. Він лежить <b>проти</b> сторони BS. Сторона BS — <b>довша</b>.</p>"],
    geg: ["Seite EB = 90 m · Seite BS = 120 m · Winkel bei E = 70° (gegenüber der längeren Seite)", "сторона EB = 90 м · сторона BS = 120 м · кут при E = 70° (проти довшої сторони)"],
    antwort: ["Der neue Weg wird etwa <b>116 m</b> lang.", "Нова доріжка матиме довжину приблизно <b>116 м</b>."]
  });
})(window.KG);
