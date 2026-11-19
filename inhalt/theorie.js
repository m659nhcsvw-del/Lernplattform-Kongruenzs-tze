/* theorie.js — Tab „1 · Theorie“: Kongruenz und die vier Kongruenzsätze (Deutsch / Ukrainisch)
   Aufbau je Abschnitt: Einstieg → Probiere aus (3D-Animation) → Erklärung → Merke → Häufige Fehler → Selbsttest */
(function (KG) {
  "use strict";
  const T = KG.T;
  const B = (de, uk) => T([de, uk]);
  const merke = (de, uk) => `<div class="nv-box merke"><p><b>${B("Merke", "Запам’ятай")}:</b> ${B(de, uk)}</p></div>`;
  const fehler = (de, uk) => `<div class="nv-box fehler"><p><b>${B("Häufiger Fehler", "Типова помилка")}:</b> ${B(de, uk)}</p></div>`;
  const lab = (de, uk) => `<div class="kg-label">${B(de, uk)}</div>`;
  const fig = (svg, de, uk) => `<figure class="kg-fig">${svg}<figcaption>${B(de, uk)}</figcaption></figure>`;
  const anim = (id, de, uk) => lab("Probiere aus", "Спробуй") + `<p>${B(de, uk)}</p>` + KG.platz(id, B("Animation starten: Schritt für Schritt mit Werkzeugen", "Запустити анімацію: крок за кроком з інструментами"));
  const TR = { A: [0, 0], B: [6, 0], C: [2.2, 3.6] };

  /* kleines Bild: Dreiecke aufeinanderlegen */
  function deck() {
    const t = "40,190 170,190 92,112";
    return `<div class="kg-deck"><svg viewBox="0 0 520 220" role="img" aria-label="${B("Zwei Dreiecke", "Два трикутники")}">
      <polygon points="${t}" fill="rgba(47,128,237,.25)" stroke="#2f80ed" stroke-width="3" stroke-linejoin="round"/>
      <g class="kg-deck-b" style="transition:transform 1.4s ease-in-out;transform-origin:40px 190px;transform:translate(270px,-34px) rotate(38deg)"><polygon points="${t}" fill="rgba(255,138,31,.3)" stroke="#ff8a1f" stroke-width="3" stroke-linejoin="round"/></g>
      <g class="kg-deck-c" style="transition:transform 1.4s ease-in-out;transform-origin:105px 190px;transform:translate(180px,10px) scale(-1,1) rotate(-12deg)"><polygon points="${t}" fill="rgba(47,184,122,.3)" stroke="#2fb87a" stroke-width="3" stroke-linejoin="round"/></g>
    </svg></div><div class="kg-btnrow"><button class="kg-btn" type="button" data-deck="1">${B("Aufeinanderlegen", "Накласти одне на одне")}</button><button class="kg-btn" type="button" data-deck="0">${B("Zurück", "Назад")}</button></div>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-deck]"); if (!b) return; const box = b.parentNode.previousElementSibling, on = b.dataset.deck === "1";
    const g1 = box.querySelector(".kg-deck-b"), g2 = box.querySelector(".kg-deck-c");
    g1.style.transform = on ? "translate(0px,0px) rotate(0deg)" : "translate(270px,-34px) rotate(38deg)";
    g2.style.transform = on ? "translate(0px,0px) scale(1,1) rotate(0deg)" : "translate(180px,10px) scale(-1,1) rotate(-12deg)";
  });

  KG.REG("theorie", function (S) {
    let h = `<div class="nv-lede">${B("<b>Darum geht es:</b> Wann sind zwei Dreiecke genau gleich? Und wie viele Angaben brauchst du, um ein Dreieck eindeutig zu zeichnen? Die Antwort geben die vier <b>Kongruenzsätze</b>. Tippe auf eine Überschrift, um den Abschnitt zu öffnen.", "<b>Про що йдеться:</b> коли два трикутники точно однакові? І скільки даних потрібно, щоб накреслити трикутник однозначно? Відповідь дають чотири <b>ознаки рівності трикутників</b> (Kongruenzsätze). Натисни на заголовок, щоб відкрити розділ.")}</div>`;

    /* ---------- 1.0 Fundament ---------- */
    h += S(B("1.0 · Dein Fundament: Das musst du schon können", "1.0 · Твоя основа: це треба вже вміти"),
      `<p class="kg-gross">${B("Ein Dreieck hat drei Ecken, drei Seiten und drei Winkel.", "Трикутник має три вершини, три сторони і три кути.")}</p>` +
      fig(KG.skizze({ P: TR, poly: ["A", "B", "C"], s: [["A", "B", "c", "d"], ["A", "C", "b", "d"], ["B", "C", "a", "d"]], w: [["A", "B", "C", "α"], ["B", "A", "C", "β"], ["C", "A", "B", "γ"]], px: 260 }), "So werden Dreiecke beschriftet.", "Так позначають трикутники.") +
      `<ul><li>${B("Die <b>Ecken</b> heißen A, B, C. Man geht gegen den Uhrzeigersinn.", "<b>Вершини</b> називаються A, B, C. Ідемо проти годинникової стрілки.")}</li>
      <li>${B("Die <b>Seite a</b> liegt gegenüber der Ecke A. Die Seite b liegt gegenüber von B. Die Seite c liegt gegenüber von C.", "<b>Сторона a</b> лежить проти вершини A. Сторона b лежить проти B. Сторона c лежить проти C.")}</li>
      <li>${B("Der <b>Winkel α</b> (Alpha) liegt bei A. Der Winkel β (Beta) liegt bei B. Der Winkel γ (Gamma) liegt bei C.", "<b>Кут α</b> (альфа) лежить при A. Кут β (бета) — при B. Кут γ (гамма) — при C.")}</li>
      <li>${B("Alle drei Winkel sind zusammen immer <b>180°</b> groß.", "Сума всіх трьох кутів завжди дорівнює <b>180°</b>.")}</li></ul>` +
      lab("Deine Werkzeuge", "Твої інструменти") +
      `<ul><li>${B("<b>Geodreieck:</b> Strecken zeichnen und messen (die Null ist in der Mitte). Winkel zeichnen und messen.", "<b>Geodreieck (косинець із транспортиром):</b> креслити й вимірювати відрізки (нуль посередині). Креслити й вимірювати кути.")}</li>
      <li>${B("<b>Zirkel:</b> Kreisbögen zeichnen. Alle Punkte auf dem Bogen sind gleich weit von der Spitze entfernt.", "<b>Циркуль:</b> креслити дуги. Усі точки дуги однаково віддалені від голки.")}</li>
      <li>${B("<b>Bleistift:</b> immer gut gespitzt. Dünne Linien sind genauer.", "<b>Олівець:</b> завжди добре загострений. Тонкі лінії точніші.")}</li></ul>` +
      KG.quiz([{ q: ["In einem Dreieck sind zwei Winkel 70° und 50° groß. Wie groß ist der dritte Winkel?", "У трикутнику два кути дорівнюють 70° і 50°. Який третій кут?"], a: ["50°", "60°", "70°", "120°"], r: 1, e: ["180° − 70° − 50° = 60°.", "180° − 70° − 50° = 60°."] },
      { q: ["Welche Seite liegt gegenüber der Ecke B?", "Яка сторона лежить проти вершини B?"], a: ["a", "b", "c"], r: 1, e: ["Die Seite b liegt gegenüber von B.", "Сторона b лежить проти B."] }]), true, "t0");

    /* ---------- 1.1 Kongruent ---------- */
    h += S(B("1.1 · Was heißt „kongruent“?", "1.1 · Що означає «конгруентний» (рівний)?"),
      `<p class="kg-gross">${B("Stell dir vor: Du schneidest zwei Dreiecke aus Papier aus. Du legst sie aufeinander. Passen sie genau? Dann sind sie <b>deckungsgleich</b>.", "Уяви: ти вирізаєш два трикутники з паперу. Накладаєш їх один на одного. Вони точно збігаються? Тоді вони <b>рівні</b>.")}</p>` +
      lab("Probiere aus", "Спробуй") + `<p>${B("Das blaue, das orange und das grüne Dreieck liegen verschieden. Passen sie aufeinander?", "Синій, помаранчевий і зелений трикутники лежать по-різному. Чи збігаються вони?")}</p>` + deck() +
      `<p>${B("Du darfst ein Dreieck <b>schieben</b>, <b>drehen</b> und <b>umklappen</b> (spiegeln). Die Form und die Größe bleiben gleich.", "Трикутник можна <b>пересувати</b>, <b>повертати</b> і <b>перевертати</b> (дзеркально). Форма й розмір залишаються такими самими.")}</p>` +
      merke("Zwei Figuren heißen <b>kongruent</b> (deckungsgleich), wenn sie genau aufeinander passen. Sie haben dieselbe Form und dieselbe Größe. Dann sind alle Seiten gleich lang und alle Winkel gleich groß.", "Дві фігури називаються <b>рівними</b> (конгруентними, нім. kongruent), якщо їх можна точно накласти одна на одну. Вони мають однакову форму й однаковий розмір. Тоді всі сторони однакові завдовжки і всі кути однакові.") +
      fehler("„Die Dreiecke sehen ähnlich aus, also sind sie kongruent.“ Das reicht nicht. Auch die <b>Größe</b> muss gleich sein.", "«Трикутники схожі, отже, вони рівні». Цього недостатньо. <b>Розмір</b> теж має бути однаковий.") +
      KG.quiz([{ q: ["Ein Dreieck wird gedreht und umgeklappt. Ist es noch kongruent zum Original?", "Трикутник повернули й перевернули. Чи він досі рівний початковому?"], a: [["Ja", "Так"], ["Nein", "Ні"]], r: 0, e: ["Drehen und Umklappen ändert Form und Größe nicht.", "Поворот і перевертання не змінюють форму й розмір."] },
      { q: ["Ein Foto wird vergrößert. Ist das große Bild kongruent zum kleinen?", "Фото збільшили. Чи велике зображення рівне малому?"], a: [["Ja", "Так"], ["Nein", "Ні"]], r: 1, e: ["Die Form ist gleich, aber die Größe nicht.", "Форма однакова, але розмір — ні."] }]), false, "t1");

    /* ---------- 1.2 Drei Angaben ---------- */
    h += S(B("1.2 · Drei passende Angaben reichen", "1.2 · Трьох відповідних даних достатньо"),
      `<p class="kg-gross">${B("Ein Dreieck hat sechs Stücke: drei Seiten und drei Winkel. Musst du alle sechs kennen? Nein!", "Трикутник має шість елементів: три сторони і три кути. Чи треба знати всі шість? Ні!")}</p>
      <p>${B("Oft reichen <b>drei passende Stücke</b>. Dann kannst du das Dreieck zeichnen. Und jeder andere zeichnet genau dasselbe Dreieck. Man sagt: Das Dreieck ist <b>eindeutig</b>.", "Часто достатньо <b>трьох відповідних елементів</b>. Тоді трикутник можна накреслити. І кожен інший накреслить точно такий самий трикутник. Кажуть: трикутник <b>однозначний</b>.")}</p>
      <p>${B("Welche drei Stücke passen? Das sagen die vier Kongruenzsätze. S steht für <b>Seite</b>. W steht für <b>Winkel</b>.", "Які три елементи підходять? Про це говорять чотири ознаки. S означає <b>сторона</b> (Seite). W означає <b>кут</b> (Winkel).")}</p>
      <div class="kg-zwei">
      <div class="kg-karte sss"><h4>${KG.satzChip("SSS")} ${B("drei Seiten", "три сторони")}</h4>${KG.skizze({ P: TR, s: [["A", "B", "", "g"], ["A", "C", "", "g"], ["B", "C", "", "g"]], px: 150, pad: 30 })}</div>
      <div class="kg-karte sws"><h4>${KG.satzChip("SWS")} ${B("zwei Seiten und der Winkel dazwischen", "дві сторони і кут між ними")}</h4>${KG.skizze({ P: TR, s: [["A", "B", "", "g"], ["A", "C", "", "g"], ["B", "C", "", "d"]], w: [["A", "B", "C", ""]], px: 150, pad: 30 })}</div>
      <div class="kg-karte wsw"><h4>${KG.satzChip("WSW")} ${B("eine Seite und die zwei Winkel an ihr", "сторона і два кути при ній")}</h4>${KG.skizze({ P: TR, s: [["A", "B", "", "g"], ["A", "C", "", "d"], ["B", "C", "", "d"]], w: [["A", "B", "C", ""], ["B", "A", "C", ""]], px: 150, pad: 30 })}</div>
      <div class="kg-karte ssw"><h4>${KG.satzChip("SsW")} ${B("zwei Seiten und der Winkel gegenüber der längeren Seite", "дві сторони і кут проти довшої з них")}</h4>${KG.skizze({ P: TR, s: [["A", "B", "", "g"], ["A", "C", "", "g"], ["B", "C", "", "d"]], w: [["C", "A", "B", ""]], px: 150, pad: 30 })}</div>
      </div>
      <p class="kg-cap">${B("Blau und orange: Diese Stücke sind gegeben.", "Синє й помаранчеве: ці елементи дано.")}</p>` +
      merke("Stimmen zwei Dreiecke in drei passenden Stücken überein (SSS, SWS, WSW oder SsW), dann sind sie kongruent. Dann stimmen auch alle anderen Stücke überein.", "Якщо два трикутники збігаються у трьох відповідних елементах (SSS, SWS, WSW або SsW), то вони рівні. Тоді збігаються й усі інші елементи."), false, "t2");

    /* ---------- 1.3 SSS ---------- */
    h += S(KG.satzChip("SSS") + " " + B("1.3 · Seite – Seite – Seite", "1.3 · Сторона – сторона – сторона"),
      `<p class="kg-gross">${B("Drei Holzstäbe sind 6 cm, 4 cm und 5 cm lang. Du legst daraus ein Dreieck. Kannst du verschiedene Dreiecke legen? Nein. Es gibt nur eins.", "Три палички мають довжину 6 см, 4 см і 5 см. Ти складаєш із них трикутник. Чи можна скласти різні трикутники? Ні. Є лише один.")}</p>` +
      anim("t-sss", "Sieh dir an, wie man das Dreieck mit c = 6 cm, b = 4 cm und a = 5 cm zeichnet. Achte auf den Zirkel.", "Подивись, як креслять трикутник зі сторонами c = 6 см, b = 4 см і a = 5 см. Зверни увагу на циркуль.") +
      lab("So gehst du vor", "Як діяти") + `<ol><li>${B("Zeichne eine Seite, zum Beispiel c.", "Накресли одну сторону, наприклад c.")}</li><li>${B("Kreisbogen um A mit der Länge b.", "Дуга навколо A радіусом b.")}</li><li>${B("Kreisbogen um B mit der Länge a.", "Дуга навколо B радіусом a.")}</li><li>${B("Der Schnittpunkt ist C. Verbinde C mit A und B.", "Точка перетину — це C. З’єднай C з A і B.")}</li></ol>` +
      merke("<b>SSS:</b> Stimmen zwei Dreiecke in allen <b>drei Seiten</b> überein, dann sind sie kongruent.", "<b>SSS:</b> якщо два трикутники мають <b>три відповідно рівні сторони</b>, то вони рівні. (В українській школі: третя ознака рівності трикутників.)") +
      fehler("Nicht jede Wahl von drei Längen ergibt ein Dreieck. Die zwei kurzen Seiten müssen zusammen <b>länger</b> sein als die lange Seite. Mit 2 cm, 3 cm und 7 cm geht es nicht: Die Bögen treffen sich nicht.", "Не з будь-яких трьох довжин виходить трикутник. Дві коротші сторони разом мають бути <b>довші</b> за найдовшу. З 2 см, 3 см і 7 см не вийде: дуги не перетнуться.") +
      KG.quiz([{ q: ["Kann man aus Stäben mit 3 cm, 4 cm und 9 cm ein Dreieck legen?", "Чи можна скласти трикутник із паличок 3 см, 4 см і 9 см?"], a: [["Ja", "Так"], ["Nein", "Ні"]], r: 1, e: ["3 cm + 4 cm = 7 cm. Das ist kürzer als 9 cm.", "3 см + 4 см = 7 см. Це менше ніж 9 см."] },
      { q: ["Welches Werkzeug brauchst du bei SSS unbedingt?", "Який інструмент обов’язково потрібен для SSS?"], a: [["Zirkel", "Циркуль"], ["Taschenrechner", "Калькулятор"], ["Schere", "Ножиці"]], r: 0, e: ["Mit dem Zirkel trägst du die zweite und dritte Seite ab.", "Циркулем відкладаєш другу і третю сторони."] }]), false, "t3");

    /* ---------- 1.4 SWS ---------- */
    h += S(KG.satzChip("SWS") + " " + B("1.4 · Seite – Winkel – Seite", "1.4 · Сторона – кут – сторона"),
      `<p class="kg-gross">${B("Öffne eine Schere ein Stück. Die beiden Klingen sind zwei Seiten. Der Winkel dazwischen ist fest. Dann ist auch der Abstand der Spitzen fest.", "Розкрий ножиці. Два леза — це дві сторони. Кут між ними зафіксований. Тоді й відстань між кінчиками зафіксована.")}</p>` +
      anim("t-sws", "Sieh dir an, wie man das Dreieck mit c = 6 cm, b = 4,5 cm und α = 50° zeichnet. Achte auf das Geodreieck.", "Подивись, як креслять трикутник із c = 6 см, b = 4,5 см і α = 50°. Зверни увагу на косинець.") +
      lab("So gehst du vor", "Як діяти") + `<ol><li>${B("Zeichne eine der beiden Seiten.", "Накресли одну з двох сторін.")}</li><li>${B("Trage an einem Ende den Winkel an.", "Відклади кут на одному кінці.")}</li><li>${B("Miss auf der neuen Linie die zweite Seite ab.", "Відміряй на новій лінії другу сторону.")}</li><li>${B("Verbinde die beiden Endpunkte.", "З’єднай дві кінцеві точки.")}</li></ol>` +
      merke("<b>SWS:</b> Stimmen zwei Dreiecke in <b>zwei Seiten</b> und dem <b>Winkel zwischen diesen Seiten</b> überein, dann sind sie kongruent.", "<b>SWS:</b> якщо два трикутники мають <b>дві рівні сторони</b> і рівний <b>кут між ними</b>, то вони рівні. (Перша ознака рівності трикутників.)") +
      fehler("Der Winkel muss <b>zwischen</b> den beiden Seiten liegen. Man sagt: Er ist von den Seiten eingeschlossen. Liegt der Winkel woanders, ist es nicht SWS.", "Кут має лежати <b>між</b> двома сторонами. Якщо кут лежить деінде, це не SWS.") +
      KG.quiz([{ q: ["Gegeben: b = 5 cm, c = 7 cm. Welcher Winkel liegt zwischen diesen Seiten?", "Дано: b = 5 см, c = 7 см. Який кут лежить між цими сторонами?"], a: ["α", "β", "γ"], r: 0, e: ["Die Seiten b und c treffen sich in der Ecke A. Dort liegt α.", "Сторони b і c сходяться у вершині A. Там лежить α."] }]), false, "t4");

    /* ---------- 1.5 WSW ---------- */
    h += S(KG.satzChip("WSW") + " " + B("1.5 · Winkel – Seite – Winkel", "1.5 · Кут – сторона – кут"),
      `<p class="kg-gross">${B("Zwei Kinder stehen 6 m auseinander. Beide zeigen mit dem Arm auf denselben Vogel. Wo die beiden Richtungen sich treffen, sitzt der Vogel. Es gibt nur einen solchen Punkt.", "Двоє дітей стоять на відстані 6 м. Обоє показують рукою на того самого птаха. Там, де напрямки перетинаються, сидить птах. Така точка лише одна.")}</p>` +
      anim("t-wsw", "Sieh dir an, wie man das Dreieck mit c = 6 cm, α = 40° und β = 60° zeichnet.", "Подивись, як креслять трикутник із c = 6 см, α = 40° і β = 60°.") +
      lab("So gehst du vor", "Як діяти") + `<ol><li>${B("Zeichne die Seite.", "Накресли сторону.")}</li><li>${B("Trage am ersten Ende den ersten Winkel an.", "Відклади перший кут на першому кінці.")}</li><li>${B("Trage am zweiten Ende den zweiten Winkel an.", "Відклади другий кут на другому кінці.")}</li><li>${B("Die beiden neuen Linien schneiden sich. Das ist die dritte Ecke.", "Дві нові лінії перетинаються. Це третя вершина.")}</li></ol>` +
      merke("<b>WSW:</b> Stimmen zwei Dreiecke in <b>einer Seite</b> und den <b>beiden Winkeln an dieser Seite</b> überein, dann sind sie kongruent.", "<b>WSW:</b> якщо два трикутники мають <b>рівну сторону</b> і <b>два рівні кути при цій стороні</b>, то вони рівні. (Друга ознака рівності трикутників.)") +
      `<p>${B("<b>Tipp:</b> Kennst du zwei Winkel, dann kennst du auch den dritten. Denn alle drei sind zusammen 180°. Liegt ein Winkel nicht an der Seite, rechne zuerst den fehlenden Winkel aus.", "<b>Порада:</b> якщо ти знаєш два кути, то знаєш і третій. Бо всі три разом дають 180°. Якщо кут не лежить при стороні, спочатку обчисли кут, якого бракує.")}</p>` +
      fehler("Die beiden Winkel sind zusammen 180° oder größer. Dann laufen die Linien auseinander. Es gibt kein Dreieck.", "Два кути разом дають 180° або більше. Тоді лінії розходяться. Трикутника не існує.") +
      KG.quiz([{ q: ["Gegeben: c = 5 cm, α = 30°, γ = 100°. Wie groß ist β?", "Дано: c = 5 см, α = 30°, γ = 100°. Чому дорівнює β?"], a: ["30°", "50°", "70°"], r: 1, e: ["180° − 30° − 100° = 50°. Jetzt kennst du beide Winkel an der Seite c.", "180° − 30° − 100° = 50°. Тепер ти знаєш обидва кути при стороні c."] }]), false, "t5");

    /* ---------- 1.6 SsW ---------- */
    h += S(KG.satzChip("SsW") + " " + B("1.6 · Seite – Seite – Winkel", "1.6 · Сторона – сторона – кут"),
      `<p class="kg-gross">${B("Eine Leiter lehnt an einer Wand. Du kennst die Länge der Leiter und den Abstand unten. Die Wand steht senkrecht. Wie hoch reicht die Leiter? Auch das ist eindeutig.", "Драбина стоїть біля стіни. Ти знаєш довжину драбини й відстань унизу. Стіна вертикальна. До якої висоти дістає драбина? Це теж однозначно.")}</p>
      <p>${B("Der Name SsW hat ein großes S und ein kleines s. Das große S ist die <b>längere</b> Seite. Der Winkel liegt <b>gegenüber der längeren Seite</b>.", "У назві SsW є велика S і мала s. Велика S — це <b>довша</b> сторона. Кут лежить <b>проти довшої сторони</b>.")}</p>` +
      anim("t-ssw", "Sieh dir an, wie man das Dreieck mit b = 4 cm, c = 6 cm und γ = 70° zeichnet. Der Winkel γ liegt gegenüber der längeren Seite c.", "Подивись, як креслять трикутник із b = 4 см, c = 6 см і γ = 70°. Кут γ лежить проти довшої сторони c.") +
      lab("So gehst du vor", "Як діяти") + `<ol><li>${B("Zeichne die <b>kürzere</b> Seite. An ihr liegt der Winkel.", "Накресли <b>коротшу</b> сторону. При ній лежить кут.")}</li><li>${B("Trage den Winkel an.", "Відклади кут.")}</li><li>${B("Kreisbogen um das andere Ende mit der Länge der <b>längeren</b> Seite.", "Дуга навколо другого кінця радіусом <b>довшої</b> сторони.")}</li><li>${B("Der Bogen schneidet die Linie. Das ist die dritte Ecke.", "Дуга перетинає лінію. Це третя вершина.")}</li></ol>` +
      merke("<b>SsW:</b> Stimmen zwei Dreiecke in <b>zwei Seiten</b> und dem <b>Winkel gegenüber der längeren Seite</b> überein, dann sind sie kongruent.", "<b>SsW:</b> якщо два трикутники мають <b>дві рівні сторони</b> і рівний <b>кут проти довшої з них</b>, то вони рівні.") +
      lab("Achtung: Was passiert bei der kürzeren Seite?", "Увага: що буде з коротшою стороною?") + `<p>${B("Liegt der Winkel gegenüber der <b>kürzeren</b> Seite? Dann kann es zwei verschiedene Dreiecke geben. Sieh selbst:", "Кут лежить проти <b>коротшої</b> сторони? Тоді може існувати два різні трикутники. Подивись сам(а):")}</p>` + KG.platz("t-ssw2", B("Animation starten: zwei Dreiecke aus denselben Angaben", "Запустити анімацію: два трикутники з тих самих даних")) +
      fehler("„Zwei Seiten und irgendein Winkel reichen immer.“ Das stimmt nicht. Prüfe immer: Liegt der Winkel <b>zwischen</b> den Seiten (SWS) oder <b>gegenüber der längeren</b> Seite (SsW)?", "«Двох сторін і будь-якого кута завжди достатньо». Це неправда. Завжди перевіряй: кут лежить <b>між</b> сторонами (SWS) чи <b>проти довшої</b> сторони (SsW)?") +
      KG.quiz([{ q: ["Gegeben: a = 7 cm, b = 4 cm und ein Winkel. Bei welchem Winkel passt SsW?", "Дано: a = 7 см, b = 4 см і кут. З яким кутом підходить SsW?"], a: ["α", "β", "γ"], r: 0, e: ["α liegt gegenüber der Seite a. Die Seite a ist die längere.", "α лежить проти сторони a. Сторона a — довша."], f: ["Suche den Winkel, der gegenüber der längeren Seite (a = 7 cm) liegt.", "Шукай кут, що лежить проти довшої сторони (a = 7 см)."] }]), false, "t6");

    /* ---------- 1.7 Was nicht reicht ---------- */
    h += S(B("1.7 · Was nicht reicht: drei Winkel", "1.7 · Чого недостатньо: три кути"),
      `<p class="kg-gross">${B("Zwei Dreiecke haben dieselben drei Winkel. Sind sie dann kongruent? Nein!", "Два трикутники мають ті самі три кути. Чи вони тоді рівні? Ні!")}</p>` +
      fig(KG.skizze({ P: { A: [0, 0], B: [3, 0], C: [1.1, 1.8], D: [4.2, 0], E: [10.2, 0], F: [6.4, 3.6] }, s: [["A", "B", "", "d"], ["A", "C", "", "d"], ["B", "C", "", "d"], ["D", "E", "", "d"], ["D", "F", "", "d"], ["E", "F", "", "d"]], w: [["A", "B", "C", ""], ["B", "A", "C", ""], ["C", "A", "B", ""], ["D", "E", "F", ""], ["E", "D", "F", ""], ["F", "D", "E", ""]], aus: ["A", "B", "C", "D", "E", "F"], px: 330, pad: 26 }), "Gleiche Winkel, aber verschiedene Größe.", "Однакові кути, але різний розмір.") +
      `<p>${B("Die Dreiecke haben dieselbe Form. Das eine ist aber größer. Die Winkel sagen nichts über die Größe.", "Трикутники мають однакову форму. Але один більший. Кути нічого не говорять про розмір.")}</p>` +
      merke("Es gibt <b>keinen</b> Kongruenzsatz WWW. Du brauchst immer <b>mindestens eine Seite</b>.", "Ознаки WWW <b>не існує</b>. Завжди потрібна <b>принаймні одна сторона</b>.") +
      KG.quiz([{ q: ["Gegeben sind nur α = 60°, β = 60°, γ = 60°. Ist das Dreieck eindeutig?", "Дано лише α = 60°, β = 60°, γ = 60°. Чи трикутник однозначний?"], a: [["Ja", "Так"], ["Nein", "Ні"]], r: 1, e: ["Es kann klein oder groß sein. Es fehlt eine Seitenlänge.", "Він може бути малим або великим. Бракує довжини сторони."] }]), false, "t7");

    /* ---------- 1.8 Welcher Satz ---------- */
    h += S(B("1.8 · Welcher Kongruenzsatz passt? Übe das Erkennen", "1.8 · Яка ознака підходить? Вчимося розпізнавати"),
      `<p class="kg-gross">${B("Stelle dir immer diese Fragen:", "Завжди став собі такі запитання:")}</p>
      <ol><li>${B("Wie viele <b>Seiten</b> kenne ich?", "Скільки <b>сторін</b> я знаю?")}</li>
      <li>${B("<b>Drei Seiten</b> → SSS.", "<b>Три сторони</b> → SSS.")}</li>
      <li>${B("<b>Eine Seite</b> und zwei Winkel → WSW. (Rechne vielleicht erst den dritten Winkel aus.)", "<b>Одна сторона</b> і два кути → WSW. (Можливо, спочатку обчисли третій кут.)")}</li>
      <li>${B("<b>Zwei Seiten</b> und ein Winkel → Wo liegt der Winkel? <b>Zwischen</b> den Seiten → SWS. <b>Gegenüber der längeren</b> Seite → SsW. Gegenüber der kürzeren Seite → Vorsicht, nicht eindeutig!", "<b>Дві сторони</b> і кут → де лежить кут? <b>Між</b> сторонами → SWS. <b>Проти довшої</b> сторони → SsW. Проти коротшої → обережно, неоднозначно!")}</li></ol>` +
      KG.quiz([
        { q: ["a = 5 cm, b = 6 cm, c = 8 cm", "a = 5 см, b = 6 см, c = 8 см"], a: ["SSS", "SWS", "WSW", "SsW"], r: 0, e: ["Drei Seiten.", "Три сторони."] },
        { q: ["b = 4 cm, c = 7 cm, α = 65°", "b = 4 см, c = 7 см, α = 65°"], a: ["SSS", "SWS", "WSW", "SsW"], r: 1, e: ["α liegt zwischen b und c.", "α лежить між b і c."] },
        { q: ["c = 6 cm, α = 35°, β = 80°", "c = 6 см, α = 35°, β = 80°"], a: ["SSS", "SWS", "WSW", "SsW"], r: 2, e: ["Beide Winkel liegen an der Seite c.", "Обидва кути лежать при стороні c."] },
        { q: ["a = 8 cm, c = 5 cm, α = 70°", "a = 8 см, c = 5 см, α = 70°"], a: ["SSS", "SWS", "WSW", "SsW"], r: 3, e: ["α liegt gegenüber von a. Die Seite a ist die längere.", "α лежить проти a. Сторона a — довша."] },
        { q: ["a = 6 cm, b = 9 cm, γ = 40°", "a = 6 см, b = 9 см, γ = 40°"], a: ["SSS", "SWS", "WSW", "SsW"], r: 1, e: ["γ liegt bei C, zwischen a und b.", "γ лежить при C, між a і b."] },
        { q: ["a = 4 cm, b = 7 cm, α = 30°", "a = 4 см, b = 7 см, α = 30°"], a: ["SWS", "SsW", ["nicht eindeutig", "неоднозначно"]], r: 2, e: ["α liegt gegenüber der kürzeren Seite a. Es kann zwei Dreiecke geben.", "α лежить проти коротшої сторони a. Можуть існувати два трикутники."] }
      ]), false, "t8");

    /* ---------- 1.9 Anwenden ---------- */
    h += S(B("1.9 · Anwenden: So löst du Sachaufgaben", "1.9 · Застосування: як розв’язувати текстові задачі"),
      `<p class="kg-gross">${B("Manche Längen kann man nicht direkt messen: die Breite eines Flusses, die Höhe eines Baumes. Mit einem Dreieck und einem Kongruenzsatz geht es trotzdem.", "Деякі довжини не можна виміряти прямо: ширину річки, висоту дерева. З трикутником і ознакою рівності це все одно вдається.")}</p>
      <p>${B("Die Idee: Das Dreieck in der Wirklichkeit ist eindeutig. Also hat dein kleines Dreieck im Heft <b>genau dieselbe Form</b>. Du misst im Heft und rechnest um.", "Ідея: трикутник у дійсності однозначний. Отже, твій малий трикутник у зошиті має <b>точно таку саму форму</b>. Ти вимірюєш у зошиті й перераховуєш.")}</p>` +
      lab("Dein Fahrplan in 6 Schritten", "Твій план із 6 кроків") +
      `<ol><li>${B("<b>Skizze:</b> Zeichne die Situation grob. Schreibe alle Angaben hinein.", "<b>Ескіз:</b> намалюй ситуацію приблизно. Запиши всі дані.")}</li>
      <li>${B("<b>Dreieck suchen:</b> Welche drei Punkte bilden ein Dreieck? Was ist gegeben, was ist gesucht?", "<b>Знайди трикутник:</b> які три точки утворюють трикутник? Що дано, що шукаємо?")}</li>
      <li>${B("<b>Kongruenzsatz:</b> SSS, SWS, WSW oder SsW? Dann ist das Dreieck eindeutig.", "<b>Ознака:</b> SSS, SWS, WSW чи SsW? Тоді трикутник однозначний.")}</li>
      <li>${B("<b>Maßstab:</b> Wähle zum Beispiel 1 cm für 10 m. Rechne alle Längen um. Winkel bleiben gleich.", "<b>Масштаб:</b> обери, наприклад, 1 см за 10 м. Перерахуй усі довжини. Кути залишаються такими самими.")}</li>
      <li>${B("<b>Zeichnen und messen:</b> Zeichne genau. Miss die gesuchte Strecke.", "<b>Накресли й виміряй:</b> кресли точно. Виміряй шуканий відрізок.")}</li>
      <li>${B("<b>Umrechnen und antworten:</b> Rechne zurück in die Wirklichkeit. Schreibe einen Antwortsatz.", "<b>Перерахуй і дай відповідь:</b> перерахуй назад у справжні розміри. Запиши відповідь реченням.")}</li></ol>` +
      `<div class="nv-example"><p><b>${B("Beispiel Maßstab", "Приклад масштабу")}:</b> ${B("1 cm im Heft steht für 10 m. Eine Strecke von 60 m zeichnest du 6 cm lang. Du misst 8,6 cm. In Wirklichkeit sind das 86 m.", "1 см у зошиті означає 10 м. Відрізок 60 м ти креслиш завдовжки 6 см. Ти вимірюєш 8,6 см. Насправді це 86 м.")}</p></div>` +
      `<div class="kg-btnrow"><button class="kg-btn" data-goto="loes">${B("Weiter zu den Musterlösungen 5–12 →", "Далі до зразків розв’язань 5–12 →")}</button></div>`, false, "t9");

    /* ---------- Zusammenfassung ---------- */
    h += S(B("Zusammenfassung", "Підсумок"),
      `<div class="nv-table-wrap"><table class="nv-table"><tr><th>${B("Satz", "Ознака")}</th><th>${B("Gegeben", "Дано")}</th><th>${B("Werkzeuge", "Інструменти")}</th><th>${B("Achte auf", "Зверни увагу")}</th></tr>
      <tr><td>${KG.satzChip("SSS")}</td><td>${B("drei Seiten", "три сторони")}</td><td>${B("Geodreieck, Zirkel", "косинець, циркуль")}</td><td>${B("Die zwei kurzen Seiten sind zusammen länger als die lange.", "Дві коротші сторони разом довші за найдовшу.")}</td></tr>
      <tr><td>${KG.satzChip("SWS")}</td><td>${B("zwei Seiten und der Winkel dazwischen", "дві сторони і кут між ними")}</td><td>${B("Geodreieck", "косинець")}</td><td>${B("Der Winkel liegt zwischen den Seiten.", "Кут лежить між сторонами.")}</td></tr>
      <tr><td>${KG.satzChip("WSW")}</td><td>${B("eine Seite und die zwei Winkel an ihr", "сторона і два кути при ній")}</td><td>${B("Geodreieck", "косинець")}</td><td>${B("Die Winkel sind zusammen kleiner als 180°.", "Кути разом менші за 180°.")}</td></tr>
      <tr><td>${KG.satzChip("SsW")}</td><td>${B("zwei Seiten und der Winkel gegenüber der längeren Seite", "дві сторони і кут проти довшої з них")}</td><td>${B("Geodreieck, Zirkel", "косинець, циркуль")}</td><td>${B("Der Winkel liegt gegenüber der längeren Seite.", "Кут лежить проти довшої сторони.")}</td></tr></table></div>` +
      merke("Drei Winkel allein reichen nie. Zwei Seiten und der Winkel gegenüber der kürzeren Seite reichen auch nicht immer.", "Самих трьох кутів ніколи не досить. Двох сторін і кута проти коротшої сторони теж не завжди достатньо."), false, "t10");
    return h;
  });
})(window.KG);
