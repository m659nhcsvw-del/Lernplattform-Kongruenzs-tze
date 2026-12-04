/* lernkarten.js — Lernkarten der Plattform Kongruenzsätze (DIN A6, zwei Blätter A5 quer, gefaltet)
   Aufruf: lernkarten.html?n=1 … 8. Sprache: wie in der Plattform (localStorage "kg-lang"), umschaltbar. */
(function (G) {
  "use strict";
  const KG = G.KG, T = KG.T, $ = (id) => document.getElementById(id);
  try { const s = localStorage.getItem("kg-lang"); if (s === "de" || s === "uk") KG.lang = s; } catch (e) { }
  const AKZ = { SSS: "#2f6f8a", SWS: "#4c7a3a", WSW: "#5b4e9e", SsW: "#a6602a" };
  function nr() { const m = /^#k(\d+)/.exec(location.hash) || /[?&]n=(\d+)/.exec(location.search); return m ? +m[1] : 1; }
  const eingebettet = (function () { try { return G.self !== G.top; } catch (e) { return true; } })();
  function fuss() { return `<div class="k-fuss">Copyright B. Ericke – Schuljahr 2026/2027. Nur für den Unterricht.</div>`; }
  function render() {
    flStop();
    const B = (de, uk) => T([de, uk]), K = KG.KARTEN, k = K.find((x) => x.nr === nr()) || K[0], th = KG.KTHEO[k.satz];
    const kon = KG.kon(); k.kon(kon); kon.fin();
    document.documentElement.lang = KG.lang; document.title = B("Lernkarten – Kongruenzsätze", "Картки – ознаки рівності");
    $("lk-eyebrow").textContent = B("Jahrgang 7 · Kongruenzsätze", "7 клас · ознаки рівності трикутників"); $("lk-titel").textContent = B("Lernkarte", "Картка") + " " + k.nr + " · " + k.satz;
    $("lk-zurueck").textContent = "☰ " + B("Übersicht", "Огляд"); $("lk-druck").textContent = "🖨 " + B("Karte drucken", "Друкувати картку"); $("lk-lang").textContent = KG.lang === "de" ? "Українська" : "Deutsch";
    if (eingebettet) { $("lk-druck").hidden = true; }
    $("lk-hinweis").innerHTML = (eingebettet ? B("<b>Drucken geht hier im Artefakt nicht.</b> Öffne zum Drucken die Plattform direkt im Browser (Datei lernkarten.html). ", "<b>Друк у цьому вікні не працює.</b> Для друку відкрий платформу прямо в браузері (файл lernkarten.html). ") : "") + B("Druck: Papier A5 quer, 100 %, beidseitig, „Wenden an der kurzen Kante“. Danach in der Mitte falten.", "Друк: папір A5 горизонтально, 100 %, двобічний, «перевертати по короткому краю». Потім скласти посередині.");
    $("lk-auswahl").innerHTML = K.map((x) => `<a class="knopf" href="#k${x.nr}" ${x.nr === k.nr ? 'aria-pressed="true"' : ""}>${x.nr} · ${x.satz}</a>`).join("");
    const band = (l) => `<div class="k-band"><span>${B("Karte", "Картка")} ${k.nr}/${K.length} · <b>${k.satz}</b>${k.afb ? " · " + ["", "AFB I", "AFB II", "AFB III"][k.afb] : ""}</span><span>${l}</span></div>`;
    const steps = kon.steps.filter((s) => s.op !== "note").map((s) => { const x = KG.kText(s); return `<li>${x.t}${s.op === "seg" || s.op === "mark" ? " (" + KG.z(s.len) + B(" cm", " см") + ")" : (s.op === "arc" ? " (r = " + KG.z(s.r) + B(" cm", " см") + ")" : (s.op === "meas" ? ": ≈ " + KG.z(s.val, 1) + B(" cm", " см") : (s.op === "measAng" ? ": ≈ " + s.val + "°" : "")))}</li>`; }).join("");
    const vorne = `<section class="seite vorne" style="--akz:${AKZ[k.satz]}">${band(B("Aufgabe", "Завдання"))}<h2 class="k-titel">${T(k.titel)}</h2><div class="aufgabe-text">${T(k.aufgabe)}</div>${k.fig ? `<div class="k-skizze">${KG.skizze(Object.assign({ px: 150, pad: 34 }, k.fig))}</div>` : ""}<div class="k-arbeit">${B("Platz für Notizen · Zeichne in dein Heft", "Місце для нотаток · кресли в зошиті")}</div><p class="kommentar">${B("Werkzeuge", "Інструменти")}: ${T(th.werk)}</p>${fuss()}</section>`;
    const hinten = `<section class="seite hinten" style="--akz:${AKZ[k.satz]}">${band(B("Musterlösung", "Зразок розв’язання"))}<div class="k-skizze kon">${KG.svgKon(kon, { rand: 0.9, sc: 30 })}</div><ol class="k-schritte">${steps}</ol>${k.rechnung ? `<p class="schritt">${T(k.rechnung)}</p>` : ""}<p class="ergebnis">${B("Ergebnis", "Результат")}: ${T(k.erg)}</p>${fuss()}</section>`;
    const AFBN = { 1: "AFB I", 2: "AFB II", 3: "AFB III" };
    const filmK = KG.kon(); k.kon(filmK); const bilder = KG.filmBilder(filmK, 6);
    const innenL = `<section class="seite innen-l" style="--akz:${AKZ[k.satz]}">${band(B("Konstruktion als Filmstreifen", "Побудова як кінострічка"))}<div class="k-film">${bilder.map((b, i) => `<div class="k-fr"><div class="k-fr-bild">${KG.svgKon(filmK, { upTo: b.bis, rand: 0.8, sc: 14 })}<span class="k-fr-n">${i + 1}</span></div><div class="k-fr-text">${b.text}</div></div>`).join("")}</div>
      <div class="k-box"><div class="k-kopf">${B("Merke", "Запам’ятай")}</div>${T(th.merke)}</div>${fuss()}</section>`;
    const innenR = `<section class="seite innen-r" style="--akz:${AKZ[k.satz]}">${band(B("Theorie, Vorgehen, Fehler", "Теорія, порядок дій, помилки"))}<h2 class="k-titel">${k.satz} · ${T(th.name)}</h2><p>${T(th.idee)}</p><div class="k-skizze">${KG.skizze(THFIG[k.satz])}</div>
      <div class="k-box"><div class="k-kopf">${B("So zeichnest du", "Як креслити")}</div><ol>${T(th.weg).map((x) => `<li>${x}</li>`).join("")}</ol></div>
      <div class="k-box"><div class="k-kopf">${B("Häufige Fehler", "Типові помилки")}</div><ul>${T(th.fehler).map((x) => `<li>${x}</li>`).join("")}</ul></div>${fuss()}</section>`;
    /* Film am Bildschirm */
    FL.k = filmK; FL.b = bilder; FL.i = 0;
    $("lk-film").innerHTML = `<div class="lkf-kopf">🎞 ${B("Die Konstruktion Schritt für Schritt", "Побудова крок за кроком")} · ${B("Karte", "Картка")} ${k.nr} · ${AFBN[k.afb] || ""}</div><div class="lkf-bild" id="lkf-bild"></div><ol class="lkf-liste" id="lkf-liste">${bilder.map((b, i) => `<li data-i="${i}">${b.text}</li>`).join("")}</ol><div class="lkf-knopf"><button class="knopf" type="button" id="lkf-zur">◀</button><button class="knopf primaer" type="button" id="lkf-play">▶ ${B("Film abspielen", "Відтворити фільм")}</button><button class="knopf" type="button" id="lkf-vor">▶</button></div>`;
    flZeige(0);
    $("lk-bahn").innerHTML = `<div class="lk-beschriftung">${B("Blatt 1 · Außenseite (links Rückseite, rechts Vorderseite)", "Аркуш 1 · зовнішній бік (ліворуч зворот, праворуч лицьовий бік)")}</div><div class="blatt">${hinten}${vorne}</div><div class="lk-beschriftung">${B("Blatt 2 · Innenseite", "Аркуш 2 · внутрішній бік")}</div><div class="blatt">${innenL}${innenR}</div>`;
  }
  const FL = { k: null, b: [], i: 0, t: null };
  function flZeige(i) { FL.i = i; const el = $("lkf-bild"); if (!el) return; el.innerHTML = KG.svgKon(FL.k, { upTo: FL.b[i].bis, rand: 0.8, sc: 34 }); document.querySelectorAll("#lkf-liste li").forEach((li, j) => { li.className = j === i ? "cur" : (j < i ? "done" : ""); }); $("lkf-zur").disabled = i <= 0; $("lkf-vor").disabled = i >= FL.b.length - 1; }
  function flStop() { clearInterval(FL.t); FL.t = null; const b = $("lkf-play"); if (b) b.textContent = "▶ " + T(["Film abspielen", "Відтворити фільм"]); }
  document.addEventListener("click", (e) => { const t = e.target; let li;
    if (t.closest("#lkf-zur")) { flStop(); flZeige(Math.max(0, FL.i - 1)); }
    else if (t.closest("#lkf-vor")) { flStop(); flZeige(Math.min(FL.b.length - 1, FL.i + 1)); }
    else if ((li = t.closest("#lkf-liste li"))) { flStop(); flZeige(+li.dataset.i); }
    else if (t.closest("#lkf-play")) { if (FL.t) { flStop(); return; } $("lkf-play").textContent = "❚❚ " + T(["Pause", "Пауза"]); flZeige(0); FL.t = setInterval(() => { if (FL.i >= FL.b.length - 1) { flStop(); return; } flZeige(FL.i + 1); }, 2200); } });
  const P0 = { A: [0, 0], B: [6, 0], C: [2.2, 3.6] };
  const THFIG = {
    SSS: { P: P0, s: [["A", "B", "c", "g"], ["A", "C", "b", "g"], ["B", "C", "a", "g"]], px: 130, pad: 32 },
    SWS: { P: P0, s: [["A", "B", "c", "g"], ["A", "C", "b", "g"], ["B", "C", "", "d"]], w: [["A", "B", "C", "α"]], px: 130, pad: 32 },
    WSW: { P: P0, s: [["A", "B", "c", "g"], ["A", "C", "", "d"], ["B", "C", "", "d"]], w: [["A", "B", "C", "α"], ["B", "A", "C", "β"]], px: 130, pad: 32 },
    SsW: { P: P0, s: [["A", "B", "c", "g"], ["A", "C", "b", "g"], ["B", "C", "", "d"]], w: [["C", "A", "B", "γ"]], px: 130, pad: 32 }
  };
  G.KG_KARTEN_START = function () {
    render(); G.addEventListener("hashchange", render);
    $("lk-druck").addEventListener("click", () => G.print());
    $("lk-lang").addEventListener("click", () => { KG.lang = KG.lang === "de" ? "uk" : "de"; try { localStorage.setItem("kg-lang", KG.lang); } catch (e) { } render(); });
  };
})(window);
