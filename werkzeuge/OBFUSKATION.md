# Verschleierte Version (dist/)

`dist/` ist eine eigenständig lauffähige Fassung der Plattform mit verschleiertem Quelltext, gedacht zum Veröffentlichen auf GitHub Pages. Aufgaben, Lösungen und Texte stehen nicht mehr lesbar im Quelltext. Verfahren und Werkzeuge sind dieselben wie in der Lernplattform Analysis.

## Veröffentlichen auf GitHub
Den **Inhalt von `dist/`** in das Repository hochladen (nicht den Hauptordner). `.nojekyll` ist enthalten. Startseite ist `index.html`.

## Inhalt von dist/
- **Verschleiert (10 Dateien):** `shared/kg-geo.js`, `kg-3d.js`, `kg-app.js`, `lernkarten.js` (Kategorie „core“) und alle sechs Dateien unter `inhalt/` (Kategorie „content“).
- **Unverändert:** `index.html`, `lernkarten.html`, `shared/*.css`, `libs/three.min.js`.
- **Nicht enthalten:** `werkzeuge/`, `LIESMICH.md`.

## Aufbau (zwei Schichten)
1. javascript-obfuscator 5.9.0: Bezeichner umbenannt, Kontrollfluss zerlegt, Zeichenketten in ein codiertes Array ausgelagert, Selbstschutz.
2. Hüllschicht: Die ganze Datei wird mit einem Zufallsschlüssel XOR-verknüpft und Base64-codiert; ein verschleierter Lade-Stummel entschlüsselt sie beim Laden.

## Grenzen
Alles, was im Browser läuft, kann der Browser auch lesen. Die Verschleierung verhindert einfaches „Quelltext ansehen“, Textsuche und schnelles Herauskopieren. Gegen einen gezielten technischen Angriff schützt sie nicht. Die Ergebnisprüfung läuft im Browser, die Lösungen stecken also (verschleiert) in der Seite.

## Neu bauen (nach jeder Änderung am Quelltext)
1. `dist/` leeren und kopieren: `index.html`, `lernkarten.html`, `shared/*.css`, `libs/`, dazu eine leere Datei `.nojekyll`.
2. `python3 werkzeuge/_obf_server.py` starten (Port 8766).
3. `http://127.0.0.1:8766/werkzeuge/_obf_harness.html` im Browser öffnen.
4. In der Konsole je Datei `await __obf1("shared/kg-geo.js", "core")` usw. aufrufen (für `inhalt/*.js` mit `"content"`); das Ergebnis landet unter `dist/<Pfad>`.
5. Server beenden. Danach `dist/index.html` über einen lokalen Server öffnen und prüfen.

Hinweis: Selten erhalten zwei Dateien denselben zufälligen Hilfsnamen (`_0x…`); dann meldet ein Tab einen Fehler. Abhilfe: die genannte Datei erneut verschleiern.

## Stand 12. November 2026
Erster Bau. Geprüft im Browser: alle 8 Tabs gefüllt, 29 Animationen werden aufgebaut, 16 Aufgaben, Ergebnisprüfung, Start einer 3D-Musterlösung, Lernkarten-Seite; keine Konsolenfehler. Textsuche nach „Kongruenz“, „Dreieck“, „Geodreieck“, „Winkel“, „Antwort“, „трикутник“ in `dist/**/*.js` ohne Treffer.
