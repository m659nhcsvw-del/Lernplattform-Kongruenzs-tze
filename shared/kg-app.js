/* ==========================================================================
   kg-app.js — Rahmen der Lernplattform Kongruenzsätze (Tabs, Sprachen, Abschnitte, Quiz, Aufgaben)
   Inhalte melden sich an mit  KG.REG("tab-id", function(S){ return `…HTML…`; });
   Texte in zwei Sprachen stehen als Paar ["Deutsch", "Українська"] und werden mit KG.T(...) gewählt.
   ========================================================================== */
(function (G) {
  "use strict";
  const KG = G.KG, T = KG.T;
  const CONTENT = {};
  KG.REG = function (panel, fn) { CONTENT[panel] = fn; };
  const TABS = ["start", "theorie", "loes", "aufg1", "aufg2", "test", "karten", "arbeit", "check", "videos", "wissen"];
  const I18N = {
    eyebrow: ["Jahrgang 7 · Mathematik · Geometrie", "7 клас · Математика · Геометрія"],
    title: ["Kongruenzsätze Jg. 7 / Eri", "Ознаки рівності трикутників 7 кл. / Eri"],
    subtitle: ["Dreiecke eindeutig zeichnen und damit Längen bestimmen. Mit Animationen Schritt für Schritt, Aufgaben mit Hilfen und Lernkarten.", "Будуємо трикутники однозначно і знаходимо довжини. Анімації крок за кроком, завдання з підказками та картки."],
    menu: ["Optionen", "Опції"], collapse: ["Alle Abschnitte einklappen", "Згорнути всі розділи"], expand: ["Alle Abschnitte ausklappen", "Розгорнути всі розділи"],
    tabs: {
      start: ["Start", "Початок"], theorie: ["1 · Theorie", "1 · Теорія"], loes: ["2 · Musterlösungen 5–12", "2 · Зразки розв’язань 5–12"],
      aufg1: ["3 · Aufgaben mit Lernhilfen", "3 · Завдання з підказками"], aufg2: ["4 · Aufgaben ohne Lernhilfen", "4 · Завдання без підказок"],
      test: ["5 · Abschlusstest", "5 · Підсумковий тест"], arbeit: ["6 · Übungsklassenarbeit", "6 · Тренувальна контрольна"], check: ["Checkliste", "Чек-лист"],
      karten: ["Lernkarten", "Картки"], videos: ["Videos", "Відео"], wissen: ["Wissensspeicher", "Довідник"]
    }
  };
  try { const s = localStorage.getItem("kg-lang"); if (s === "de" || s === "uk") KG.lang = s; } catch (e) { }
  const $ = (id) => document.getElementById(id);

  /* ---------- Abschnitte ---------- */
  let sidN = 0; const OPEN = {};
  function section(title, body, open, key) {
    const id = "kg-s" + (++sidN); if (key && OPEN[key] != null) open = OPEN[key];
    return `<div class="nv-section"${key ? ` data-key="${key}"` : ""}><button class="nv-section-toggle" data-toggle="${id}" aria-expanded="${open ? "true" : "false"}"><span class="nv-chevron">▸</span><span>${title}</span></button>
      <div class="nv-section-body" id="${id}" ${open ? "" : "hidden"}>${body}</div></div>`;
  }
  function toggle(btn, want) {
    const body = $(btn.getAttribute("data-toggle")), exp = btn.getAttribute("aria-expanded") === "true", nu = want == null ? !exp : want;
    btn.setAttribute("aria-expanded", nu ? "true" : "false"); body.hidden = !nu; const k = btn.parentNode.getAttribute("data-key"); if (k) OPEN[k] = nu;
  }

  /* ---------- Quiz ---------- */
  const QUIZ = [];
  KG.quiz = function (items) {
    const n = QUIZ.length; QUIZ.push(items);
    return `<div class="kg-quiz">` + items.map((q, i) => `<div class="kg-q"><p>${T(q.q)}</p><div class="kg-opts">${q.a.map((a, j) => `<button class="kg-opt" type="button" data-quiz="${n}" data-i="${i}" data-j="${j}">${T(a)}</button>`).join("")}</div><div class="kg-fb"></div></div>`).join("") + `</div>`;
  };

  /* ---------- Aufgaben ---------- */
  KG.AUFG = [];
  KG.aufgabe = function (a) { KG.AUFG.push(a); };
  const SATZ = { SSS: "sss", SWS: "sws", WSW: "wsw", SsW: "ssw" };
  KG.satzChip = function (s) { return `<span class="kg-satz ${SATZ[s]}">${s}</span>`; };
  let done = {}; try { done = JSON.parse(localStorage.getItem("kg-done") || "{}"); } catch (e) { }
  function taskHtml(a) {
    const TXT = {
      hilfe: ["Lernhilfe", "Підказка"], stufe: ["Stufe", "Рівень"], pruef: ["Prüfe dein Ergebnis", "Перевір свій результат"], check: ["Prüfen", "Перевірити"],
      lsg: ["Musterlösung in 3D ansehen", "Переглянути зразок розв’язання в 3D"], abb: ["Abbildung (nicht maßstäblich beschriftet: blau = gegeben, rot = gesucht)", "Малюнок (синє = дано, червоне = шукане)"], geloest: ["✓ gelöst", "✓ розв’язано"],
      zeichne: ["Zeichne in dein Heft. Miss dann in deiner Zeichnung.", "Накресли в зошиті. Потім виміряй на своєму кресленні."]
    };
    let hh = "";
    if (a.hilfen) hh = `<div class="kg-btnrow">${a.hilfen.map((x, i) => `<button class="kg-btn" type="button" data-hilfe="${a.id}-${i}">${T(TXT.hilfe)} ${i + 1}</button>`).join("")}</div>` +
      a.hilfen.map((x, i) => `<div class="kg-hilfe" id="kg-h-${a.id}-${i}" hidden><b class="st">${T(TXT.hilfe)} ${i + 1} ${["· " + T(["Wo fange ich an?", "З чого почати?"]), "· " + T(["Welcher Satz? Welcher Plan?", "Яка ознака? Який план?"]), "· " + T(["Schritt für Schritt", "Крок за кроком"])][i]}</b>${T(x)}</div>`).join("");
    return `<article class="nv-task" id="task-${a.id}"><div class="nv-task-head"><span class="nv-task-num">${a.nr}</span><span class="nv-task-title">${T(a.titel)}</span>${KG.satzChip(a.satz)}<span class="kg-done" id="kg-d-${a.id}">${done[a.id] ? T(TXT.geloest) : ""}</span></div>
      <div class="nv-task-body">${T(a.text)}<figure class="kg-fig">${a.fig()}<figcaption>${T(TXT.abb)}</figcaption></figure><p class="kg-cap">${T(TXT.zeichne)}</p>${hh}
      <div class="kg-check"><label for="kg-in-${a.id}">${T(TXT.pruef)}: ${T(a.frage)}</label><div class="kg-btnrow"><input class="kg-input" id="kg-in-${a.id}" inputmode="decimal" autocomplete="off"> <span>${T(a.einheit)}</span><button class="kg-btn" type="button" data-check="${a.id}">${T(TXT.check)}</button></div><div class="kg-fb" id="kg-fb-${a.id}"></div></div>
      ${KG.platz(a.sz, T(TXT.lsg))}</div></article>`;
  }
  KG.aufgabenHtml = function (mitHilfe) {
    const L = KG.AUFG.filter((a) => !!a.hilfen === mitHilfe), n = L.filter((a) => done[a.id]).length;
    return `<p class="kg-progress" id="kg-prog-${mitHilfe ? 1 : 2}">${T(["Gelöst", "Розв’язано"])}: <b>${n}</b> ${T(["von", "з"])} ${L.length}</p>` + L.map(taskHtml).join("");
  };
  function check(id) {
    const a = KG.AUFG.find((x) => x.id === id), inp = $("kg-in-" + id), fb = $("kg-fb-" + id), v = parseFloat(String(inp.value).replace(",", ".").replace(/[^0-9.\-]/g, ""));
    if (isNaN(v)) { fb.className = "kg-fb no"; fb.innerHTML = T(["Gib eine Zahl ein.", "Введи число."]); return; }
    if (Math.abs(v - a.lsg) <= a.tol) {
      fb.className = "kg-fb ok"; fb.innerHTML = T(["<b>Richtig!</b> Dein Ergebnis passt. Genauer Wert: etwa ", "<b>Правильно!</b> Твій результат підходить. Точне значення: приблизно "]) + KG.z(a.lsg, a.nk == null ? 1 : a.nk) + " " + T(a.einheit) + ". " + T(["Kleine Unterschiede kommen vom Zeichnen und Messen.", "Невеликі відмінності виникають через креслення та вимірювання."]);
      done[id] = 1; try { localStorage.setItem("kg-done", JSON.stringify(done)); } catch (e) { } $("kg-d-" + id).textContent = T(["✓ gelöst", "✓ розв’язано"]);
    } else {
      const nah = Math.abs(v - a.lsg) <= a.tol * 3;
      fb.className = "kg-fb no"; fb.innerHTML = nah ? T(["<b>Fast.</b> Du bist nah dran. Miss noch einmal genau nach. Prüfe auch den Maßstab.", "<b>Майже.</b> Ти близько. Виміряй ще раз точно. Перевір також масштаб."]) : T(["<b>Noch nicht.</b> Prüfe: Hast du die richtigen Längen und Winkel gezeichnet? Hast du richtig umgerechnet? " + (a.hilfen ? "Nutze die Lernhilfen." : "Sieh dir die Musterlösung an."), "<b>Ще ні.</b> Перевір: чи правильні довжини й кути? Чи правильно перераховано масштаб? " + (a.hilfen ? "Скористайся підказками." : "Переглянь зразок розв’язання.")]);
    }
  }

  /* ---------- Darstellung ---------- */
  function renderPanel(id) {
    const p = $("panel-" + id), fn = CONTENT[id]; if (!p) return; sidN = id.length * 1000;
    try { p.innerHTML = fn ? fn(section) : ""; } catch (err) { console.error("Tab " + id, err); p.innerHTML = `<div class="nv-lede"><b>Dieser Bereich konnte nicht geladen werden.</b> ${String(err && err.message)}</div>`; }
  }
  function renderAll() {
    const PL = KG.player, keep = PL && PL.el && PL.el.isConnected ? { id: PL.id } : null; if (PL && PL.el) PL.el.remove();
    QUIZ.length = 0; TABS.forEach(renderPanel);
    if (keep) { const h = document.querySelector(`.kg-play[data-sz="${keep.id}"]`); if (h && h.offsetParent) PL.play(h, keep.id); }
  }
  function chrome() {
    document.documentElement.lang = KG.lang; document.title = T(I18N.title);
    $("kg-eyebrow").textContent = T(I18N.eyebrow); $("kg-title").textContent = T(I18N.title); $("kg-subtitle").textContent = T(I18N.subtitle);
    $("kg-menu-label").textContent = T(I18N.menu); $("kg-mi-collapse").textContent = T(I18N.collapse); $("kg-mi-expand").textContent = T(I18N.expand);
    ["de", "uk"].forEach((l) => $("kg-mi-" + l).setAttribute("aria-current", l === KG.lang ? "true" : "false"));
    TABS.forEach((id) => { const b = $("tabbtn-" + id); if (b) b.textContent = T(I18N.tabs[id]); });
  }
  KG.setLang = function (l) { KG.lang = l; try { localStorage.setItem("kg-lang", l); } catch (e) { } chrome(); renderAll(); };
  KG.zeigeTab = function (id, anker) {
    TABS.forEach((t) => { $("panel-" + t).setAttribute("data-active", t === id ? "true" : "false"); $("tabbtn-" + t).setAttribute("aria-selected", t === id ? "true" : "false"); });
    try { history.replaceState(null, "", "#" + id); } catch (e) { }
    if (anker) { const el = document.querySelector(`#panel-${id} [data-key="${anker}"]`); if (el) { const b = el.querySelector(".nv-section-toggle"); toggle(b, true); setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 30); return; } }
    G.scrollTo({ top: 0 });
  };
  KG.start = function () {
    const nav = document.querySelector("nav.nv-tabs");
    nav.innerHTML = TABS.map((t) => `<button class="nv-tab-btn" role="tab" id="tabbtn-${t}" data-tab="${t}" aria-selected="false"></button>`).join("");
    chrome(); renderAll();
    const h = (location.hash || "").replace("#", ""); KG.zeigeTab(TABS.indexOf(h) >= 0 ? h : "start");
    document.addEventListener("click", (e) => {
      const t = e.target; let b;
      if ((b = t.closest(".nv-tab-btn"))) { KG.zeigeTab(b.dataset.tab); return; }
      if ((b = t.closest("[data-goto]"))) { const q = b.dataset.goto.split(":"); KG.zeigeTab(q[0], q[1]); return; }
      if ((b = t.closest(".nv-section-toggle"))) { toggle(b); return; }
      if ((b = t.closest("#kg-menu-trigger"))) { const m = $("kg-menu"), o = m.hidden; m.hidden = !o; b.setAttribute("aria-expanded", o ? "true" : "false"); return; }
      if ((b = t.closest(".nv-menu-item"))) {
        if (b.dataset.lang) KG.setLang(b.dataset.lang);
        else document.querySelectorAll('.nv-panel[data-active="true"] .nv-section-toggle').forEach((x) => toggle(x, b.dataset.action === "expand"));
        $("kg-menu").hidden = true; $("kg-menu-trigger").setAttribute("aria-expanded", "false"); return;
      }
      if (!t.closest(".nv-header-menu")) { $("kg-menu").hidden = true; }
      if ((b = t.closest("[data-hilfe]"))) { const el = $("kg-h-" + b.dataset.hilfe); el.hidden = !el.hidden; return; }
      if ((b = t.closest("[data-check]"))) { check(b.dataset.check); return; }
      if ((b = t.closest(".kg-opt"))) {
        const q = QUIZ[+b.dataset.quiz][+b.dataset.i], j = +b.dataset.j, box = b.closest(".kg-q"), fb = box.querySelector(".kg-fb"), ok = j === q.r;
        box.querySelectorAll(".kg-opt").forEach((x) => x.classList.remove("ok", "no")); b.classList.add(ok ? "ok" : "no");
        fb.className = "kg-fb " + (ok ? "ok" : "no"); fb.innerHTML = (ok ? T(["<b>Richtig.</b> ", "<b>Правильно.</b> "]) : T(["<b>Noch nicht.</b> ", "<b>Ще ні.</b> "])) + (ok ? T(q.e) : T(q.f || ["Lies die Frage noch einmal. Probiere eine andere Antwort.", "Прочитай питання ще раз. Спробуй іншу відповідь."])); return;
      }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("kg-input")) check(e.target.id.replace("kg-in-", "")); });
    const hd = $("kg-header"); let col = false;
    G.addEventListener("scroll", () => { const c = G.scrollY > 90; if (c !== col) { col = c; hd.setAttribute("data-collapsed", c ? "true" : "false"); } }, { passive: true });
  };
})(window);
