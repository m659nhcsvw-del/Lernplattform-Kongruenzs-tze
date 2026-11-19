# Lernplattform Kongruenzsätze (Jahrgang 7, Niedersachsen)

Zweisprachige Lernplattform (Deutsch / Ukrainisch) zu den Kongruenzsätzen SSS, SWS, WSW und SsW für eine leistungsschwächere 7. Klasse.
Machart, Seitenrahmen und Didaktik nach der „Lernplattform Analysis“; die 3D-Musterlösungen nach dem Vorbild „WLAN-Router im Schulgebäude – 3D-Musterlösung“.
Alles läuft statisch im Browser, **keine KI zur Laufzeit**, keine Schülerdaten verlassen das Gerät. Bewusst **ohne** CAS-Rechner, Formeleditor und Funktionen-Explorer.

## Starten
- `index.html` per Doppelklick öffnen (es wird nichts nachgeladen außer den Schriften) oder im Ordner `python3 -m http.server 8791` starten.
- three.js r128 liegt lokal in `libs/`. Nur die Schriften (Google Fonts) kommen aus dem Netz.
- Sprache: oben rechts „Optionen“ → Deutsch / Українська (wird im Browser gemerkt).

## Inhalt
| Tab | Inhalt |
|---|---|
| Start | Wegweiser, erste Animation |
| 1 · Theorie | 1.0 Fundament · 1.1 kongruent · 1.2 drei Angaben · 1.3 SSS · 1.4 SWS · 1.5 WSW · 1.6 SsW (mit Gegenbeispiel) · 1.7 WWW reicht nicht · 1.8 Welcher Satz? · 1.9 Sachaufgaben · Zusammenfassung. Je Abschnitt: Einstieg → Probiere aus (Animation) → Vorgehen → Merke → Häufiger Fehler → Selbsttest |
| 2 · Musterlösungen 5–12 | Aufgaben 5 bis 12 aus „Kongruenz – Anwendungen 1–12“ als 3D-Musterlösung, nur mit Kongruenzsätzen (zeichnen, messen, umrechnen; kein Pythagoras) |
| 3 · Aufgaben mit Lernhilfen | je Kongruenzsatz 2 Textaufgaben mit Abbildung, 3 gestuften Lernhilfen, Ergebnisprüfung und 3D-Musterlösung |
| 4 · Aufgaben ohne Lernhilfen | je Kongruenzsatz 2 Textaufgaben mit Abbildung, Ergebnisprüfung und 3D-Musterlösung |
| Lernkarten | 8 Karten DIN A6 (`lernkarten.html#k1` … `#k8`): je Satz eine einfache Konstruktion und eine Textaufgabe mit mehrstufiger Konstruktion |
| Videos | Links zu Erklärvideos (Cornelsen „Fundamente der Mathematik“: SSS, SWS, SsW, Winkel, Maßstab; WSW von „Mathehilfen“, da Cornelsen dazu kein Video hat) |
| Wissensspeicher | Übersicht der Sätze, Fahrplan, Wörterliste Deutsch – Ukrainisch |

## Dateien
| Pfad | Zweck |
|---|---|
| `index.html`, `shared/basis.css`, `shared/kg.css` | Seitenrahmen und Stile (Basis aus der Analysis-Plattform) |
| `shared/kg-geo.js` | Konstruktionsmodell: `seg`, `ang`, `mark`, `arc`, `cut`, `join`, `meas`, `measAng`, `lot`, `note`. Daraus entstehen Animation, SVG-Zeichnung und die Schritt-Texte in beiden Sprachen (`KG.kText`) |
| `shared/kg-3d.js` | 3D-Player (ein WebGL-Fenster): „Wirklichkeit“ (Welt-Baukasten `W.…`) und „Heft“ (Karopapier, Geodreieck, Lineal, Zirkel, Bleistift) |
| `shared/kg-app.js` | Tabs, Sprachen, Abschnitte, Quiz, Aufgabenkarten mit Prüfung (Fortschritt nur im Browser) |
| `inhalt/szenen-theorie.js` | Animationen `t-sss`, `t-sws`, `t-wsw`, `t-ssw`, `t-ssw2` |
| `inhalt/theorie.js` | Texte des Theoriekapitels |
| `inhalt/loesungen-5-12.js` | Szenen `a5` … `a12`, Standard-Schritte `KG.H` (Maßstab, Umrechnen, Antwort) |
| `inhalt/aufgaben.js` | 16 Aufgaben; `def({...})` erzeugt aus einer Beschreibung Abbildung, Lernhilfe 3, Prüfwert und 3D-Szene `l-…` |
| `inhalt/karten.js`, `lernkarten.html`, `shared/lernkarten.js/.css` | Lernkarten |
| `inhalt/rahmen.js` | Start, Aufgabentexte 5–12, Videos, Wissensspeicher |

Texte in zwei Sprachen stehen immer als Paar `["Deutsch", "Українська"]`.

## Hinweise
- Längen bis 7 cm werden in der Animation mit dem Geodreieck gezeichnet (Null in der Mitte), längere mit dem Lineal.
- Die Winkel der Aufgaben 8, 9 und 11 sind wie im Artefakt „Kongruenz – Anwendungen 1–12“ gedeutet; bitte mit den Abbildungen im Buch vergleichen.
- Aufgabe 12: Winkel und Entfernungen sind aus den Koordinaten von Hannover, Bremen, Walsrode und Lüneburg berechnet und gerundet.
- Die ukrainischen Texte sind maschinell erstellt und sollten von einer Person mit Ukrainischkenntnissen gegengelesen werden.
- Video-Links geprüft am 12. November 2026.

---
Copyright B. Ericke – Schuljahr 2026/2027. Nur für den Unterricht. Weitergabe, Veränderungen, Veröffentlichung durch Dritte nicht gestattet.

## Verschleierte Version für GitHub
`dist/` enthält die verschleierte, veröffentlichungsfertige Fassung (siehe `werkzeuge/OBFUSKATION.md`). Zum Veröffentlichen den **Inhalt von `dist/`** hochladen, nicht den Hauptordner. Nach Änderungen am Quelltext muss `dist/` neu gebaut werden.
