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
