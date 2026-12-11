# Design: Nordvik Onboarding (Variante 2)

> Stand: 11.12.2026 · Status: gewählte Variante für das UI, noch nicht im Code umgesetzt. Grundlage für die Umsetzung im `frontend/`.

Das Team hat sich für **Variante 2** entschieden: Noto Sans, Nachtblau und Ziegelrot. Variante 1 (Grün, Space Grotesk) wurde verworfen, weil sie nach Gärtnerei aussah.

- **Mockup (interaktiv, privat):** [Nordvik Onboarding · UI-Mockup](https://claude.ai/artifact/9J38nFmC4tdwS7i7qD3aAj#page-v2), Seite «Variante 2 · Noto Sans»
- **Quellen des Mockups:** [`mockup-v2/`](mockup-v2/) (Format siehe unten)
- **Seitenstruktur und Kapitel:** [Website-Architektur](../konzept/07-website-architektur.md)

## Grundidee

Skandinavisch, klar und direkt, wie ein Einrichtungshaus: grosse, fette Titel, viel Weissraum, wenige Farben. IKEA ist Vorbild für die Haltung, nicht für das Aussehen. Logo, IKEA-Blau und -Gelb werden nicht übernommen.

## Farben

| Name | Hex | Einsatz |
|---|---|---|
| Nachtblau | `#1B2B3C` | Text, Header-Bereich, aktive Chips, Avatare |
| Nachtblau hell | `#24384D` | Zweite Fläche im dunklen Banner |
| Ziegelrot | `#B5452B` | Hauptaktion (z. B. «Los geht's», «Frage stellen»), «Heute dran», Fortschritt, Checkboxen |
| Ziegelrot hell | `#F4E1DA` | Hinweisboxen (z. B. Hausnotruf), Buddy-Avatar |
| Ziegelrot dunkel | `#6E2716` / `#8A3220` | Text auf Ziegelrot hell |
| Hellgrau | `#F2F2F0` | Seitenhintergrund, runde Icon-Knöpfe |
| Weiss | `#FFFFFF` | Karten, Header |
| Linie | `#E2E2DE` | Kartenrahmen, Trennlinien |
| Rahmen Kontrolle | `#C9CDD2` | Rahmen von Filter-Chips, Zeitachse offen |
| Grau Text | `#5B6573` | Zweittext, Ziele, Rollen |
| Hellblau | `#E7ECF2` | Kategorie-Label |
| Text auf Dunkel | `#C9D2DC` | Zweittext im dunklen Bereich |

**Regeln:**
- Ziegelrot nur für **eine** Hauptaktion pro Bereich und für «heute». Nie für Fehler, damit es nicht wie eine Warnung wirkt.
- Kontraste (E, berechnet): Nachtblau auf Weiss ca. 14:1, Grau Text auf Weiss ca. 5.9:1, Weiss auf Ziegelrot ca. 5.5:1, Grau Text auf Hellgrau ca. 5.3:1. Alle erfüllen WCAG AA (4.5:1).

## Schrift

**Noto Sans** (Google Fonts, frei). Die IKEA-Hausschrift «Noto IKEA» basiert auf Noto Sans, darum wirkt es vertraut, ohne sie zu kopieren.

| Stil | Grösse / Gewicht | Einsatz |
|---|---|---|
| Display | 48–56 px · 800 · Laufweite -0.03em | Begrüssung «Hej Luca» |
| Titel 1 | 32 px · 800 · -0.03em | Zeitabschnitt «Tag 1» |
| Titel 2 | 26 px · 800 · -0.02em | Offenes Modul, «Wen fragst du was?» |
| Titel 3 | 18 px · 700 | Geschlossene Modulkarte |
| Zwischentitel | 16 px · 700 | Blocktitel im Modul |
| Text | 15 px · 400 · Zeilenhöhe 1.55 | Fliesstext |
| Klein | 14 px · 400 | Ziele, Kontakte, Checkliste |
| Label | 12 px · 700 · Grossbuchstaben · +0.06em | «Heute dran», Abschnittslabel |

Am Handy: Display 32 px, Titel 1 26 px, Titel 2 22 px.

## Formen und Abstände

- **Ecken:** Karten und Boxen 8 px, Knöpfe und Chips als Pille (voll rund), Kategorie-Label 12 px.
- **Rahmen:** 1 px `#E2E2DE`, keine Schatten.
- **Abstände:** Raster in 4er-Schritten, Kartenabstand 12–16 px, Innenabstand Karte 18–28 px (Handy 16 px).
- **Breite:** Inhalt max. 1200 px, Seitenrand 32 px (Handy 16 px).
- **Klickflächen:** mindestens 44 × 44 px, Checklisten-Zeilen 48–52 px hoch.

## Bausteine

| Baustein | Aussehen | Status |
|---|---|---|
| Header | Weiss, Wortmarke «nordvik.» (Punkt in Ziegelrot), rechts Avatar, Name, «Abmelden» als Pille | ✅ gebaut, neuer Look |
| Begrüssung | Nachtblaue Fläche, «Hej Luca, willkommen bei Nordvik.», Rolle, Haus, Startdatum | ✅ Kopf gebaut, neuer Look |
| Heute dran | Weisse Karte im dunklen Bereich, Label in Ziegelrot, Knopf «Los geht's» | ➕ Vorschlag (H) |
| Zeitachse «Dein Weg» | Desktop: Leiste links, ✓ für erledigt, Ring in Ziegelrot für heute. Handy: Pillen, seitlich scrollbar | ✅ Menü gebaut, neue Form |
| Themen-Filter | Pillen, aktiv Nachtblau gefüllt; am Handy ein Knopf «Thema» | ➕ Vorschlag (H) |
| Modulkarte zu | Kategorie-Label, Titel, Ziel, runder Knopf mit Pfeil | ✅ gebaut, Label mit PR #10 |
| Modulkarte offen | Grosser Titel, Blöcke in zwei Spalten (Text links, Checkliste und Kontakte rechts) | ✅ Blöcke gebaut |
| Hinweisbox | Ziegelrot hell, für Wichtiges wie Notruf oder Servicedesk | neu (Darstellung eines Textblocks) |
| Checkliste | Graue Box, Fortschrittsbalken in Ziegelrot, Zähler «1 von 3 erledigt» | ✅ Block gebaut, ➕ Abhaken (H) |
| Kontakt | Runder Avatar mit Initialen, Name, Funktion, wofür | ✅ Block gebaut |
| Wen fragst du was? | Raster aus Kontaktkarten mit den Fällen aus `08` | ➕ Vorschlag (H) |
| Frage stellen | Am Desktop in der Leiste, am Handy als dunkle Karte am Ende, Link zu Claude | ➕ Vorschlag (H) |

## Seiten

| Seite | Route | Mockup |
|---|---|---|
| Meine Onboardings | `/` | `V2Start.dc.html` |
| Mein Onboarding (Desktop) | `/onboardings/[slug]` | `V2Main.dc.html` |
| Mein Onboarding (Handy) | `/onboardings/[slug]` | `V2Mobile.dc.html` |

## Mockup-Quellen

Die Dateien in [`mockup-v2/`](mockup-v2/) sind die Quellen aus dem Design-Canvas (Format `.dc.html`). Sie brauchen dessen Laufzeit (`support.js`) und lassen sich im Browser nicht direkt öffnen. Ansehen geht über den Mockup-Link oben. Für die Umsetzung sind sie als Referenz für Farben, Abstände und Texte gedacht.

## Umsetzung im Frontend (offen)

- Farben und Schrift als Tailwind-Theme in `frontend/` anlegen (Noto Sans über `next/font/google`).
- Die bestehenden Seiten auf den neuen Look umstellen. Das ändert nur das Aussehen, keine Logik.
- Die ➕-Elemente erst bauen, wenn sie als Requirement in `docs/requirements.csv` stehen. Das Abhaken in der Checkliste braucht zusätzlich eine Speicherung des Fortschritts.
- Inhalte wie Hausnotruf-Nummer und Sammelplatz für Zürich-Nord sind in `08` als «abgleichen» markiert und müssen mit Notion geprüft werden.
