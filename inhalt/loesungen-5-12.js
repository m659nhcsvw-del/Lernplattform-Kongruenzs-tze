/* loesungen-5-12.js — 3D-Musterlösungen zu den Aufgaben 5 bis 12 („Kongruenz – Anwendungen“)
   Alle Lösungen benutzen nur Kongruenzsätze: Dreieck erkennen → eindeutig? → maßstäblich zeichnen → messen → umrechnen. */
(function (KG) {
  "use strict";
  const z = KG.z;
  const EIN = { m: ["m", "м"], km: ["km", "км"], cm: ["cm", "см"] };
  /* Standard-Schritte */
  KG.H = {
    mst: function (k, f, u, rows, extra) {
      const U = EIN[u], calc = (i) => rows.map((r) => `<div>${z(r)} ${U[i]} : ${f} = <b>${z(r / f)} ${EIN.cm[i]}</b></div>`).join("");
      k.note({
        t: ["Maßstab wählen", "Обери масштаб"],
        b: [`<p>Die Wirklichkeit ist zu groß für dein Heft. Du zeichnest alles kleiner.</p><p><b>1 cm im Heft ≙ ${f} ${U[0]} in Wirklichkeit.</b></p><p>Teile jede Länge durch ${f}. Die Winkel bleiben gleich groß.</p>${extra ? extra[0] : ""}`,
          `<p>Справжні розміри завеликі для зошита. Ти креслиш усе меншим.</p><p><b>1 см у зошиті ≙ ${f} ${U[1]} насправді.</b></p><p>Поділи кожну довжину на ${f}. Кути залишаються такими самими.</p>${extra ? extra[1] : ""}`],
        calc: [`<div class="cap">Umrechnen ins Heft</div>` + calc(0), `<div class="cap">Перерахунок для зошита</div>` + calc(1)]
      });
    },
    umr: function (k, seg, cm, f, u, extra) {
      const U = EIN[u], val = Math.round(cm * f * 100) / 100;
      k.note({
        t: ["Umrechnen in die Wirklichkeit", "Перерахунок у справжні розміри"],
        b: [`<p>Du hast gemessen: ${seg} ≈ <b>${z(cm)} cm</b>.</p><p>Rechne mit dem Maßstab zurück. Multipliziere mit ${f}.</p>${extra ? extra[0] : ""}`, `<p>Ти виміряв(ла): ${seg} ≈ <b>${z(cm)} см</b>.</p><p>Перерахуй за масштабом назад. Помнож на ${f}.</p>${extra ? extra[1] : ""}`],
        calc: [`<div>${z(cm)} cm · ${f} = <span class="res">${z(val)} ${U[0]}</span></div>`, `<div>${z(cm)} см · ${f} = <span class="res">${z(val)} ${U[1]}</span></div>`]
      });
      return val;
    },
    ans: (de, uk) => [`<div class="kg-answer"><b>Antwort:</b> ${de}</div>`, `<div class="kg-answer"><b>Відповідь:</b> ${uk}</div>`],
    satz: function (name, de, uk) {
      return [`<div class="cap">Welcher Kongruenzsatz passt?</div>${de}<div class="res">→ Kongruenzsatz ${name}. Das Dreieck ist eindeutig.</div>`, `<div class="cap">Яка ознака підходить?</div>${uk}<div class="res">→ Ознака ${name}. Трикутник однозначний.</div>`];
    },
    plus: (a, b) => [a[0] + b[0], a[1] + b[1]]
  };
  const H = KG.H;

  /* ===================== Aufgabe 5: WLAN ===================== */
  KG.szene("a5", function (S) {
    S.titel = ["Aufgabe 5", "Завдання 5"];
    S.welt(function (W) {
      W.mass(30, [21, 4, -9]); W.boden({ c: 0xa9c79a });
      const P = W.quader([0, 0, 0], 42, 18, 10);
      W.punkt(P.A, { c: 0x2fb87a, r: 0.3 }); W.label(["A · Router", "A · роутер"], P.A, "g", [0, 20]);
      W.tag("dim"); W.label(["Länge 42 m", "довжина 42 м"], [21, 0, 0], "n", [0, 16]); W.label(["Breite 18 m", "ширина 18 м"], [42, 0, -9], "n", [44, 4]); W.label(["Höhe 10 m", "висота 10 м"], [42, 5, -18], "n", [40, 0]);
      W.tag("ziel"); W.punkt(P.G, { c: 0xe8357f, r: 0.3 }); W.linie(P.A, P.G, { c: 0xe8357f, r: 0.07 }); W.label(["G · Klassenraum oben", "G · клас угорі"], P.G, "m", [0, -18]);
      W.tag("t1"); W.dreieck({ A: P.A, B: P.B, C: P.C }, { fl: ["A", "B", "C"], s: [["A", "B", "42 m", "g"], ["B", "C", "18 m", "g"], ["A", "C", "AC = ?", "q"]], rw: [["B", "A", "C"]], n: { A: "" } });
      W.tag("t2"); W.dreieck({ A: P.A, C: P.C, G: P.G }, { fl: ["A", "C", "G"], flc: 0xff8a1f, s: [["A", "C", "AC ≈ 45,5 m", "g"], ["C", "G", "10 m", "g"]], rw: [["C", "A", "G"]], n: { A: "", G: "" } });
      W.tag("frage"); W.label("AG = ?", [21, 5, -9], "m", [-10, -16]);
      W.tag("erg"); W.label(["AG ≈ 47 m", "AG ≈ 47 м"], [21, 5, -9], "m", [-10, -16]);
    });
    S.w({ zeige: "dim", t: ["Die Situation verstehen", "Зрозумій ситуацію"], b: ["<p>Das Schulgebäude ist ein <b>Quader</b>. Es ist 42 m lang, 18 m breit und 10 m hoch.</p><p>Der Router steht im Erdgeschoss, also ganz unten. Das Signal soll auch ganz oben ankommen.</p><p>Die Reichweite ist 50 m. Das ist eine <b>Luftlinie</b>. Das Signal läuft schräg durch das Gebäude.</p><p>Dreh das Modell mit dem Finger oder der Maus.</p>", "<p>Шкільна будівля — це <b>прямокутний паралелепіпед</b>. Довжина 42 м, ширина 18 м, висота 10 м.</p><p>Роутер стоїть на першому поверсі, тобто внизу. Сигнал має дійти й до верхнього поверху.</p><p>Дальність — 50 м. Це <b>пряма лінія в повітрі</b>. Сигнал іде навскіс через будівлю.</p><p>Обертай модель пальцем або мишкою.</p>"] });
    S.w({ zeige: "ziel frage", t: ["Der schwierigste Fall", "Найскладніший випадок"], b: ["<p>Wir prüfen den schwierigsten Fall. Der Router steht in der Ecke <b>A</b>. Der Klassenraum liegt in der Ecke <b>G</b>, oben und gegenüber.</p><p>Weiter können zwei Punkte im Gebäude nicht auseinander liegen.</p><p>Die <span class='tm'>rote Strecke AG</span> läuft schräg durch den Raum. Du kannst sie nicht direkt messen.</p><p><b>Plan:</b> Wir bauen zwei Dreiecke. Jedes Dreieck zeichnen wir ins Heft.</p>", "<p>Перевіримо найскладніший випадок. Роутер стоїть у куті <b>A</b>. Клас лежить у куті <b>G</b>, угорі навпроти.</p><p>Далі одна від одної дві точки в будівлі лежати не можуть.</p><p><span class='tm'>Червоний відрізок AG</span> іде навскіс через простір. Його не можна виміряти прямо.</p><p><b>План:</b> будуємо два трикутники. Кожен креслимо в зошиті.</p>"] });
    S.w({ zeige: "ziel t1", view: { th: 0.25, ph: 0.75 }, t: ["Dreieck 1 liegt auf dem Boden", "Трикутник 1 лежить на підлозі"], b: ["<p>Das <span class='tb'>blaue Dreieck ABC</span> liegt auf dem Fußboden.</p><p>Du kennst zwei Seiten: AB = 42 m und BC = 18 m. Bei B stoßen zwei Wände aneinander. Dort ist ein <b>rechter Winkel (90°)</b>.</p><p>Der Winkel liegt <b>zwischen</b> den beiden Seiten.</p>", "<p><span class='tb'>Синій трикутник ABC</span> лежить на підлозі.</p><p>Ти знаєш дві сторони: AB = 42 м і BC = 18 м. У точці B сходяться дві стіни. Там <b>прямий кут (90°)</b>.</p><p>Кут лежить <b>між</b> цими двома сторонами.</p>"],
      calc: H.satz("SWS", "<div>Seite AB = 42 m · Winkel bei B = 90° · Seite BC = 18 m</div>", "<div>сторона AB = 42 м · кут при B = 90° · сторона BC = 18 м</div>") });
    const k = S.kon();
    H.mst(k, 5, "m", [42, 18, 10]);
    k.seg("A", "B", 8.4, 0, { lab: "42 m" }); k.ang("B", "A", 90, -1); k.mark("B", 3.6, "C", { lab: "18 m" });
    k.join("A", "C", { x: ["<p>Das Dreieck ABC ist fertig. AC ist die Diagonale des Fußbodens.</p>", "<p>Трикутник ABC готовий. AC — це діагональ підлоги.</p>"] });
    k.meas("A", "C", { innen: true, x: ["<p>In Wirklichkeit: 9,1 · 5 = 45,5 m.</p>", "<p>Насправді: 9,1 · 5 = 45,5 м.</p>"] });
    S.w({ zeige: "ziel t2", view: { th: 0.95, ph: 1.15 }, t: ["Dreieck 2 steht senkrecht", "Трикутник 2 стоїть вертикально"], b: ["<p>Das <span class='to'>orange Dreieck ACG</span> steht senkrecht auf dem Boden.</p><p>Die Seite AC kennst du jetzt aus deiner Zeichnung. Die Kante CG ist die Höhe: 10 m. Die Kante steht senkrecht auf dem Boden. Bei C ist also wieder ein <b>rechter Winkel</b>.</p>", "<p><span class='to'>Помаранчевий трикутник ACG</span> стоїть вертикально на підлозі.</p><p>Сторону AC ти вже знаєш зі свого креслення. Ребро CG — це висота: 10 м. Ребро стоїть перпендикулярно до підлоги. Отже, при C знову <b>прямий кут</b>.</p>"],
      calc: H.satz("SWS", "<div>Seite AC (gezeichnet) · Winkel bei C = 90° · Seite CG = 10 m</div>", "<div>сторона AC (накреслена) · кут при C = 90° · сторона CG = 10 м</div>") });
    k.ang("C", "A", 90, -1, { x: ["<p>Du zeichnest das zweite Dreieck direkt an die Seite AC. So musst du AC nicht neu abmessen.</p>", "<p>Другий трикутник креслимо прямо на стороні AC. Так не треба відміряти AC заново.</p>"] });
    k.mark("C", 2, "G", { lab: "10 m" }); k.join("A", "G"); k.meas("A", "G");
    H.umr(k, "AG", 9.4, 5, "m");
    S.w({ zeige: "ziel erg", auto: true, t: ["Vergleichen und antworten", "Порівняй і дай відповідь"], b: H.plus(H.ans("Ja, der Router kann im Lehrerzimmer stehen. Die weiteste Strecke im Gebäude ist etwa <b>47 m</b> lang. Das ist weniger als 50 m. Alle Räume sind näher am Router als die Ecke G.", "Так, роутер може стояти в учительській. Найдовша відстань у будівлі — приблизно <b>47 м</b>. Це менше ніж 50 м. Усі кімнати ближче до роутера, ніж кут G."), ["<p><b>Dein Vorgehen:</b> Zwei Dreiecke suchen. Beide sind durch SWS eindeutig. Zeichnen, messen, umrechnen, vergleichen.</p><p>Beim Zeichnen kann 1 mm Fehler passieren. Das sind hier 0,5 m. Auch dann reicht es noch.</p>", "<p><b>Твій шлях:</b> знайти два трикутники. Обидва однозначні за SWS. Накреслити, виміряти, перерахувати, порівняти.</p><p>Під час креслення можлива похибка 1 мм. Тут це 0,5 м. Навіть тоді вистачає.</p>"]), calc: ["<div>47 m &lt; 50 m ✓</div>", "<div>47 м &lt; 50 м ✓</div>"] });
  });

  /* ===================== Aufgabe 6: Würfel ===================== */
  KG.szene("a6", function (S) {
    S.titel = ["Aufgabe 6", "Завдання 6"];
    S.welt(function (W) {
      W.mass(4.2, [2, 2, -2]);
      const P = W.quader([0, 0, 0], 4, 4, 4, { op: 0.12 });
      W.tag("rd"); W.linie(P.A, P.G, { c: 0xe8357f, r: 0.07 }); W.punkt(P.A, { c: 0xe8357f }); W.punkt(P.G, { c: 0xe8357f }); W.label("A", P.A, "n", [-12, 12]); W.label("G", P.G, "n", [12, -12]);
      W.tag("frage"); W.label(["Raumdiagonale AG = ?", "діагональ куба AG = ?"], [2, 2, -2], "m", [0, -16]);
      W.tag("t1"); W.dreieck({ A: P.A, B: P.B, C: P.C }, { fl: ["A", "B", "C"], s: [["A", "B", "4 cm", "g"], ["B", "C", "4 cm", "g"], ["A", "C", "", "q"]], rw: [["B", "A", "C"]], n: { A: "" } });
      W.tag("t2"); W.dreieck({ A: P.A, C: P.C, G: P.G }, { fl: ["A", "C", "G"], flc: 0xff8a1f, s: [["A", "C", "AC", "g"], ["C", "G", "4 cm", "g"]], rw: [["C", "A", "G"]], n: { A: "", G: "" } });
      W.tag("erg"); W.label(["AG ≈ 6,9 cm", "AG ≈ 6,9 см"], [2, 2, -2], "m", [0, -16]);
    });
    S.w({ zeige: "rd frage", auto: true, t: ["a) Ronjas Fehler", "a) Помилка Роні"], b: ["<p>Ronja misst im <b>Schrägbild</b>. Das geht nicht.</p><p>Im Schrägbild sind nur die Kanten richtig lang, die nach rechts oder nach oben laufen. Alle Kanten nach hinten sind <b>verkürzt</b> und schräg gezeichnet.</p><p>Die Raumdiagonale läuft auch nach hinten. Ihre Länge im Bild ist deshalb <b>falsch</b>.</p><p>Schau auf das Modell: Es dreht sich. Die rote Strecke sieht jedes Mal anders lang aus. So ist es auch im Schrägbild.</p>", "<p>Роня вимірює на <b>косому зображенні</b> (Schrägbild). Так не можна.</p><p>На косому зображенні правильну довжину мають лише ребра, що йдуть праворуч або вгору. Усі ребра, що йдуть углиб, <b>скорочені</b> й накреслені навскіс.</p><p>Діагональ куба теж іде вглиб. Тому її довжина на малюнку <b>неправильна</b>.</p><p>Подивись на модель: вона обертається. Червоний відрізок щоразу має іншу довжину. Так само і на косому зображенні.</p>"] });
    S.w({ zeige: "rd t1", view: { th: 0.25, ph: 0.7 }, t: ["b) Dreieck 1: das halbe Quadrat", "b) Трикутник 1: половина квадрата"], b: ["<p>Wir brauchen Dreiecke in <b>echter Größe</b>.</p><p>Das <span class='tb'>blaue Dreieck ABC</span> liegt auf dem Boden des Würfels. Es ist ein halbes Quadrat.</p><p>AB = 4 cm, BC = 4 cm. Bei B ist ein rechter Winkel. Er liegt zwischen den beiden Seiten.</p>", "<p>Нам потрібні трикутники у <b>справжньому розмірі</b>.</p><p><span class='tb'>Синій трикутник ABC</span> лежить на дні куба. Це половина квадрата.</p><p>AB = 4 см, BC = 4 см. При B прямий кут. Він лежить між цими двома сторонами.</p>"],
      calc: H.satz("SWS", "<div>AB = 4 cm · Winkel bei B = 90° · BC = 4 cm</div>", "<div>AB = 4 см · кут при B = 90° · BC = 4 см</div>") });
    const k = S.kon();
    k.seg("A", "B", 4, 0, { x: ["<p>Wir zeichnen in echter Größe. Ein Maßstab ist nicht nötig.</p>", "<p>Креслимо у справжньому розмірі. Масштаб не потрібен.</p>"] });
    k.ang("B", "A", 90, -1); k.mark("B", 4, "C");
    k.join("A", "C", { x: ["<p>AC ist die Diagonale des Quadrats.</p>", "<p>AC — це діагональ квадрата.</p>"] });
    k.meas("A", "C", { innen: true });
    S.w({ zeige: "rd t2", view: { th: 0.95, ph: 1.15 }, t: ["Dreieck 2: mit der Seitenkante", "Трикутник 2: з бічним ребром"], b: ["<p>Das <span class='to'>orange Dreieck ACG</span> steht senkrecht im Würfel.</p><p>AC hast du gezeichnet. CG ist eine Seitenkante: 4 cm. Die Kante steht senkrecht auf dem Boden. Bei C ist ein rechter Winkel.</p><p>Die dritte Seite ist die Raumdiagonale AG.</p>", "<p><span class='to'>Помаранчевий трикутник ACG</span> стоїть вертикально в кубі.</p><p>AC ти вже накреслив(ла). CG — це бічне ребро: 4 см. Ребро перпендикулярне до дна. При C прямий кут.</p><p>Третя сторона — це діагональ куба AG.</p>"],
      calc: H.satz("SWS", "<div>AC (gezeichnet) · Winkel bei C = 90° · CG = 4 cm</div>", "<div>AC (накреслена) · кут при C = 90° · CG = 4 см</div>") });
    k.ang("C", "A", 90, -1); k.mark("C", 4, "G"); k.join("A", "G"); k.meas("A", "G");
    S.w({ zeige: "rd erg", auto: true, t: ["Antwort", "Відповідь"], b: H.ans("Die Raumdiagonale ist etwa <b>6,9 cm</b> lang. Ronjas Wert 6,3 cm ist falsch. Im Schrägbild darf man schräge Strecken nicht messen.", "Діагональ куба має довжину приблизно <b>6,9 см</b>. Значення Роні 6,3 см неправильне. На косому зображенні не можна вимірювати похилі відрізки.") });
  });

  /* ===================== Aufgabe 7: Quader ===================== */
  KG.szene("a7", function (S) {
    S.titel = ["Aufgabe 7", "Завдання 7"];
    S.welt(function (W) {
      W.mass(8, [5, 2.5, -4]);
      const P = W.quader([0, 0, 0], 10, 8, 5, { op: 0.1 });
      "ABCDEFGH".split("").forEach((n) => W.label(n, P[n], "n", [P[n][0] > 5 ? 12 : -12, P[n][1] > 2 ? -12 : 12]));
      W.tag("dim"); W.label(["10 cm", "10 см"], [5, 0, 0], "n", [0, 16]); W.label(["8 cm", "8 см"], [10, 0, -4], "n", [26, 4]); W.label(["5 cm", "5 см"], [10, 2.5, -8], "n", [26, 0]);
      W.tag("rd"); [["A", "G", 0xe8357f], ["B", "H", 0x2f80ed], ["C", "E", 0x2fb87a], ["D", "F", 0xff8a1f]].forEach((d) => W.linie(P[d[0]], P[d[1]], { c: d[2], r: 0.06 }));
      W.tag("bd"); W.flaeche([P.A, P.B, P.C], { c: 0x2f80ed, op: 0.3 }); W.flaeche([P.B, P.A, P.D], { c: 0xff8a1f, op: 0.3 }); W.linie(P.A, P.C, { c: 0x2f80ed, r: 0.07 }); W.linie(P.B, P.D, { c: 0xff8a1f, r: 0.07 }); W.rw(P.B, P.A, P.C); W.rw(P.A, P.B, P.D);
      W.tag("st"); W.flaeche([P.A, P.C, P.G], { c: 0xe8357f, op: 0.28 }); W.flaeche([P.B, P.D, P.H], { c: 0x2f80ed, op: 0.28 }); W.linie(P.A, P.G, { c: 0xe8357f, r: 0.07 }); W.linie(P.B, P.H, { c: 0x2f80ed, r: 0.07 }); W.linie(P.A, P.C, { c: 0x3a4a5e }); W.linie(P.B, P.D, { c: 0x3a4a5e }); W.rw(P.C, P.A, P.G); W.rw(P.D, P.B, P.H);
      W.tag("erg"); W.linie(P.A, P.G, { c: 0xe8357f, r: 0.08 }); W.label(["AG ≈ 13,7 cm", "AG ≈ 13,7 см"], [5, 2.5, -4], "m", [0, -16]);
    });
    S.w({ zeige: "dim rd", auto: true, t: ["Die vier Raumdiagonalen", "Чотири діагоналі паралелепіпеда"], b: ["<p>Der Quader ist 10 cm lang, 8 cm breit und 5 cm hoch.</p><p>Eine <b>Raumdiagonale</b> läuft von einer Ecke quer durch den Quader zur Ecke gegenüber. Es gibt vier: AG, BH, CE und DF.</p><p><b>Frage a):</b> Warum sind alle vier gleich lang?</p>", "<p>Паралелепіпед має довжину 10 см, ширину 8 см і висоту 5 см.</p><p><b>Діагональ паралелепіпеда</b> іде від одного кута через усе тіло до протилежного кута. Їх чотири: AG, BH, CE і DF.</p><p><b>Питання a):</b> чому всі чотири однакові завдовжки?</p>"] });
    S.w({ zeige: "bd", view: { th: 0.1, ph: 0.55 }, t: ["a) Erst die Diagonalen am Boden", "a) Спочатку діагоналі дна"], b: ["<p>Schau auf den Boden. Vergleiche das <span class='tb'>blaue Dreieck ABC</span> mit dem <span class='to'>orangen Dreieck BAD</span>.</p><ul><li>AB gehört zu beiden Dreiecken (10 cm).</li><li>BC = AD = 8 cm.</li><li>Bei B und bei A ist ein rechter Winkel. Er liegt zwischen den Seiten.</li></ul><p>Nach <b>SWS</b> sind die beiden Dreiecke deckungsgleich. Also sind auch die dritten Seiten gleich lang: <b>AC = BD</b>.</p>", "<p>Подивись на дно. Порівняй <span class='tb'>синій трикутник ABC</span> з <span class='to'>помаранчевим трикутником BAD</span>.</p><ul><li>AB належить обом трикутникам (10 см).</li><li>BC = AD = 8 см.</li><li>При B і при A прямий кут. Він лежить між сторонами.</li></ul><p>За ознакою <b>SWS</b> ці два трикутники рівні. Отже, треті сторони теж рівні: <b>AC = BD</b>.</p>"] });
    S.w({ zeige: "st", view: { th: 0.75, ph: 1.1 }, t: ["a) Dann die Raumdiagonalen", "a) Потім діагоналі тіла"], b: ["<p>Jetzt vergleichst du die stehenden Dreiecke <span class='tm'>ACG</span> und <span class='tb'>BDH</span>.</p><ul><li>AC = BD (gerade gezeigt).</li><li>CG = DH = 5 cm (die Höhe).</li><li>Bei C und bei D ist ein rechter Winkel.</li></ul><p>Nach <b>SWS</b> sind auch diese Dreiecke deckungsgleich. Also gilt: <b>AG = BH</b>.</p><p>Für CE und DF geht es genauso. <b>Alle vier Raumdiagonalen sind gleich lang.</b></p>", "<p>Тепер порівняй вертикальні трикутники <span class='tm'>ACG</span> і <span class='tb'>BDH</span>.</p><ul><li>AC = BD (щойно показано).</li><li>CG = DH = 5 см (висота).</li><li>При C і при D прямий кут.</li></ul><p>За ознакою <b>SWS</b> ці трикутники теж рівні. Отже: <b>AG = BH</b>.</p><p>Для CE і DF так само. <b>Усі чотири діагоналі однакові завдовжки.</b></p>"] });
    const k = S.kon();
    k.note({ t: ["b) Länge bestimmen: der Plan", "b) Знайди довжину: план"], b: ["<p>Du zeichnest in echter Größe.</p><p>Erst das Dreieck ABC am Boden (SWS: 10 cm, 90°, 8 cm). Dann daran das Dreieck ACG (SWS: AC, 90°, 5 cm).</p><p>Für lange Strecken nimmst du das Lineal.</p>", "<p>Креслимо у справжньому розмірі.</p><p>Спочатку трикутник ABC на дні (SWS: 10 см, 90°, 8 см). Потім до нього трикутник ACG (SWS: AC, 90°, 5 см).</p><p>Для довгих відрізків бери лінійку.</p>"] });
    k.seg("A", "B", 10, 0); k.ang("B", "A", 90, -1); k.mark("B", 8, "C"); k.join("A", "C"); k.meas("A", "C", { innen: true });
    k.ang("C", "A", 90, -1); k.mark("C", 5, "G"); k.join("A", "G"); k.meas("A", "G");
    S.w({ zeige: "erg", auto: true, t: ["Antwort", "Відповідь"], b: H.ans("Jede Raumdiagonale ist etwa <b>13,7 cm</b> lang. Das sind 137 mm.", "Кожна діагональ має довжину приблизно <b>13,7 см</b>. Це 137 мм.") });
  });

  /* ===================== Aufgabe 8: Elbe ===================== */
  KG.szene("a8", function (S) {
    S.titel = ["Aufgabe 8", "Завдання 8"];
    const u1 = 25 * Math.tan(50 * Math.PI / 180), u2 = 25 * Math.tan(76 * Math.PI / 180);
    S.welt(function (W) {
      W.mass(48, [48, 8, 0]); W.boden({ c: 0xa9c79a });
      W.wasser([[u1, 0, 90], [u2, 0, 90], [u2, 0, -90], [u1, 0, -90]]);
      W.turm([0, 0, 0], 25, { r: 0.5 }); W.figur([0, 25.6, 0], { k: 1.2 }); W.baum([-12, 0, -14], 2.2); W.baum([-18, 0, 10], 1.8); W.baum([u2 + 14, 0, -12], 2); W.baum([u2 + 22, 0, 16], 2.3);
      const P = { F: [0, 0, 0], P: [0, 25, 0], U: [u1, 0, 0], V: [u2, 0, 0] };
      W.label(["Elbe", "Ельба"], [(u1 + u2) / 2, 0, 30], "n");
      W.tag("sit"); W.label(["Plattform 25 m hoch", "майданчик на висоті 25 м"], [0, 25, 0], "n", [-70, -6]); W.linie(P.P, P.U, { c: 0x6c85a3, dash: true }); W.linie(P.P, P.V, { c: 0x6c85a3, dash: true });
      W.tag("tri"); W.dreieck(P, { s: [["F", "P", "25 m", "g"], ["P", "U", "", "n"], ["P", "V", "", "n"], ["F", "U", "", "n"], ["U", "V", ["Breite = ?", "ширина = ?"], "q"]], rw: [["F", "P", "U"]], w: [["P", "F", "U", "α = 50°", 2.2], ["P", "F", "V", "β = 76°", 3.4]] });
      W.tag("erg"); W.dreieck(P, { s: [["U", "V", ["≈ 70 m", "≈ 70 м"], "q"]], p: [] });
    });
    S.w({ zeige: "sit", t: ["Die Situation verstehen", "Зрозумій ситуацію"], b: ["<p>Der Turm steht am Ufer. Die Plattform ist 25 m hoch.</p><p>Von oben peilt man zwei Punkte an: das <b>nahe Ufer</b> und das <b>ferne Ufer</b>. Die gestrichelten Linien sind die Blicklinien.</p><p>Die Winkel werden zwischen dem Turm (senkrecht nach unten) und der Blicklinie gemessen: α = 50° und β = 76°.</p><p>Gesucht ist die Breite des Flusses.</p>", "<p>Вежа стоїть на березі. Майданчик на висоті 25 м.</p><p>Згори наводять на дві точки: <b>ближній берег</b> і <b>дальній берег</b>. Пунктирні лінії — це лінії погляду.</p><p>Кути виміряно між вежею (вертикально вниз) і лінією погляду: α = 50° і β = 76°.</p><p>Потрібно знайти ширину річки.</p>"] });
    S.w({ zeige: "tri", view: { th: 0.02, ph: 1.35 }, t: ["Zwei Dreiecke am Turm", "Два трикутники біля вежі"], b: ["<p>Schau von der Seite. Du siehst zwei Dreiecke: <b>FPU</b> (nahes Ufer) und <b>FPV</b> (fernes Ufer).</p><p>Beide haben die Seite FP = 25 m. Das ist der Turm. Der Turm steht senkrecht. Bei F ist ein <b>rechter Winkel</b>.</p><p>Bei P kennst du auch den Winkel: 50° oder 76°.</p><p>Du kennst also eine Seite und die <b>beiden Winkel an dieser Seite</b>.</p>", "<p>Подивись збоку. Ти бачиш два трикутники: <b>FPU</b> (ближній берег) і <b>FPV</b> (дальній берег).</p><p>Обидва мають сторону FP = 25 м. Це вежа. Вежа стоїть вертикально. При F <b>прямий кут</b>.</p><p>При P ти теж знаєш кут: 50° або 76°.</p><p>Отже, ти знаєш сторону і <b>обидва кути при цій стороні</b>.</p>"],
      calc: H.satz("WSW", "<div>Winkel bei F = 90° · Seite FP = 25 m · Winkel bei P = 50° (oder 76°)</div>", "<div>кут при F = 90° · сторона FP = 25 м · кут при P = 50° (або 76°)</div>") });
    const k = S.kon();
    H.mst(k, 10, "m", [25]);
    k.seg("F", "P", 2.5, 90, { lab: "25 m", x: ["<p>Das ist der Turm. Zeichne ihn senkrecht nach oben.</p>", "<p>Це вежа. Накресли її вертикально вгору.</p>"] });
    k.ang("F", "P", 90, -1, { x: ["<p>Die neue Linie wird der Erdboden.</p>", "<p>Нова лінія буде землею.</p>"] });
    k.ang("P", "F", 50, 1, { x: ["<p>Das wird die Blicklinie zum nahen Ufer.</p>", "<p>Це буде лінія погляду на ближній берег.</p>"] });
    k.cut("U", "r:F", "r:P", 0, { x: ["<p>U ist das nahe Ufer.</p>", "<p>U — це ближній берег.</p>"] });
    k.ang("P", "F", 76, 1, { name: "P2", x: ["<p>Jetzt kommt die Blicklinie zum fernen Ufer.</p>", "<p>Тепер лінія погляду на дальній берег.</p>"] });
    k.cut("V", "r:F", "r:P2", 0, { x: ["<p>V ist das ferne Ufer.</p>", "<p>V — це дальній берег.</p>"] });
    k.meas("U", "V", { x: ["<p>Die Strecke UV ist der Fluss.</p>", "<p>Відрізок UV — це річка.</p>"] });
    H.umr(k, "UV", 7.0, 10, "m");
    S.w({ zeige: "erg sit", t: ["Antwort", "Відповідь"], b: H.plus(H.ans("Die Elbe ist an dieser Stelle etwa <b>70 m</b> breit.", "Ельба в цьому місці має ширину приблизно <b>70 м</b>."), ["<p>Hinweis: Bei 76° ist die Blicklinie sehr flach. Ein kleiner Fehler beim Winkel ändert das Ergebnis um einige Meter. Zeichne hier besonders genau.</p>", "<p>Примітка: при 76° лінія погляду дуже похила. Мала похибка кута змінює результат на кілька метрів. Тут кресли особливо точно.</p>"]) });
  });

  /* ===================== Aufgabe 9: Umweg ===================== */
  KG.szene("a9", function (S) {
    S.titel = ["Aufgabe 9", "Завдання 9"];
    S.welt(function (W) {
      W.mass(560, [480, 0, -330]); W.boden({ c: 0xb9cfae });
      const P = { H: W.g(0, 0), K: W.g(620, 0), S: W.g(766.2, 766.2) };
      [[250, -90], [470, -110], [200, 330], [760, 300], [900, 520], [420, 620], [80, 560], [980, 120]].forEach((h, i) => W.haus(W.g(h[0], h[1]), 60, 40 + (i % 3) * 14, 50, { c: i % 2 ? 0xe7d7bd : 0xd9e2ee }));
      W.haus(W.g(850, 850), 130, 60, 80, { c: 0xf2d28a, dach: 0x8a4b3a }); W.label(["Schule", "школа"], W.g(850, 850, 120), "n");
      W.figur(W.g(-25, -25), { k: 3 }); W.label(["Haltestelle", "зупинка"], W.g(-25, -25, 70), "n");
      W.tag("tri"); W.dreieck(P, { s: [["H", "K", ["Rotebühlstr. 620 m", "вул. Rotebühl 620 м"], "g"], ["K", "S", ["Silberburgstr. 780 m", "вул. Silberburg 780 м"], "g"], ["H", "S", ["Herzogstr. = ?", "вул. Herzog = ?"], "q"]], w: [["H", "K", "S", "45°", 2.2]] });
      W.tag("erg"); W.dreieck(P, { s: [["H", "K", ["620 m", "620 м"], "g"], ["K", "S", ["780 m", "780 м"], "g"], ["H", "S", ["≈ 1080 m", "≈ 1080 м"], "q"]], w: [["H", "K", "S", "45°", 2.2]] });
    });
    S.w({ zeige: "tri", t: ["Die Situation verstehen", "Зрозумій ситуацію"], b: ["<p>Die <span class='tm'>Herzogstraße</span> führt gerade von der Haltestelle (H) zur Schule (S). Sie ist gesperrt.</p><p>Der Umweg führt über die Rotebühlstraße (620 m) bis zur Ecke K. Dann über die Silberburgstraße (780 m) zur Schule.</p><p>An der Haltestelle bilden Herzogstraße und Rotebühlstraße einen Winkel von 45°.</p><p>Die drei Straßen bilden das Dreieck <b>HKS</b>.</p>", "<p><span class='tm'>Вулиця Herzogstraße</span> веде прямо від зупинки (H) до школи (S). Вона закрита.</p><p>Обхід іде вулицею Rotebühlstraße (620 м) до рогу K. Потім вулицею Silberburgstraße (780 м) до школи.</p><p>Біля зупинки Herzogstraße і Rotebühlstraße утворюють кут 45°.</p><p>Три вулиці утворюють трикутник <b>HKS</b>.</p>"] });
    S.w({ zeige: "tri", view: { th: 0, ph: 0.25 }, t: ["Welcher Kongruenzsatz passt?", "Яка ознака підходить?"], b: ["<p>Du kennst zwei Seiten: HK = 620 m und KS = 780 m.</p><p>Der Winkel 45° liegt bei H. Er liegt <b>nicht</b> zwischen den beiden Seiten. Er liegt <b>gegenüber</b> der Seite KS.</p><p>KS ist die <b>längere</b> der beiden Seiten. Das ist wichtig.</p>", "<p>Ти знаєш дві сторони: HK = 620 м і KS = 780 м.</p><p>Кут 45° лежить при H. Він <b>не</b> лежить між цими сторонами. Він лежить <b>проти</b> сторони KS.</p><p>KS — <b>довша</b> з двох сторін. Це важливо.</p>"],
      calc: H.satz("SsW", "<div>Seite HK = 620 m · Seite KS = 780 m · Winkel bei H = 45° (gegenüber der längeren Seite)</div>", "<div>сторона HK = 620 м · сторона KS = 780 м · кут при H = 45° (проти довшої сторони)</div>") });
    const k = S.kon();
    H.mst(k, 100, "m", [620, 780], ["<p>Das ist der Maßstab <b>1 : 10 000</b>. Denn 100 m = 10 000 cm.</p>", "<p>Це масштаб <b>1 : 10 000</b>. Бо 100 м = 10 000 см.</p>"]);
    k.seg("H", "K", 6.2, 0, { lab: "620 m", t: ["a) Strecke HK zeichnen", "a) Відрізок HK"] });
    k.ang("H", "K", 45, 1);
    k.arc("K", 7.8, { x: ["<p>Die Schule S ist 780 m von K entfernt. Im Heft sind das 7,8 cm. Also liegt S auf diesem Bogen.</p>", "<p>Школа S лежить на відстані 780 м від K. У зошиті це 7,8 см. Отже, S лежить на цій дузі.</p>"] });
    k.cut("S", "r:H", "k:K", 0, { x: ["<p>Der Bogen trifft die Linie nur einmal. Das Dreieck ist eindeutig.</p>", "<p>Дуга перетинає лінію лише один раз. Трикутник однозначний.</p>"] });
    k.join("K", "S");
    k.meas("H", "S", { t: ["b) Herzogstraße messen", "b) Виміряй Herzogstraße"] });
    H.umr(k, "HS", 10.8, 100, "m");
    S.w({ zeige: "erg", t: ["c) Wie viel länger ist der Umweg?", "c) На скільки довший обхід?"], b: H.plus(["<p>Der Umweg ist die Summe der beiden Straßen. Die Herzogstraße ist etwa 1080 m lang. Ziehe ab.</p>", "<p>Обхід — це сума двох вулиць. Herzogstraße має довжину приблизно 1080 м. Відніми.</p>"], H.ans("Der Umweg ist etwa <b>320 m</b> länger.", "Обхід довший приблизно на <b>320 м</b>.")),
      calc: ["<div>Umweg: 620 m + 780 m = 1400 m</div><div>1400 m − 1080 m = <span class='res'>320 m</span></div>", "<div>Обхід: 620 м + 780 м = 1400 м</div><div>1400 м − 1080 м = <span class='res'>320 м</span></div>"] });
    const k2 = S.kon();
    k2.note({ t: ["d) Neue Zeichnung: Silberburgstraße 480 m", "d) Нове креслення: Silberburgstraße 480 м"], b: ["<p>Jetzt soll KS nur 480 m lang sein. Im Heft sind das 4,8 cm.</p><p>Achtung: Jetzt ist KS die <b>kürzere</b> Seite. Der Winkel 45° liegt gegenüber der kürzeren Seite. Der Satz SsW passt <b>nicht</b> mehr.</p><p>Zeichne trotzdem und schau, was passiert.</p>", "<p>Тепер KS має довжину лише 480 м. У зошиті це 4,8 см.</p><p>Увага: тепер KS — <b>коротша</b> сторона. Кут 45° лежить проти коротшої сторони. Ознака SsW більше <b>не</b> підходить.</p><p>Усе одно накресли й подивись, що вийде.</p>"] });
    k2.seg("H", "K", 6.2, 0, { lab: "620 m" }); k2.ang("H", "K", 45, 1); k2.arc("K", 4.8);
    k2.cut("S₁", "r:H", "k:K", 0, { t: ["Erster Schnittpunkt", "Перша точка перетину"], b: ["<p>Der Bogen trifft die Linie im Punkt <b>S₁</b>.</p>", "<p>Дуга перетинає лінію в точці <b>S₁</b>.</p>"] });
    k2.cut("S₂", "r:H", "k:K", 1, { t: ["Zweiter Schnittpunkt", "Друга точка перетину"], b: ["<p>Der Bogen trifft die Linie <b>noch einmal</b>: im Punkt <b>S₂</b>.</p>", "<p>Дуга перетинає лінію <b>ще раз</b>: у точці <b>S₂</b>.</p>"] });
    k2.join("K", "S₁"); k2.join("K", "S₂"); k2.meas("H", "S₁"); k2.meas("H", "S₂", { innen: true });
    k2.note({ t: ["d) Antwort", "d) Відповідь"], b: H.plus(H.ans("Es gibt <b>zwei</b> passende Dreiecke. Die Herzogstraße wäre etwa <b>630 m</b> oder etwa <b>240 m</b> lang. Die Länge ist <b>nicht eindeutig</b> bestimmt.", "Існують <b>два</b> відповідні трикутники. Herzogstraße мала б довжину приблизно <b>630 м</b> або приблизно <b>240 м</b>. Довжина визначена <b>неоднозначно</b>."), ["<p><b>Was heißt das in Wirklichkeit?</b> Die Straße hat natürlich nur eine Länge. Aber die drei Angaben reichen nicht aus, um sie zu finden. Man braucht noch eine Messung. Zum Beispiel den Winkel an der Ecke K.</p>", "<p><b>Що це означає насправді?</b> Вулиця, звісно, має лише одну довжину. Але трьох даних недостатньо, щоб її знайти. Потрібне ще одне вимірювання. Наприклад, кут на розі K.</p>"]) });
  });

  /* ===================== Aufgabe 10: Aristarch ===================== */
  KG.szene("a10", function (S) {
    S.titel = ["Aufgabe 10", "Завдання 10"];
    S.welt(function (W) {
      W.mass(9, [3, 0, -6]);
      const P = { E: W.g(0, 0), M: W.g(3.2, 0), S: W.g(3.2, 13) };
      W.kugel(P.E, 0.9, { c: 0x3f7fd1 }); W.kugel(P.M, 0.42, { c: 0xc9ccd2 }); W.kugel(P.S, 2.1, { c: 0xffc93c });
      W.label(["Erde", "Земля"], [0, 1.2, 0], "n"); W.label(["Mond (Halbmond)", "Місяць (половина диска)"], [3.2, 0.9, 0], "n", [50, 0]); W.label(["Sonne", "Сонце"], [3.2, 2.7, -13], "n");
      W.label(["nicht maßstäblich", "не в масштабі"], W.g(-2.5, 9), "n");
      W.tag("tri"); W.dreieck(P, { fl: ["E", "M", "S"], s: [["E", "M", ["Erde–Mond", "Земля–Місяць"], "g", [0, 18]], ["M", "S", "", "n"], ["E", "S", ["Erde–Sonne = ?", "Земля–Сонце = ?"], "q"]], rw: [["M", "E", "S"]], w: [["E", "M", "S", "87°", 1.6]], p: [] });
    });
    S.w({ zeige: "", t: ["Aristarchs Idee", "Ідея Аристарха"], b: ["<p>Aristarch lebte vor über 2000 Jahren in Griechenland.</p><p>Er beobachtete den <b>Halbmond</b>. Dann sehen wir genau die halbe Mondscheibe hell.</p><p>Seine Idee: Bei Halbmond trifft das Sonnenlicht den Mond genau von der Seite. Dann bilden Erde, Mond und Sonne ein Dreieck mit einem <b>rechten Winkel beim Mond</b>.</p>", "<p>Аристарх жив понад 2000 років тому в Греції.</p><p>Він спостерігав Місяць у <b>першій чверті</b>. Тоді ми бачимо освітленою рівно половину диска.</p><p>Його ідея: у цей момент сонячне світло падає на Місяць точно збоку. Тоді Земля, Місяць і Сонце утворюють трикутник із <b>прямим кутом при Місяці</b>.</p>"] });
    S.w({ zeige: "tri", view: { th: 0, ph: 0.3 }, t: ["Welche Größen braucht man?", "Які величини потрібні?"], b: ["<p>Aristarch brauchte zwei Größen:</p><ol><li>den <b>Winkel bei der Erde</b> zwischen Mond und Sonne. Er hat ihn gemessen: etwa <b>87°</b>.</li><li>die <b>Entfernung Erde–Mond</b>.</li></ol><p>Dazu kommt der rechte Winkel beim Mond. Das sind eine Seite und die beiden Winkel an dieser Seite.</p>", "<p>Аристархові потрібні були дві величини:</p><ol><li><b>кут при Землі</b> між Місяцем і Сонцем. Він його виміряв: приблизно <b>87°</b>.</li><li><b>відстань Земля–Місяць</b>.</li></ol><p>До цього додається прямий кут при Місяці. Це сторона і два кути при цій стороні.</p>"],
      calc: H.satz("WSW", "<div>Winkel bei M = 90° · Seite EM · Winkel bei E = 87°</div>", "<div>кут при M = 90° · сторона EM · кут при E = 87°</div>") });
    const k = S.kon();
    k.note({ t: ["Maßstab: Erde–Mond = 1 cm", "Масштаб: Земля–Місяць = 1 см"], b: ["<p>Aristarch kannte die Entfernung zum Mond nicht genau. Das macht nichts.</p><p>Wir zeichnen die Strecke Erde–Mond einfach <b>1 cm</b> lang. Dann sehen wir: Wie viel <b>mal so weit</b> ist die Sonne entfernt?</p><p>Du brauchst ein langes Blatt (quer) und ein Lineal.</p>", "<p>Аристарх не знав точної відстані до Місяця. Це не страшно.</p><p>Накреслимо відрізок Земля–Місяць завдовжки <b>1 см</b>. Тоді побачимо: у скільки <b>разів далі</b> лежить Сонце?</p><p>Потрібен довгий аркуш (горизонтально) і лінійка.</p>"] });
    k.seg("E", "M", 1, 90, { x: ["<p>E ist die Erde, M ist der Mond.</p>", "<p>E — Земля, M — Місяць.</p>"] });
    k.ang("M", "E", 90, 1, { x: ["<p>Bei M ist der rechte Winkel. Auf der neuen Linie liegt die Sonne.</p>", "<p>При M прямий кут. На новій лінії лежить Сонце.</p>"] });
    k.ang("E", "M", 87, -1, { x: ["<p>87° ist fast ein rechter Winkel. Die beiden Linien laufen fast nebeneinander her.</p>", "<p>87° — це майже прямий кут. Дві лінії йдуть майже паралельно.</p>"] });
    k.cut("S", "r:M", "r:E", 0, { x: ["<p>Erst weit rechts treffen sich die Linien. Dort ist die Sonne S.</p>", "<p>Лінії перетинаються лише далеко праворуч. Там Сонце S.</p>"] });
    k.meas("E", "S", { off: 0.9 });
    S.w({ zeige: "tri", t: ["Antwort", "Відповідь"], b: H.plus(H.ans("Aristarch brauchte den <b>Winkel bei der Erde (87°)</b> und die <b>Entfernung Erde–Mond</b>. Mit dem rechten Winkel beim Mond ist das Dreieck nach WSW eindeutig. Ergebnis: Die Sonne ist etwa <b>19-mal</b> so weit entfernt wie der Mond.", "Аристархові потрібні були <b>кут при Землі (87°)</b> і <b>відстань Земля–Місяць</b>. Разом із прямим кутом при Місяці трикутник однозначний за WSW. Результат: Сонце приблизно у <b>19 разів</b> далі, ніж Місяць."), ["<p><b>Heute weiß man:</b> Der Winkel ist 89,85°. Die Sonne ist etwa 390-mal so weit entfernt wie der Mond. Aristarch konnte den Winkel nicht genau genug messen. Seine Idee war aber richtig.</p><p>Du siehst: Bei sehr spitzen Dreiecken ändert ein winziger Winkelfehler das Ergebnis stark.</p>", "<p><b>Сьогодні відомо:</b> кут дорівнює 89,85°. Сонце приблизно у 390 разів далі, ніж Місяць. Аристарх не міг виміряти кут достатньо точно. Але його ідея була правильна.</p><p>Ти бачиш: у дуже гострих трикутниках крихітна похибка кута сильно змінює результат.</p>"]),
      calc: ["<div>ES ≈ 19,1 cm · EM = 1 cm</div><div class='res'>Erde–Sonne ≈ 19 · Erde–Mond</div>", "<div>ES ≈ 19,1 см · EM = 1 см</div><div class='res'>Земля–Сонце ≈ 19 · Земля–Місяць</div>"] });
  });

  /* ===================== Aufgabe 11: Schiff ===================== */
  KG.szene("a11", function (S) {
    S.titel = ["Aufgabe 11", "Завдання 11"];
    S.welt(function (W) {
      W.mass(8, [4.5, 0, -5]); W.boden({ c: 0x5fa8e0 });
      const r = Math.PI / 180, P = { A: W.g(0, 0), B: W.g(7.325, 0), L: W.g(12 * Math.cos(75 * r), 12 * Math.sin(75 * r)) };
      W.zyl([P.L[0], -0.05, P.L[2]], 1.1, 0.18, { c: 0xd8c79a }); W.leuchtturm([P.L[0], 0.1, P.L[2]], 2.6);
      W.linie(W.g(-4, 0), W.g(13, 0), { c: 0xffffff, dash: true, r: 0.03 }); W.label(["Fahrtrichtung →", "напрямок руху →"], W.g(11.5, 0), "n", [0, 16]);
      W.tag("p1"); W.boot(P.A, 0, 0.9); W.dreieck(P, { s: [["A", "L", ["12 km", "12 км"], "g"]], w: [["A", "B", "L", "75°", 1.7]], p: ["A", "L"], n: { A: ["A · Schiff", "A · корабель"], L: ["L · Leuchtturm", "L · маяк"] } });
      W.tag("p2"); W.boot(P.B, 0, 0.9); W.dreieck({ B: P.B, L: P.L, X: W.g(10.5, 0) }, { s: [["B", "L", "", "n"]], w: [["B", "X", "L", "110°", 1.5]], p: ["B"], n: { B: ["B · nach 45 min", "B · через 45 хв"] } });
      W.tag("tri"); W.dreieck(P, { fl: ["A", "B", "L"], s: [["A", "B", ["Weg = ?", "шлях = ?"], "q", [0, 18]]], w: [["B", "A", "L", "70°", 1.3], ["L", "A", "B", "35°", 2.4]], p: [] });
      W.tag("erg"); W.dreieck(P, { s: [["A", "B", ["≈ 7,3 km in 45 min", "≈ 7,3 км за 45 хв"], "q", [0, 18]]], p: [] });
    });
    S.w({ zeige: "p1", t: ["Die Situation verstehen", "Зрозумій ситуацію"], b: ["<p>Das Schiff fährt geradeaus. Es ist am Punkt <b>A</b>.</p><p>Der Leuchtturm L ist 12 km entfernt. Zwischen der Fahrtrichtung und der Linie zum Leuchtturm liegt ein Winkel von <b>75°</b>.</p>", "<p>Корабель пливе прямо. Він у точці <b>A</b>.</p><p>Маяк L лежить на відстані 12 км. Між напрямком руху і лінією до маяка кут <b>75°</b>.</p>"] });
    S.w({ zeige: "p1 p2", t: ["45 Minuten später", "Через 45 хвилин"], b: ["<p>Nach 45 Minuten ist das Schiff am Punkt <b>B</b>. Jetzt ist der Winkel <b>110°</b> groß.</p><p>Gesucht ist die Geschwindigkeit. Dafür brauchst du den Weg von A nach B.</p><p>A, B und L bilden ein Dreieck.</p>", "<p>Через 45 хвилин корабель у точці <b>B</b>. Тепер кут дорівнює <b>110°</b>.</p><p>Потрібно знайти швидкість. Для цього потрібен шлях від A до B.</p><p>A, B і L утворюють трикутник.</p>"] });
    S.w({ zeige: "p1 p2 tri", view: { th: 0, ph: 0.3 }, t: ["Die Winkel im Dreieck", "Кути в трикутнику"], b: ["<p>Der Winkel 110° liegt <b>außen</b> am Dreieck. Innen bleibt bei B der Rest bis 180°.</p><p>Alle drei Winkel im Dreieck sind zusammen 180°. So findest du den Winkel bei L.</p><p>Jetzt kennst du die Seite AL = 12 km und die beiden Winkel an dieser Seite: 75° bei A und 35° bei L.</p>", "<p>Кут 110° лежить <b>зовні</b> трикутника. Усередині при B залишається решта до 180°.</p><p>Усі три кути трикутника разом дають 180°. Так знайдеш кут при L.</p><p>Тепер ти знаєш сторону AL = 12 км і два кути при ній: 75° при A і 35° при L.</p>"],
      calc: ["<div>Winkel bei B: 180° − 110° = 70°</div><div>Winkel bei L: 180° − 75° − 70° = 35°</div><div class='res'>→ Kongruenzsatz WSW. Das Dreieck ist eindeutig.</div>", "<div>Кут при B: 180° − 110° = 70°</div><div>Кут при L: 180° − 75° − 70° = 35°</div><div class='res'>→ Ознака WSW. Трикутник однозначний.</div>"] });
    const k = S.kon();
    H.mst(k, 1, "km", [12]);
    k.seg("A", "L", 12, 75, { lab: "12 km", x: ["<p>Zeichne die Strecke schräg nach oben. Dann liegt die Fahrtlinie später waagerecht.</p>", "<p>Накресли відрізок навскіс угору. Тоді лінія руху буде горизонтальною.</p>"] });
    k.ang("A", "L", 75, -1, { x: ["<p>Die neue Linie wird die Fahrtlinie des Schiffs.</p>", "<p>Нова лінія буде шляхом корабля.</p>"] });
    k.ang("L", "A", 35, 1);
    k.cut("B", "r:A", "r:L", 0, { x: ["<p>B ist der Ort des Schiffs nach 45 Minuten.</p>", "<p>B — місце корабля через 45 хвилин.</p>"] });
    k.meas("A", "B");
    k.measAng("B", "A", "L", { t: ["Probe: Winkel bei B", "Перевірка: кут при B"], x: ["<p>Es müssen 70° sein. Dann hast du genau gezeichnet.</p>", "<p>Має бути 70°. Тоді ти накреслив(ла) точно.</p>"] });
    S.w({ zeige: "p1 p2 erg", t: ["Geschwindigkeit berechnen und antworten", "Обчисли швидкість і дай відповідь"], b: H.plus(["<p>Das Schiff fährt 7,3 km in 45 Minuten. Geschwindigkeit heißt: Wie viele km in <b>einer Stunde</b> (60 Minuten)?</p><p>Rechne erst auf 15 Minuten. Dann auf 60 Minuten.</p>", "<p>Корабель проходить 7,3 км за 45 хвилин. Швидкість означає: скільки км за <b>одну годину</b> (60 хвилин)?</p><p>Спочатку порахуй для 15 хвилин. Потім для 60 хвилин.</p>"], H.ans("Das Schiff fährt im Durchschnitt etwa <b>9,7 km/h</b>. Das sind rund 10 km/h.", "Середня швидкість корабля — приблизно <b>9,7 км/год</b>. Це близько 10 км/год.")),
      calc: ["<div>45 min → 7,3 km</div><div>15 min → 7,3 km : 3 ≈ 2,43 km</div><div>60 min → 2,43 km · 4 ≈ <span class='res'>9,7 km</span></div>", "<div>45 хв → 7,3 км</div><div>15 хв → 7,3 км : 3 ≈ 2,43 км</div><div>60 хв → 2,43 км · 4 ≈ <span class='res'>9,7 км</span></div>"] });
  });

  /* ===================== Aufgabe 12: Triangulation ===================== */
  KG.szene("a12", function (S) {
    S.titel = ["Aufgabe 12", "Завдання 12"];
    const ORT = { H: [2.2, -2.8, ["Hannover", "Ганновер"]], B: [-60.4, 75.3, ["Bremen", "Бремен"]], W: [-7.2, 51.3, ["Walsrode", "Вальсроде"]], L: [48.1, 94.3, ["Lüneburg", "Люнебург"]] };
    S.welt(function (W) {
      W.mass(70, [-5, 0, -48]); W.boden({ c: 0xb9d4a6 });
      const P = {}; Object.keys(ORT).forEach((n) => { P[n] = W.g(ORT[n][0], ORT[n][1]); });
      const pin = (n, c) => { W.zyl(P[n], 0.5, 9, { c: 0x55606e }); W.kugel([P[n][0], 10, P[n][2]], 2.4, { c: c }); W.label([n + " · " + ORT[n][2][0], n + " · " + ORT[n][2][1]], [P[n][0], 14, P[n][2]], "n"); };
      pin("H", 0x2f80ed); pin("B", 0x2f80ed);
      W.linie(W.g(62, 20), W.g(62, 40), { c: 0x55606e }); W.label("N ↑", W.g(62, 46), "n");
      W.tag("st"); W.dreieck(P, { s: [["H", "B", ["Standlinie 100 km", "базис 100 км"], "g"]], p: [] });
      W.tag("w"); pin("W", 0xe8357f); W.dreieck(P, { fl: ["H", "B", "W"], s: [["H", "W", "", "h"], ["B", "W", "", "h"]], w: [["H", "B", "W", "29°", 2.6], ["B", "H", "W", "27°", 2.6]], p: [] });
      W.tag("l"); pin("W", 0x2f80ed); pin("L", 0xe8357f); W.dreieck(P, { fl: ["H", "W", "L"], flc: 0xff8a1f, s: [["H", "W", ["neue Standlinie", "новий базис"], "g"], ["H", "L", "", "h"], ["W", "L", "", "h"]], w: [["H", "W", "L", "35°", 2.2], ["W", "H", "L", "118°", 1.2]], p: [] });
      W.tag("alle"); pin("W", 0xe8357f); pin("L", 0xe8357f); W.dreieck(P, { s: [["H", "B", ["100 km", "100 км"], "g"], ["H", "W", ["≈ 55 km", "≈ 55 км"], "n"], ["B", "W", "", "n"], ["H", "L", ["≈ 107 km", "≈ 107 км"], "n"], ["W", "L", "", "n"]], p: [] });
    });
    S.w({ zeige: "st", view: { th: 0, ph: 0.6 }, t: ["Die Standlinie", "Базис (початкова лінія)"], b: ["<p>So haben Landvermesser früher Karten gemacht. Das Verfahren heißt <b>Triangulation</b>. Das bedeutet: mit Dreiecken messen.</p><p>Du brauchst zuerst eine <b>Standlinie</b>. Wir wählen Hannover (H) und Bremen (B). Im Atlas misst du: Die Luftlinie ist etwa <b>100 km</b> lang.</p><p>Das ist die einzige Länge, die du messen musst. Alles andere machen die Winkel.</p>", "<p>Так землеміри колись створювали карти. Метод називається <b>тріангуляція</b>. Це означає: вимірювати трикутниками.</p><p>Спочатку потрібен <b>базис</b> (Standlinie). Обираємо Ганновер (H) і Бремен (B). В атласі вимірюєш: відстань по прямій — приблизно <b>100 км</b>.</p><p>Це єдина довжина, яку треба виміряти. Усе інше роблять кути.</p>"] });
    S.w({ zeige: "st w", view: { th: 0, ph: 0.6 }, t: ["Einen Ort anpeilen: Walsrode", "Наводимо на місце: Вальсроде"], b: ["<p>Von H und von B aus peilst du <b>Walsrode (W)</b> an. Du misst die Winkel zwischen der Standlinie und der Blicklinie.</p><p>Im Atlas misst du: <b>29°</b> bei H und <b>27°</b> bei B.</p><p>Du kennst eine Seite und die beiden Winkel an dieser Seite.</p>", "<p>З H і з B наводиш на <b>Вальсроде (W)</b>. Вимірюєш кути між базисом і лінією погляду.</p><p>В атласі вимірюєш: <b>29°</b> при H і <b>27°</b> при B.</p><p>Ти знаєш сторону і два кути при ній.</p>"],
      calc: H.satz("WSW", "<div>Winkel bei H = 29° · Seite HB = 100 km · Winkel bei B = 27°</div>", "<div>кут при H = 29° · сторона HB = 100 км · кут при B = 27°</div>") });
    const k = S.kon();
    H.mst(k, 10, "km", [100]);
    k.seg("H", "B", 10, 129, { lab: "100 km", x: ["<p>Bremen liegt nordwestlich von Hannover. Zeichne die Strecke deshalb nach links oben. Dann ist Norden auf deiner Karte oben.</p>", "<p>Бремен лежить на північний захід від Ганновера. Тому кресли відрізок ліворуч угору. Тоді північ на твоїй карті буде вгорі.</p>"] });
    k.ang("H", "B", 29, -1); k.ang("B", "H", 27, 1);
    k.cut("W", "r:H", "r:B", 0, { x: ["<p>Hier liegt Walsrode.</p>", "<p>Тут лежить Вальсроде.</p>"] });
    k.meas("H", "W", { x: ["<p>In Wirklichkeit: 5,5 · 10 = 55 km. Im Atlas sind es auch etwa 55 km. Es passt.</p>", "<p>Насправді: 5,5 · 10 = 55 км. В атласі теж приблизно 55 км. Збігається.</p>"] });
    S.w({ zeige: "l", view: { th: 0, ph: 0.6 }, t: ["Neue Standlinie: weiter nach Lüneburg", "Новий базис: далі до Люнебурга"], b: ["<p>Jetzt kommt der Trick: Die Seite <b>HW</b> kennst du nun. Du darfst sie als <b>neue Standlinie</b> benutzen.</p><p>Von H und von W aus peilst du <b>Lüneburg (L)</b> an. Die Winkel sind <b>35°</b> bei H und <b>118°</b> bei W.</p><p>Wieder passt der Satz <b>WSW</b>. Du musst keine neue Länge messen.</p>", "<p>Тепер головна хитрість: сторону <b>HW</b> ти вже знаєш. Її можна взяти як <b>новий базис</b>.</p><p>З H і з W наводиш на <b>Люнебург (L)</b>. Кути: <b>35°</b> при H і <b>118°</b> при W.</p><p>Знову підходить ознака <b>WSW</b>. Нову довжину вимірювати не треба.</p>"] });
    k.ang("H", "W", 35, -1, { name: "H2" }); k.ang("W", "H", 118, 1);
    k.cut("L", "r:H2", "r:W", 0, { x: ["<p>Hier liegt Lüneburg.</p>", "<p>Тут лежить Люнебург.</p>"] });
    k.meas("H", "L", { x: ["<p>In Wirklichkeit: etwa 107 km. Der Atlas zeigt auch etwa 107 km.</p>", "<p>Насправді: приблизно 107 км. Атлас теж показує приблизно 107 км.</p>"] });
    S.w({ zeige: "alle", view: { th: 0, ph: 0.6 }, t: ["Deine Karte wächst", "Твоя карта росте"], b: H.plus(H.ans("Mit einer gemessenen Länge und vielen Winkeln entsteht eine Karte. Jedes neue Dreieck ist nach <b>WSW</b> eindeutig. Jede neue Seite kann die nächste Standlinie sein.", "З однієї виміряної довжини та багатьох кутів виникає карта. Кожен новий трикутник однозначний за <b>WSW</b>. Кожна нова сторона може стати наступним базисом."), ["<p><b>Jetzt du:</b> Trage weitere Orte ein, zum Beispiel Celle, Oldenburg oder Braunschweig. Miss die Winkel im Atlas mit dem Geodreieck. Markiere auch deinen Wohnort.</p><p>Die Werte hier sind gerundet. Deine Karte darf ein paar Millimeter abweichen.</p>", "<p><b>Тепер ти:</b> нанеси інші міста, наприклад Целле, Ольденбург або Брауншвейг. Виміряй кути в атласі косинцем. Познач також своє місто.</p><p>Значення тут округлені. Твоя карта може відрізнятися на кілька міліметрів.</p>"]) });
  });
})(window.KG);
