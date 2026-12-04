/* karten.js — 8 Lernkarten (je Kongruenzsatz: 1 einfache Konstruktion, 1 Textaufgabe mit mehrstufiger Konstruktion)
   Format wie in der Plattform Analysis: DIN A6 (zwei Blätter A5 quer, in der Mitte gefaltet). */
(function (KG) {
  "use strict";
  KG.KARTEN = [];
  /* Theorie-Innenseiten je Kongruenzsatz */
  KG.KTHEO = {
    SSS: {
      name: ["Seite – Seite – Seite", "Сторона – сторона – сторона"],
      merke: ["Stimmen zwei Dreiecke in allen <b>drei Seiten</b> überein, dann sind sie kongruent (deckungsgleich).", "Якщо два трикутники мають <b>три відповідно рівні сторони</b>, то вони рівні."],
      idee: ["Drei Stäbe lassen sich nur auf eine Art zu einem Dreieck legen. Das Dreieck ist starr.", "Три палички можна скласти в трикутник лише одним способом. Трикутник жорсткий."],
      weg: [["Zeichne eine Seite (am besten die längste).", "Kreisbogen um den ersten Endpunkt mit der zweiten Länge.", "Kreisbogen um den zweiten Endpunkt mit der dritten Länge.", "Der Schnittpunkt ist die dritte Ecke. Verbinde."], ["Накресли одну сторону (найкраще найдовшу).", "Дуга навколо першого кінця радіусом другої довжини.", "Дуга навколо другого кінця радіусом третьої довжини.", "Точка перетину — третя вершина. З’єднай."]],
      fehler: [["Die zwei kurzen Seiten sind zusammen kürzer als die lange: Es gibt kein Dreieck.", "Zirkel verstellt sich beim Zeichnen. Prüfe die Länge am Lineal.", "Bögen zu kurz gezeichnet. Sie treffen sich nicht."], ["Дві коротші сторони разом коротші за довгу: трикутника не існує.", "Циркуль зсувається під час креслення. Перевір довжину на лінійці.", "Дуги закороткі. Вони не перетинаються."]],
      werk: ["Geodreieck, Zirkel, Bleistift", "косинець, циркуль, олівець"]
    },
    SWS: {
      name: ["Seite – Winkel – Seite", "Сторона – кут – сторона"],
      merke: ["Stimmen zwei Dreiecke in <b>zwei Seiten</b> und dem <b>Winkel zwischen ihnen</b> überein, dann sind sie kongruent.", "Якщо два трикутники мають <b>дві рівні сторони</b> і рівний <b>кут між ними</b>, то вони рівні."],
      idee: ["Wie bei einer Schere: Zwei Klingen und der Winkel dazwischen legen den Abstand der Spitzen fest.", "Як у ножиць: два леза і кут між ними визначають відстань між кінчиками."],
      weg: [["Zeichne eine der beiden Seiten.", "Trage an einem Ende den Winkel an (Null des Geodreiecks auf die Ecke).", "Miss auf der neuen Linie die zweite Seite ab.", "Verbinde die beiden Endpunkte."], ["Накресли одну з двох сторін.", "Відклади кут на одному кінці (нуль косинця на вершину).", "Відміряй на новій лінії другу сторону.", "З’єднай дві кінцеві точки."]],
      fehler: [["Der Winkel liegt nicht zwischen den beiden Seiten. Dann ist es nicht SWS.", "Falsche Zahlenreihe am Geodreieck abgelesen (zum Beispiel 130° statt 50°).", "Winkel an der falschen Ecke angetragen."], ["Кут не лежить між двома сторонами. Тоді це не SWS.", "Зчитано не той ряд чисел на косинці (наприклад, 130° замість 50°).", "Кут відкладено при не тій вершині."]],
      werk: ["Geodreieck, Bleistift", "косинець, олівець"]
    },
    WSW: {
      name: ["Winkel – Seite – Winkel", "Кут – сторона – кут"],
      merke: ["Stimmen zwei Dreiecke in <b>einer Seite</b> und den <b>beiden Winkeln an dieser Seite</b> überein, dann sind sie kongruent.", "Якщо два трикутники мають <b>рівну сторону</b> і <b>два рівні кути при ній</b>, то вони рівні."],
      idee: ["Von zwei Punkten aus wird ein Ziel angepeilt. Die beiden Blicklinien treffen sich nur in einem Punkt.", "З двох точок наводять на ціль. Дві лінії погляду перетинаються лише в одній точці."],
      weg: [["Zeichne die Seite.", "Trage am ersten Ende den ersten Winkel an.", "Trage am zweiten Ende den zweiten Winkel an.", "Der Schnittpunkt der beiden Linien ist die dritte Ecke."], ["Накресли сторону.", "Відклади перший кут на першому кінці.", "Відклади другий кут на другому кінці.", "Точка перетину двох ліній — третя вершина."]],
      fehler: [["Ein Winkel liegt nicht an der Seite. Rechne erst den dritten Winkel aus (Summe 180°).", "Beide Winkel zur selben Seite hin angetragen. Die Linien müssen aufeinander zulaufen.", "Linien zu kurz gezeichnet. Sie schneiden sich nicht."], ["Один кут не лежить при стороні. Спочатку обчисли третій кут (сума 180°).", "Обидва кути відкладено в один бік. Лінії мають іти назустріч.", "Лінії закороткі. Вони не перетинаються."]],
      werk: ["Geodreieck, Bleistift", "косинець, олівець"]
    },
    SsW: {
      name: ["Seite – Seite – Winkel", "Сторона – сторона – кут"],
      merke: ["Stimmen zwei Dreiecke in <b>zwei Seiten</b> und dem <b>Winkel gegenüber der längeren Seite</b> überein, dann sind sie kongruent.", "Якщо два трикутники мають <b>дві рівні сторони</b> і рівний <b>кут проти довшої з них</b>, то вони рівні."],
      idee: ["Eine Leiter an der Wand: Länge der Leiter, Abstand unten und der rechte Winkel legen die Höhe fest.", "Драбина біля стіни: довжина драбини, відстань унизу і прямий кут визначають висоту."],
      weg: [["Zeichne die kürzere Seite.", "Trage an ihrem Ende den Winkel an.", "Kreisbogen um das andere Ende mit der längeren Seite.", "Der Bogen schneidet die Linie in der dritten Ecke. Verbinde."], ["Накресли коротшу сторону.", "Відклади кут на її кінці.", "Дуга навколо другого кінця радіусом довшої сторони.", "Дуга перетинає лінію у третій вершині. З’єднай."]],
      fehler: [["Der Winkel liegt gegenüber der kürzeren Seite. Dann kann es zwei Dreiecke geben.", "Den Kreisbogen um die falsche Ecke gezeichnet.", "SsW mit SWS verwechselt. Prüfe: Wo liegt der Winkel?"], ["Кут лежить проти коротшої сторони. Тоді можуть існувати два трикутники.", "Дугу накреслено навколо не тієї вершини.", "SsW сплутано з SWS. Перевір: де лежить кут?"]],
      werk: ["Geodreieck, Zirkel, Bleistift", "косинець, циркуль, олівець"]
    }
  };
  const K = (o) => KG.KARTEN.push(o);

  K({ nr: 1, satz: "SSS", art: 0, titel: ["Dreieck aus drei Seiten", "Трикутник за трьома сторонами"],
    aufgabe: ["<p>Konstruiere das Dreieck ABC mit</p><p><b>a = 5 cm, b = 6 cm, c = 7 cm.</b></p><p>Miss den Winkel γ bei C.</p>", "<p>Побудуй трикутник ABC, у якого</p><p><b>a = 5 см, b = 6 см, c = 7 см.</b></p><p>Виміряй кут γ при C.</p>"],
    kon: (k) => { k.seg("A", "B", 7, 0).arc("A", 6).arc("B", 5).cut("C", "k:A", "k:B", 0).join("A", "C").join("B", "C").measAng("C", "A", "B"); },
    erg: ["γ ≈ 78°", "γ ≈ 78°"] });
  K({ nr: 2, satz: "SSS", art: 1, titel: ["Das dreieckige Grundstück", "Трикутна ділянка"],
    aufgabe: ["<p>Ein Grundstück hat die Form eines Dreiecks. Die Seiten sind <b>45 m, 40 m und 30 m</b> lang.</p><p><b>a)</b> Zeichne das Grundstück im Maßstab 1 cm für 5 m.</p><p><b>b)</b> Miss den größten Winkel. Er liegt gegenüber der längsten Seite.</p><p><b>c)</b> Zeichne die Höhe auf die längste Seite. Wie lang ist sie in Wirklichkeit?</p>", "<p>Ділянка має форму трикутника. Сторони: <b>45 м, 40 м і 30 м</b>.</p><p><b>a)</b> Накресли ділянку в масштабі 1 см за 5 м.</p><p><b>b)</b> Виміряй найбільший кут. Він лежить проти найдовшої сторони.</p><p><b>c)</b> Проведи висоту до найдовшої сторони. Яка її справжня довжина?</p>"],
    fig: { P: { A: [0, 0], B: [9, 0], C: [6.06, 5.23] }, s: [["A", "B", "45 m", "g"], ["A", "C", "40 m", "g"], ["B", "C", "30 m", "g"]] },
    kon: (k) => { k.seg("A", "B", 9, 0, { lab: "45 m" }).arc("A", 8).arc("B", 6).cut("C", "k:A", "k:B", 0).join("A", "C").join("B", "C").measAng("C", "A", "B").lot("C", "A", "B", "F").meas("C", "F", { off: 0.9 }); },
    rechnung: ["45 m : 5 = 9 cm · 40 m : 5 = 8 cm · 30 m : 5 = 6 cm<br>Höhe: 5,2 cm · 5 = 26 m", "45 м : 5 = 9 см · 40 м : 5 = 8 см · 30 м : 5 = 6 см<br>Висота: 5,2 см · 5 = 26 м"],
    erg: ["b) größter Winkel ≈ 79° · c) Höhe ≈ 26 m", "b) найбільший кут ≈ 79° · c) висота ≈ 26 м"] });
  K({ nr: 3, satz: "SWS", art: 0, titel: ["Zwei Seiten und der Winkel dazwischen", "Дві сторони і кут між ними"],
    aufgabe: ["<p>Konstruiere das Dreieck ABC mit</p><p><b>c = 7 cm, b = 5 cm, α = 40°.</b></p><p>Miss die Seite a.</p>", "<p>Побудуй трикутник ABC, у якого</p><p><b>c = 7 см, b = 5 см, α = 40°.</b></p><p>Виміряй сторону a.</p>"],
    kon: (k) => { k.seg("A", "B", 7, 0).ang("A", "B", 40, 1).mark("A", 5, "C").join("B", "C").meas("B", "C"); },
    erg: ["a ≈ 4,5 cm", "a ≈ 4,5 см"] });
  K({ nr: 4, satz: "SWS", art: 1, titel: ["An der Kreuzung", "На перехресті"],
    aufgabe: ["<p>An einer Kreuzung K treffen sich zwei gerade Straßen. Sie bilden einen Winkel von <b>65°</b>. An der einen Straße liegt die Schule S, <b>400 m</b> von K entfernt. An der anderen liegt die Tankstelle T, <b>300 m</b> von K entfernt.</p><p><b>a)</b> Zeichne im Maßstab 1 cm für 50 m.</p><p><b>b)</b> Wie lang ist die Luftlinie von S nach T?</p><p><b>c)</b> Miss den Winkel bei T.</p>", "<p>На перехресті K сходяться дві прямі вулиці. Вони утворюють кут <b>65°</b>. На одній вулиці лежить школа S, за <b>400 м</b> від K. На другій — заправка T, за <b>300 м</b> від K.</p><p><b>a)</b> Накресли в масштабі 1 см за 50 м.</p><p><b>b)</b> Яка відстань по прямій від S до T?</p><p><b>c)</b> Виміряй кут при T.</p>"],
    fig: { P: { K: [0, 0], S: [8, 0], T: [2.54, 5.44] }, s: [["K", "S", "400 m", "g"], ["K", "T", "300 m", "g"], ["S", "T", "?", "q"]], w: [["K", "S", "T", "65°"]] },
    kon: (k) => { k.seg("K", "S", 8, 0, { lab: "400 m" }).ang("K", "S", 65, 1).mark("K", 6, "T", { lab: "300 m" }).join("S", "T").meas("S", "T").measAng("T", "K", "S"); },
    rechnung: ["400 m : 50 = 8 cm · 300 m : 50 = 6 cm<br>ST: 7,7 cm · 50 = 385 m", "400 м : 50 = 8 см · 300 м : 50 = 6 см<br>ST: 7,7 см · 50 = 385 м"],
    erg: ["b) ST ≈ 385 m · c) Winkel bei T ≈ 70°", "b) ST ≈ 385 м · c) кут при T ≈ 70°"] });
  K({ nr: 5, satz: "WSW", art: 0, titel: ["Eine Seite und zwei Winkel", "Сторона і два кути"],
    aufgabe: ["<p>Konstruiere das Dreieck ABC mit</p><p><b>c = 6 cm, α = 50°, β = 70°.</b></p><p>Miss die Seite b.</p>", "<p>Побудуй трикутник ABC, у якого</p><p><b>c = 6 см, α = 50°, β = 70°.</b></p><p>Виміряй сторону b.</p>"],
    kon: (k) => { k.seg("A", "B", 6, 0).ang("A", "B", 50, 1).ang("B", "A", 70, -1).cut("C", "r:A", "r:B", 0).meas("A", "C"); },
    erg: ["b ≈ 6,5 cm", "b ≈ 6,5 см"] });
  K({ nr: 6, satz: "WSW", art: 1, titel: ["Die Höhe des Kirchturms", "Висота дзвіниці"],
    aufgabe: ["<p>Paul peilt die Spitze T eines Kirchturms an. Am Punkt A misst er zwischen Boden und Blicklinie <b>30°</b>. Er geht <b>40 m</b> gerade auf den Turm zu bis zum Punkt B. Dort misst er <b>50°</b>.</p><p><b>a)</b> Wie groß ist der Winkel im Dreieck ABT bei B?</p><p><b>b)</b> Zeichne das Dreieck ABT im Maßstab 1 cm für 10 m.</p><p><b>c)</b> Zeichne die Höhe von T auf die verlängerte Linie AB. Wie hoch ist der Turm?</p>", "<p>Пауль наводить на верхівку T дзвіниці. У точці A він вимірює між землею і лінією погляду <b>30°</b>. Він іде <b>40 м</b> прямо до вежі до точки B. Там він вимірює <b>50°</b>.</p><p><b>a)</b> Який кут у трикутнику ABT при B?</p><p><b>b)</b> Накресли трикутник ABT у масштабі 1 см за 10 м.</p><p><b>c)</b> Проведи висоту від T до продовження лінії AB. Яка висота вежі?</p>"],
    fig: { P: { A: [0, 0], B: [4, 0], T: [7.76, 4.48], F: [7.76, 0] }, s: [["A", "B", "40 m", "g"], ["A", "T", "", "n"], ["B", "T", "", "n"], ["B", "F", "", "h"], ["T", "F", "?", "q", 1]], w: [["A", "B", "T", "30°"], ["B", "F", "T", "50°"]], rw: [["F", "B", "T"]], poly: ["A", "B", "T"] },
    kon: (k) => { k.seg("A", "B", 4, 0, { lab: "40 m" }).ang("A", "B", 30, 1).ang("B", "A", 130, -1).cut("T", "r:A", "r:B", 0).lot("T", "A", "B", "F").meas("T", "F", { off: 0.9 }); },
    rechnung: ["a) 180° − 50° = 130° (Nebenwinkel)<br>40 m : 10 = 4 cm<br>Höhe: 4,5 cm · 10 = 45 m", "a) 180° − 50° = 130° (суміжний кут)<br>40 м : 10 = 4 см<br>Висота: 4,5 см · 10 = 45 м"],
    erg: ["a) 130° · c) Der Turm ist etwa 45 m hoch.", "a) 130° · c) Висота вежі приблизно 45 м."] });
  K({ nr: 7, satz: "SsW", art: 0, titel: ["Zwei Seiten und der Winkel gegenüber", "Дві сторони і протилежний кут"],
    aufgabe: ["<p>Konstruiere das Dreieck ABC mit</p><p><b>b = 4 cm, c = 6,5 cm, γ = 80°.</b></p><p>Der Winkel γ liegt gegenüber der längeren Seite c.</p><p>Miss die Seite a.</p>", "<p>Побудуй трикутник ABC, у якого</p><p><b>b = 4 см, c = 6,5 см, γ = 80°.</b></p><p>Кут γ лежить проти довшої сторони c.</p><p>Виміряй сторону a.</p>"],
    kon: (k) => { k.seg("C", "A", 4, 0).ang("C", "A", 80, 1).arc("A", 6.5).cut("B", "r:C", "k:A", 0).join("A", "B").meas("C", "B"); },
    erg: ["a ≈ 5,9 cm", "a ≈ 5,9 см"] });
  K({ nr: 8, satz: "SsW", art: 1, titel: ["Die Rutsche auf dem Spielplatz", "Гірка на майданчику"],
    aufgabe: ["<p>Ein Rutschenturm ist <b>3 m</b> hoch. Er steht senkrecht auf dem Boden. Die Rutsche ist <b>6 m</b> lang. Sie führt von der Turmspitze T gerade bis zum Boden (Punkt E).</p><p><b>a)</b> Zeichne das Dreieck mit 1 cm für 1 m. F ist der Fuß des Turms.</p><p><b>b)</b> Wie weit ist das Ende E der Rutsche vom Turmfuß F entfernt?</p><p><b>c)</b> Miss den Winkel zwischen Rutsche und Boden.</p>", "<p>Вежа гірки має висоту <b>3 м</b>. Вона стоїть вертикально на землі. Гірка має довжину <b>6 м</b>. Вона веде від верхівки вежі T прямо до землі (точка E).</p><p><b>a)</b> Накресли трикутник: 1 см за 1 м. F — основа вежі.</p><p><b>b)</b> Яка відстань від кінця гірки E до основи вежі F?</p><p><b>c)</b> Виміряй кут між гіркою і землею.</p>"],
    fig: { P: { F: [0, 0], T: [0, 3], E: [5.2, 0] }, s: [["F", "T", "3 m", "g"], ["T", "E", "6 m", "g"], ["F", "E", "?", "q"]], rw: [["F", "E", "T"]], poly: ["F", "T", "E"] },
    kon: (k) => { k.seg("F", "T", 3, 90, { lab: "3 m" }).ang("F", "T", 90, -1).arc("T", 6).cut("E", "r:F", "k:T", 0).join("T", "E").meas("F", "E").measAng("E", "F", "T"); },
    rechnung: ["Der rechte Winkel bei F liegt gegenüber der Rutsche (6 m). Sie ist die längere Seite: SsW.", "Прямий кут при F лежить проти гірки (6 м). Вона — довша сторона: SsW."],
    erg: ["b) FE ≈ 5,2 m · c) Winkel bei E ≈ 30°", "b) FE ≈ 5,2 м · c) кут при E ≈ 30°"] });
})(window.KG);

/* ---------- Erweiterung: 18 Karten, sechs je Anforderungsbereich ---------- */
(function (KG) {
  "use strict";
  KG.KARTEN.forEach((k) => { k.afb = k.art === 0 ? 1 : 2; });
  const K = (o) => KG.KARTEN.push(o);
  /* AFB I */
  K({ nr: 101, afb: 1, satz: "SSS", art: 0, titel: ["Ein gleichschenkliges Dreieck", "Рівнобедрений трикутник"],
    aufgabe: ["<p>Konstruiere das Dreieck ABC mit</p><p><b>a = b = 5 cm, c = 6 cm.</b></p><p>Miss den Winkel γ an der Spitze C.</p>", "<p>Побудуй трикутник ABC, у якого</p><p><b>a = b = 5 см, c = 6 см.</b></p><p>Виміряй кут γ при вершині C.</p>"],
    kon: (k) => { k.seg("A", "B", 6, 0).arc("A", 5).arc("B", 5).cut("C", "k:A", "k:B", 0).join("A", "C").join("B", "C").measAng("C", "A", "B"); },
    erg: ["γ ≈ 74°", "γ ≈ 74°"] });
  K({ nr: 102, afb: 1, satz: "SWS", art: 0, titel: ["Ein rechtwinkliges Dreieck", "Прямокутний трикутник"],
    aufgabe: ["<p>Ein Dreieck ABC hat bei A einen rechten Winkel. Es ist</p><p><b>c = 6 cm, b = 4 cm, α = 90°.</b></p><p>Konstruiere das Dreieck und miss die Seite a.</p>", "<p>Трикутник ABC має при A прямий кут:</p><p><b>c = 6 см, b = 4 см, α = 90°.</b></p><p>Побудуй трикутник і виміряй сторону a.</p>"],
    kon: (k) => { k.seg("A", "B", 6, 0).ang("A", "B", 90, 1).mark("A", 4, "C").join("B", "C").meas("B", "C"); },
    erg: ["a ≈ 7,2 cm", "a ≈ 7,2 см"] });
  /* AFB II */
  K({ nr: 103, afb: 2, satz: "WSW", art: 1, titel: ["Wie breit ist der Fluss?", "Яка ширина річки?"],
    aufgabe: ["<p>Zwei Bäume A und B stehen am Ufer eines Flusses, <b>60 m</b> voneinander entfernt. Am anderen Ufer steht ein Pfahl C. Bei A misst man zwischen AB und der Linie zum Pfahl <b>50°</b>, bei B <b>70°</b>.</p><p><b>a)</b> Zeichne im Maßstab 1 cm für 10 m.</p><p><b>b)</b> Zeichne die Senkrechte von C auf AB.</p><p><b>c)</b> Wie breit ist der Fluss?</p>", "<p>Два дерева A і B стоять на березі річки на відстані <b>60 м</b>. На іншому березі стоїть стовп C. При A між AB і лінією на стовп — <b>50°</b>, при B — <b>70°</b>.</p><p><b>a)</b> Накресли в масштабі 1 см за 10 м.</p><p><b>b)</b> Проведи перпендикуляр з C на AB.</p><p><b>c)</b> Яка ширина річки?</p>"],
    fig: { P: { A: [0, 0], B: [6, 0], C: [4.19, 4.99] }, s: [["A", "B", "60 m", "g"], ["A", "C", "", "d"], ["B", "C", "", "d"]], w: [["A", "B", "C", "50°"], ["B", "C", "A", "70°"]] },
    kon: (k) => { k.seg("A", "B", 6, 0, { lab: "60 m" }).ang("A", "B", 50, 1).ang("B", "A", 70, -1).cut("C", "r:A", "r:B", 0).lot("C", "A", "B", "F").meas("C", "F", { off: 0.9 }); },
    rechnung: ["60 m : 10 = 6 cm · Senkrechte CF ≈ 5,0 cm · 5,0 cm · 10 = 50 m", "60 м : 10 = 6 см · перпендикуляр CF ≈ 5,0 см · 5,0 см · 10 = 50 м"],
    erg: ["c) Der Fluss ist etwa 50 m breit.", "c) Ширина річки приблизно 50 м."] });
  K({ nr: 104, afb: 2, satz: "SWS", art: 1, titel: ["Quer über den See", "Через озеро"],
    aufgabe: ["<p>Von einem Punkt P am Ufer sieht man zwei Bootsstege A und B auf der anderen Seite eines Sees. Bis A sind es <b>300 m</b>, bis B <b>400 m</b>. Der Winkel zwischen den beiden Richtungen beträgt <b>75°</b>.</p><p><b>a)</b> Zeichne im Maßstab 1 cm für 50 m.</p><p><b>b)</b> Wie weit sind die Stege voneinander entfernt?</p>", "<p>З точки P на березі видно дві пристані A і B на іншому боці озера. До A — <b>300 м</b>, до B — <b>400 м</b>. Кут між напрямками <b>75°</b>.</p><p><b>a)</b> Накресли в масштабі 1 см за 50 м.</p><p><b>b)</b> Яка відстань між пристанями?</p>"],
    fig: { P: { P: [0, 0], A: [6, 0], B: [2.07, 7.73] }, s: [["P", "A", "300 m", "g"], ["P", "B", "400 m", "g"], ["A", "B", "?", "q"]], w: [["P", "A", "B", "75°"]] },
    kon: (k) => { k.seg("P", "A", 6, 0, { lab: "300 m" }).ang("P", "A", 75, 1).mark("P", 8, "B", { lab: "400 m" }).join("A", "B").meas("A", "B"); },
    rechnung: ["300 m : 50 = 6 cm · 400 m : 50 = 8 cm · AB ≈ 8,7 cm · 8,7 cm · 50 = 435 m", "300 м : 50 = 6 см · 400 м : 50 = 8 см · AB ≈ 8,7 см · 8,7 см · 50 = 435 м"],
    erg: ["b) Die Stege sind etwa 435 m voneinander entfernt.", "b) Відстань між пристанями приблизно 435 м."] });
  /* AFB III */
  K({ nr: 105, afb: 3, satz: "SsW", art: 2, titel: ["Ein Dreieck – oder zwei?", "Один трикутник — чи два?"],
    aufgabe: ["<p>Gegeben sind <b>c = 7 cm, α = 40°</b> und <b>a = 5 cm</b>.</p><p><b>a)</b> Untersuche durch eine Konstruktion, wie viele Dreiecke es gibt.</p><p><b>b)</b> Begründe, warum das kein Kongruenzsatz ist.</p><p><b>c)</b> Untersuche, für welche Längen von a es genau ein Dreieck gibt.</p>", "<p>Дано <b>c = 7 см, α = 40°</b> і <b>a = 5 см</b>.</p><p><b>a)</b> Досліди побудовою, скільки існує трикутників.</p><p><b>b)</b> Обґрунтуй, чому це не ознака рівності.</p><p><b>c)</b> Досліди, за яких довжин a трикутник лише один.</p>"],
    kon: (k) => { k.seg("A", "B", 7, 0).ang("A", "B", 40, 1).arc("B", 5).cut("C", "r:A", "k:B", 0).cut("D", "r:A", "k:B", 1).join("B", "C").join("B", "D").meas("A", "C").meas("A", "D"); },
    rechnung: ["Der Winkel α liegt gegenüber der kürzeren Seite a = 5 cm. Der Bogen um B schneidet den Schenkel zweimal: C und D.", "Кут α лежить проти коротшої сторони a = 5 см. Дуга навколо B перетинає сторону кута двічі: C і D."],
    erg: ["a) zwei Dreiecke (b ≈ 7,5 cm oder b ≈ 3,2 cm) · c) a ≈ 4,5 cm (rechter Winkel bei C) oder a ≥ 7 cm (dann SsW)", "a) два трикутники (b ≈ 7,5 см або b ≈ 3,2 см) · c) a ≈ 4,5 см (прямий кут при C) або a ≥ 7 см (тоді SsW)"] });
  K({ nr: 106, afb: 3, satz: "SSS", art: 2, titel: ["Wann gibt es kein Dreieck?", "Коли трикутника немає?"],
    aufgabe: ["<p>Mia möchte ein Dreieck mit den Seiten <b>3 cm, 4 cm und 8 cm</b> zeichnen.</p><p><b>a)</b> Untersuche durch eine Konstruktion, ob das geht.</p><p><b>b)</b> Begründe dein Ergebnis mit den Seitenlängen.</p><p><b>c)</b> Ändere eine Seite so, dass es klappt.</p>", "<p>Міа хоче накреслити трикутник зі сторонами <b>3 см, 4 см і 8 см</b>.</p><p><b>a)</b> Досліди побудовою, чи це можливо.</p><p><b>b)</b> Обґрунтуй результат через довжини сторін.</p><p><b>c)</b> Зміни одну сторону так, щоб вийшло.</p>"],
    kon: (k) => { k.seg("A", "B", 8, 0).arc("A", 3, { a0: -80, a1: 80 }).arc("B", 4, { a0: 100, a1: 260 }); },
    rechnung: ["3 + 4 = 7 ist kleiner als 8. Die Bögen erreichen sich nicht.", "3 + 4 = 7 менше за 8. Дуги не дістають одна до одної."],
    erg: ["Kein Dreieck. Zum Beispiel mit 3 cm, 6 cm und 8 cm geht es (3 + 6 > 8).", "Трикутника немає. Наприклад, 3 см, 6 см і 8 см — можна (3 + 6 > 8)."] });
  K({ nr: 107, afb: 3, satz: "WSW", art: 2, titel: ["Drei Winkel reichen nicht", "Трьох кутів недостатньо"],
    aufgabe: ["<p>Zwei Dreiecke haben beide die Winkel <b>50°, 60° und 70°</b>.</p><p><b>a)</b> Konstruiere eines mit c = 4 cm und eines mit c = 6 cm (α = 50°, β = 60°).</p><p><b>b)</b> Untersuche, ob die Dreiecke kongruent sind.</p><p><b>c)</b> Begründe, warum WWW kein Kongruenzsatz ist.</p>", "<p>Два трикутники мають кути <b>50°, 60° і 70°</b>.</p><p><b>a)</b> Побудуй один з c = 4 см і другий з c = 6 см (α = 50°, β = 60°).</p><p><b>b)</b> Досліди, чи вони рівні.</p><p><b>c)</b> Обґрунтуй, чому WWW — не ознака.</p>"],
    kon: (k) => { k.seg("A", "B", 4, 0).ang("A", "B", 50, 1).ang("B", "A", 60, -1).cut("C", "r:A", "r:B", 0).pt("D", [5.5, 0]).seg("D", "E", 6, 0); k.steps[k.steps.length - 1].neu = true; k.ang("D", "E", 50, 1).ang("E", "D", 60, -1).cut("F", "r:D", "r:E", 0).meas("A", "C").meas("D", "F"); },
    rechnung: ["Gleiche Winkel, aber AC ≈ 3,7 cm und DF ≈ 5,5 cm.", "Кути однакові, але AC ≈ 3,7 см, а DF ≈ 5,5 см."],
    erg: ["Nicht kongruent: gleiche Form, verschiedene Größe. Für die Größe braucht man mindestens eine Seite.", "Не рівні: однакова форма, різний розмір. Для розміру потрібна хоча б одна сторона."] });
  K({ nr: 108, afb: 3, satz: "SSS", art: 2, titel: ["Der Drachen und seine Diagonale", "Дельтоїд і його діагональ"],
    aufgabe: ["<p>Ein Drachenviereck ABCD hat <b>AB = AD = 3,5 cm</b> und <b>CB = CD = 6 cm</b>. Die Diagonale AC ist <b>8 cm</b> lang.</p><p><b>a)</b> Konstruiere den Drachen.</p><p><b>b)</b> Begründe, warum die Dreiecke ABC und ADC kongruent sind.</p><p><b>c)</b> Was folgt daraus für die Winkel bei B und D?</p>", "<p>Дельтоїд ABCD має <b>AB = AD = 3,5 см</b> і <b>CB = CD = 6 см</b>. Діагональ AC = <b>8 см</b>.</p><p><b>a)</b> Побудуй дельтоїд.</p><p><b>b)</b> Обґрунтуй, чому трикутники ABC і ADC рівні.</p><p><b>c)</b> Що з цього випливає для кутів при B і D?</p>"],
    kon: (k) => { k.seg("A", "C", 8, 0).arc("A", 3.5).arc("C", 6).cut("B", "k:A", "k:C", 0).cut("D", "k:A", "k:C", 1).join("A", "B").join("B", "C").join("C", "D").join("D", "A").measAng("B", "A", "C").measAng("D", "C", "A"); },
    rechnung: ["SSS: AB = AD, CB = CD, AC ist gemeinsam.", "SSS: AB = AD, CB = CD, AC — спільна."],
    erg: ["Die Dreiecke sind nach SSS kongruent, also sind die Winkel bei B und D gleich groß (≈ 112°).", "Трикутники рівні за SSS, тому кути при B і D рівні (≈ 112°)."] });
  K({ nr: 109, afb: 3, satz: "WSW", art: 2, titel: ["Wie weit ist die Insel?", "Як далеко острів?"],
    aufgabe: ["<p>Vom Ufer aus soll die Entfernung zu einer Insel I bestimmt werden.</p><p><b>a)</b> Entwickle einen Messplan: Was muss man am Ufer messen?</p><p><b>b)</b> Man misst AB = <b>80 m</b>, bei A <b>70°</b> und bei B <b>60°</b>. Zeichne im Maßstab 1 cm für 10 m.</p><p><b>c)</b> Wie weit ist die Insel von A entfernt?</p>", "<p>З берега треба визначити відстань до острова I.</p><p><b>a)</b> Склади план вимірювань: що треба виміряти на березі?</p><p><b>b)</b> Виміряно AB = <b>80 м</b>, при A <b>70°</b>, при B <b>60°</b>. Накресли в масштабі 1 см за 10 м.</p><p><b>c)</b> Яка відстань від A до острова?</p>"],
    fig: { P: { A: [0, 0], B: [8, 0], I: [3.09, 8.5] }, s: [["A", "B", "80 m", "g"], ["A", "I", "?", "q"], ["B", "I", "", "d"]], w: [["A", "B", "I", "70°"], ["B", "I", "A", "60°"]], n: { I: ["Insel I", "Острів I"] } },
    kon: (k) => { k.seg("A", "B", 8, 0, { lab: "80 m" }).ang("A", "B", 70, 1).ang("B", "A", 60, -1).cut("I", "r:A", "r:B", 0).meas("A", "I"); },
    rechnung: ["Messplan: Standlinie AB und die beiden Winkel bei A und B → WSW. AI ≈ 9,0 cm · 10 = 90 m", "План: база AB і два кути при A і B → WSW. AI ≈ 9,0 см · 10 = 90 м"],
    erg: ["c) Die Insel ist etwa 90 m von A entfernt.", "c) Острів приблизно за 90 м від A."] });
  K({ nr: 110, afb: 3, satz: "SSS", art: 2, titel: ["Gleiche Basiswinkel begründen", "Рівність кутів при основі"],
    aufgabe: ["<p>Im Dreieck ABC ist <b>AC = BC = 5 cm</b> und <b>AB = 6 cm</b>. M ist die Mitte von AB.</p><p><b>a)</b> Konstruiere das Dreieck und zeichne CM.</p><p><b>b)</b> Begründe mit einem Kongruenzsatz, dass die Dreiecke AMC und BMC kongruent sind.</p><p><b>c)</b> Folgere daraus: α = β. Berechne beide Winkel, wenn γ = 74° ist.</p>", "<p>У трикутнику ABC <b>AC = BC = 5 см</b> і <b>AB = 6 см</b>. M — середина AB.</p><p><b>a)</b> Побудуй трикутник і проведи CM.</p><p><b>b)</b> Обґрунтуй ознакою, що трикутники AMC і BMC рівні.</p><p><b>c)</b> Зроби висновок: α = β. Обчисли обидва кути, якщо γ = 74°.</p>"],
    kon: (k) => { k.seg("A", "B", 6, 0).arc("A", 5).arc("B", 5).cut("C", "k:A", "k:B", 0).join("A", "C").join("B", "C").lot("C", "A", "B", "M").measAng("A", "B", "C").measAng("B", "C", "A"); },
    rechnung: ["SSS: AC = BC, AM = MB = 3 cm, CM gemeinsam. Winkelsumme: (180° − 74°) : 2 = 53°.", "SSS: AC = BC, AM = MB = 3 см, CM спільна. Сума кутів: (180° − 74°) : 2 = 53°."],
    erg: ["α = β ≈ 53°", "α = β ≈ 53°"] });
  /* nach AFB sortieren und durchnummerieren: 1–6 AFB I, 7–12 AFB II, 13–18 AFB III */
  const ORDER = { 1: [1, 3, 5, 7, 101, 102], 2: [2, 4, 6, 8, 103, 104], 3: [105, 106, 107, 108, 109, 110] };
  const alt = {}; KG.KARTEN.forEach((k) => { alt[k.nr] = k; });
  const neu = []; [1, 2, 3].forEach((a) => ORDER[a].forEach((n) => neu.push(alt[n])));
  neu.forEach((k, i) => { k.nr = i + 1; });
  KG.KARTEN.length = 0; neu.forEach((k) => KG.KARTEN.push(k));
})(window.KG);

/* ---------- Filmstreifen aus einer Konstruktion (Lernkarten, Abschlusstest, Übungsklassenarbeit) ---------- */
(function (KG) {
  "use strict";
  /* Schritte zu höchstens max Bildern zusammenfassen; jedes Bild zeigt die Konstruktion bis zu seinem letzten Schritt */
  KG.filmBilder = function (k, max) {
    max = max || 6; k.fin(); const G = [];
    k.steps.forEach((s, i) => {
      if (s.op === "note") return; const last = G[G.length - 1];
      const merge = last && ((s.op === "angB" && last.ops[last.ops.length - 1] === "angA") || (s.op === "join" && last.ops[last.ops.length - 1] === "join") || ((s.op === "meas" || s.op === "measAng") && /meas/.test(last.ops[last.ops.length - 1])));
      if (merge) { last.ops.push(s.op); last.st.push(s); last.bis = i + 1; } else G.push({ ops: [s.op], st: [s], bis: i + 1 });
    });
    while (G.length > max) { let best = 0, bw = 1e9; for (let i = 0; i < G.length - 1; i++) { const w = G[i].st.length + G[i + 1].st.length; if (w < bw) { bw = w; best = i; } } const a = G[best], b = G.splice(best + 1, 1)[0]; a.ops = a.ops.concat(b.ops); a.st = a.st.concat(b.st); a.bis = b.bis; }
    return G.map((g) => ({ bis: g.bis, text: g.st.map((s) => KG.kText(s).t).join(" · ") }));
  };
  KG.filmHtml = function (k, opt) {
    opt = opt || {}; const B = KG.filmBilder(k, opt.max || 6);
    return `<div class="kg-film${opt.cls ? " " + opt.cls : ""}">` + B.map((b, i) => `<figure class="kg-fr"><span class="kg-fr-n">${i + 1}</span>${KG.svgKon(k, { upTo: b.bis, rand: 0.8, sc: opt.sc || 22 })}<figcaption>${b.text}</figcaption></figure>`).join("") + `</div>`;
  };
})(window.KG);
