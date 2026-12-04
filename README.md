# Lernplattform Kongruenzsätze – Jahrgang 7

Interaktive Lernplattform (Deutsch/Ukrainisch) zu den Kongruenzsätzen: Theorie mit Animationen, Musterlösungen in 3D, Aufgaben mit Lernhilfen, Abschlusstest, Übungsklassenarbeit (Aufbau wie Klassenarbeit Nr. 2), Checkliste, 18 Lernkarten und Klappkarten.

Gymnasium Walsrode · Mathematik · B. Ericke · Schuljahr 2026/2027

## Veröffentlichen mit GitHub Pages

1. Neues Repository anlegen und den **Inhalt** dieses Ordners hochladen (die Datei `index.html` muss oben im Repository liegen).
2. Im Repository: **Settings → Pages → Build and deployment → Source: „Deploy from a branch“**, Branch `main`, Ordner `/ (root)` → **Save**.
3. Nach ein bis zwei Minuten ist die Plattform unter `https://<benutzername>.github.io/<repository>/` erreichbar.

Die Lernkarten liegen unter `…/lernkarten.html`. Drucken: Papier A5 quer, 100 %, beidseitig, „Wenden an der kurzen Kante“.

## Datenschutz

- Die Plattform lädt **keine Inhalte von fremden Servern**: Schriften (`fonts/`) und die 3D-Bibliothek (`libs/three.min.js`) liegen im Repository.
- Videos sind nur verlinkt; YouTube wird erst beim Anklicken geöffnet.
- Einschätzungen in der Checkliste, gelöste Aufgaben und die Spracheinstellung werden nur im Browser der Schülerinnen und Schüler gespeichert (localStorage) und nicht übertragen.

## Schriften

- Fraunces (Überschriften) und IBM Plex Mono (Zahlen, Marken) liegen in `fonts/` – Lizenz: SIL Open Font License (siehe `*-OFL.txt`).
- Für den Fließtext wird **Public Sans** verwendet, wenn sie auf dem Gerät installiert ist, sonst die Systemschrift. Wer sie überall einheitlich möchte: `PublicSans-VariableFont_wght.ttf` (OFL, z. B. von github.com/uswds/public-sans) nach `fonts/` legen und in `shared/fonts.css` die Zeile für Public Sans ergänzen:
  `src:local("Public Sans"),url("../fonts/PublicSans-VariableFont_wght.ttf") format("truetype");`
- Für ukrainische Texte nutzt der Browser automatisch eine Schrift mit kyrillischen Zeichen.

## Lizenzen fremder Bestandteile

- `libs/three.min.js` – three.js, © 2010–2021 Three.js Authors, MIT-Lizenz.
- Schriften: SIL Open Font License 1.1.

## Urheberrecht

Copyright B. Ericke – Schuljahr 2026/2027. Nur für den Unterricht. Weitergabe, Veränderungen, Veröffentlichung durch Dritte nicht gestattet.
