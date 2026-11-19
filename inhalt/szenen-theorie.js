/* szenen-theorie.js — Konstruktions-Animationen zu den vier Kongruenzsätzen (Tab „1 · Theorie“) */
(function (KG) {
  "use strict";
  const fig = (sp) => `<figure class="kg-fig">${KG.skizze(sp)}<figcaption>${KG.T(["Planfigur: Blau ist gegeben.", "Ескіз: синє — дано."])}</figcaption></figure>`;
  const TRI = { A: [0, 0], B: [6, 0], C: [2.4, 3.6] };
  const fertig = (name) => ({
    t: ["Fertig: Das Dreieck ist eindeutig", "Готово: трикутник однозначний"],
    b: [`<p>Dein Dreieck ist fertig.</p><p>Zeichnet jemand anderes mit denselben drei Angaben, dann entsteht <b>genau das gleiche Dreieck</b>. Man kann beide Dreiecke genau aufeinanderlegen. Sie sind <b>deckungsgleich (kongruent)</b>.</p><p>Das sagt der Kongruenzsatz <b>${name}</b>.</p>`,
      `<p>Твій трикутник готовий.</p><p>Якщо хтось інший накреслить трикутник за тими самими трьома даними, вийде <b>точно такий самий трикутник</b>. Обидва трикутники можна точно накласти один на одного. Вони <b>рівні (конгруентні)</b>.</p><p>Про це говорить ознака <b>${name}</b>.</p>`]
  });

  KG.szene("t-sss", function (S) {
    S.titel = ["SSS", "SSS"];
    const k = S.kon();
    k.note({ t: ["Gegeben: drei Seiten", "Дано: три сторони"], b: [`<p>Du kennst alle drei Seiten:</p><p><b>c = 6 cm</b>, <b>b = 4 cm</b>, <b>a = 5 cm</b>.</p><p>Du brauchst: Geodreieck, Zirkel, Bleistift.</p>` + fig({ P: TRI, poly: ["A", "B", "C"], s: [["A", "B", "c = 6 cm", "g"], ["A", "C", "b = 4 cm", "g"], ["B", "C", "a = 5 cm", "g"]] }),
      `<p>Ти знаєш усі три сторони:</p><p><b>c = 6 см</b>, <b>b = 4 см</b>, <b>a = 5 см</b>.</p><p>Потрібні: косинець (Geodreieck), циркуль, олівець.</p>` + fig({ P: TRI, poly: ["A", "B", "C"], s: [["A", "B", "c = 6 см", "g"], ["A", "C", "b = 4 см", "g"], ["B", "C", "a = 5 см", "g"]] })] });
    k.seg("A", "B", 6, 0, { x: ["<p>Beginne am besten mit der längsten Seite.</p>", "<p>Найкраще починати з найдовшої сторони.</p>"] });
    k.arc("A", 4, { x: ["<p>Der Punkt C ist 4 cm von A entfernt. Also liegt C irgendwo auf diesem Bogen.</p>", "<p>Точка C лежить на відстані 4 см від A. Отже, C лежить десь на цій дузі.</p>"] });
    k.arc("B", 5, { x: ["<p>Der Punkt C ist auch 5 cm von B entfernt. Also liegt C auch auf diesem Bogen.</p>", "<p>Точка C також лежить на відстані 5 см від B. Отже, C лежить і на цій дузі.</p>"] });
    k.cut("C", "k:A", "k:B", 0, { x: ["<p>Nur dieser Punkt passt zu beiden Längen.</p>", "<p>Лише ця точка відповідає обом довжинам.</p>"] });
    k.join("A", "C"); k.join("B", "C");
    k.note(fertig("SSS"));
  });

  KG.szene("t-sws", function (S) {
    S.titel = ["SWS", "SWS"];
    const k = S.kon();
    k.note({ t: ["Gegeben: zwei Seiten und der Winkel dazwischen", "Дано: дві сторони і кут між ними"], b: [`<p>Du kennst:</p><p><b>c = 6 cm</b>, <b>b = 4,5 cm</b> und den Winkel <b>α = 50°</b>.</p><p>Der Winkel α liegt <b>zwischen</b> den beiden Seiten. Er liegt beim Punkt A.</p><p>Du brauchst: Geodreieck und Bleistift.</p>` + fig({ P: { A: [0, 0], B: [6, 0], C: [2.9, 3.45] }, poly: ["A", "B", "C"], s: [["A", "B", "c = 6 cm", "g"], ["A", "C", "b = 4,5 cm", "g"], ["B", "C", "", "n"]], w: [["A", "B", "C", "α = 50°"]] }),
      `<p>Ти знаєш:</p><p><b>c = 6 см</b>, <b>b = 4,5 см</b> і кут <b>α = 50°</b>.</p><p>Кут α лежить <b>між</b> цими двома сторонами. Він лежить при точці A.</p><p>Потрібні: косинець (Geodreieck) та олівець.</p>` + fig({ P: { A: [0, 0], B: [6, 0], C: [2.9, 3.45] }, poly: ["A", "B", "C"], s: [["A", "B", "c = 6 см", "g"], ["A", "C", "b = 4,5 см", "g"], ["B", "C", "", "n"]], w: [["A", "B", "C", "α = 50°"]] })] });
    k.seg("A", "B", 6, 0);
    k.ang("A", "B", 50, 1);
    k.mark("A", 4.5, "C");
    k.join("B", "C", { x: ["<p>Die dritte Seite ergibt sich von selbst. Du musst sie nicht kennen.</p>", "<p>Третя сторона виходить сама. Її не потрібно знати.</p>"] });
    k.note(fertig("SWS"));
  });

  KG.szene("t-wsw", function (S) {
    S.titel = ["WSW", "WSW"];
    const k = S.kon();
    k.note({ t: ["Gegeben: eine Seite und die zwei Winkel an ihr", "Дано: сторона і два прилеглі кути"], b: [`<p>Du kennst:</p><p><b>c = 6 cm</b>, <b>α = 40°</b> und <b>β = 60°</b>.</p><p>Beide Winkel liegen <b>an der Seite c</b>: α beim Punkt A, β beim Punkt B.</p><p>Du brauchst: Geodreieck und Bleistift.</p>` + fig({ P: { A: [0, 0], B: [6, 0], C: [4.05, 3.4] }, poly: ["A", "B", "C"], s: [["A", "B", "c = 6 cm", "g"], ["A", "C", "", "n"], ["B", "C", "", "n"]], w: [["A", "B", "C", "α = 40°"], ["B", "A", "C", "β = 60°"]] }),
      `<p>Ти знаєш:</p><p><b>c = 6 см</b>, <b>α = 40°</b> і <b>β = 60°</b>.</p><p>Обидва кути лежать <b>при стороні c</b>: α при точці A, β при точці B.</p><p>Потрібні: косинець (Geodreieck) та олівець.</p>` + fig({ P: { A: [0, 0], B: [6, 0], C: [4.05, 3.4] }, poly: ["A", "B", "C"], s: [["A", "B", "c = 6 см", "g"], ["A", "C", "", "n"], ["B", "C", "", "n"]], w: [["A", "B", "C", "α = 40°"], ["B", "A", "C", "β = 60°"]] })] });
    k.seg("A", "B", 6, 0);
    k.ang("A", "B", 40, 1);
    k.ang("B", "A", 60, -1, { x: ["<p>Achtung: Bei B drehst du das Geodreieck in die andere Richtung. Lies die richtige Zahlenreihe ab.</p>", "<p>Увага: при точці B косинець повернуто в інший бік. Зчитуй правильний ряд чисел.</p>"] });
    k.cut("C", "r:A", "r:B", 0);
    k.note(fertig("WSW"));
  });

  KG.szene("t-ssw", function (S) {
    S.titel = ["SsW", "SsW"];
    const k = S.kon();
    k.note({ t: ["Gegeben: zwei Seiten und der Winkel gegenüber der längeren Seite", "Дано: дві сторони і кут проти довшої з них"], b: [`<p>Du kennst:</p><p><b>b = 4 cm</b>, <b>c = 6 cm</b> und <b>γ = 70°</b>.</p><p>Der Winkel γ liegt beim Punkt C. Er liegt <b>gegenüber</b> der Seite c. Die Seite c ist die <b>längere</b> der beiden Seiten. Das ist wichtig!</p><p>Du brauchst: Geodreieck, Zirkel, Bleistift.</p>` + fig({ P: { C: [0, 0], A: [4, 0], B: [1.87, 5.13] }, poly: ["A", "B", "C"], s: [["C", "A", "b = 4 cm", "g"], ["A", "B", "c = 6 cm", "g"], ["C", "B", "", "n"]], w: [["C", "A", "B", "γ = 70°"]] }),
      `<p>Ти знаєш:</p><p><b>b = 4 см</b>, <b>c = 6 см</b> і <b>γ = 70°</b>.</p><p>Кут γ лежить при точці C. Він лежить <b>проти</b> сторони c. Сторона c — <b>довша</b> з двох сторін. Це важливо!</p><p>Потрібні: косинець (Geodreieck), циркуль, олівець.</p>` + fig({ P: { C: [0, 0], A: [4, 0], B: [1.87, 5.13] }, poly: ["A", "B", "C"], s: [["C", "A", "b = 4 см", "g"], ["A", "B", "c = 6 см", "g"], ["C", "B", "", "n"]], w: [["C", "A", "B", "γ = 70°"]] })] });
    k.seg("C", "A", 4, 0, { x: ["<p>Beginne mit der Seite, an der der Winkel liegt.</p>", "<p>Почни зі сторони, при якій лежить кут.</p>"] });
    k.ang("C", "A", 70, 1);
    k.arc("A", 6, { x: ["<p>Der Punkt B ist 6 cm von A entfernt. Also liegt B auf diesem Bogen.</p>", "<p>Точка B лежить на відстані 6 см від A. Отже, B лежить на цій дузі.</p>"] });
    k.cut("B", "r:C", "k:A", 0, { x: ["<p>Der Bogen trifft die Linie nur <b>einmal</b>. Deshalb gibt es nur ein Dreieck.</p>", "<p>Дуга перетинає лінію лише <b>один раз</b>. Тому існує лише один трикутник.</p>"] });
    k.join("A", "B");
    k.note(fertig("SsW"));
  });

  /* Gegenbeispiel: Winkel gegenüber der kürzeren Seite → zwei Dreiecke */
  KG.szene("t-ssw2", function (S) {
    S.titel = ["Achtung: kein Kongruenzsatz", "Увага: це не ознака"];
    const k = S.kon();
    k.note({ t: ["Der Winkel liegt gegenüber der kürzeren Seite", "Кут лежить проти коротшої сторони"], b: ["<p>Gegeben: <b>c = 6 cm</b>, <b>a = 4 cm</b> und <b>α = 35°</b>.</p><p>Der Winkel α liegt gegenüber der Seite a. Die Seite a ist aber die <b>kürzere</b> Seite.</p><p>Schau, was jetzt passiert.</p>", "<p>Дано: <b>c = 6 см</b>, <b>a = 4 см</b> і <b>α = 35°</b>.</p><p>Кут α лежить проти сторони a. Але сторона a — <b>коротша</b>.</p><p>Подивись, що тепер станеться.</p>"] });
    k.seg("A", "B", 6, 0);
    k.ang("A", "B", 35, 1);
    k.arc("B", 4, { x: ["<p>Der Punkt C ist 4 cm von B entfernt.</p>", "<p>Точка C лежить на відстані 4 см від B.</p>"] });
    k.cut("C₁", "r:A", "k:B", 0, { t: ["Erster Schnittpunkt", "Перша точка перетину"], b: ["<p>Der Bogen trifft die Linie hier. Das ist der Punkt <b>C₁</b>.</p>", "<p>Дуга перетинає лінію тут. Це точка <b>C₁</b>.</p>"] });
    k.cut("C₂", "r:A", "k:B", 1, { t: ["Zweiter Schnittpunkt", "Друга точка перетину"], b: ["<p>Der Bogen trifft die Linie <b>noch einmal</b>. Das ist der Punkt <b>C₂</b>.</p>", "<p>Дуга перетинає лінію <b>ще раз</b>. Це точка <b>C₂</b>.</p>"] });
    k.join("B", "C₁"); k.join("B", "C₂");
    k.note({ t: ["Zwei verschiedene Dreiecke", "Два різні трикутники"], b: ["<p>Es gibt <b>zwei</b> Dreiecke: ABC₁ und ABC₂. Beide passen zu den Angaben. Sie sind aber <b>nicht</b> deckungsgleich.</p><p><b>Merke:</b> Zwei Seiten und ein Winkel reichen nur, wenn der Winkel <b>gegenüber der längeren Seite</b> liegt (SsW) oder <b>zwischen</b> den Seiten (SWS).</p>", "<p>Існують <b>два</b> трикутники: ABC₁ і ABC₂. Обидва відповідають даним. Але вони <b>не</b> рівні.</p><p><b>Запам’ятай:</b> двох сторін і кута достатньо лише тоді, коли кут лежить <b>проти довшої сторони</b> (SsW) або <b>між</b> сторонами (SWS).</p>"] });
  });
})(window.KG);
