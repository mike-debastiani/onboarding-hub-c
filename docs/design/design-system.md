# Design-System Nordvik Onboarding

> Stand 11.12.2026 · Bezug: UX-01, UX-04, A11Y-03, A11Y-07, [ENT-27](../konzept/06-entscheidungen.md#ent-27--gestaltung-angelehnt-an-eine-framer-vorlage)
> Umsetzung: `frontend/src/app/globals.css` (Tokens als Tailwind-Theme) und `frontend/src/components/ui/`

## Vorlage und Abgrenzung

Stil und Muster sind angelehnt an die Framer-Vorlage [aveno.framer.ai](https://aveno.framer.ai/) (analysiert im Browser am 11.12.2026, 1440 px und 800 px). Übernommen werden **nur Stil und Muster**: Typografie-Paarung, Farbstimmung, Abstände, Radien, Schatten, Komponentenmuster. **Nicht übernommen**: Logo, Markenname, Texte, Bilder, Illustrationen. Die Marke bleibt Nordvik, Bildsprache sind eigene CSS-Verläufe statt Fotos.

### Was die Vorlage ausmacht (Analyse)

| Merkmal | Beobachtung in der Vorlage (gemessen per `getComputedStyle`) | Übernahme bei uns |
|---|---|---|
| Headlines | Serif «Hedvig Letters Serif», Gewicht 400, enges Tracking (−0.04 em), H1 56/59 px, H2 48/55 px, H3 40/48 px | Gleiche Schrift (Google Fonts, OFL), kleinere Skala, weil App statt Landingpage |
| Fliesstext | «Geist», 14–20 px, Gewicht 400, Zeilenhöhe 1.35–1.5 | Geist (war schon im Projekt), Basis 16 px |
| Farben | fast nur Zinc-Grautöne: Text `#18181b`, Sekundärtext `#52525b`, Flächen `#f7f7f8`, Linien `#d4d4d8`, Dunkelbereich `#18181b` mit Karten `#27272a` | Gleiche neutrale Basis plus ein eigener Nordvik-Akzent (Waldgrün) für Fortschritt und Fokus |
| Zweifarbige Headline | zweite Zeile in Grau `#52525b` («You have questions. / We have answers.») | Muster für Seitentitel: Begrüssung schwarz, Kontext grau |
| Eyebrow | kleines Icon + 14 px Label über der Headline | `Eyebrow`-Komponente über Sektionstiteln |
| Buttons | Pillen (Radius 18 px bis voll), primär schwarz mit weissem Text und Schatten `0 4px 8px rgba(0,0,0,.15)`, sekundär weiss | `Button` primär/sekundär/ghost, Höhe ≥ 44 px (A11Y-07) |
| Radien | häufigste Werte 16 px (Karten), 24 px, 20 px, 32 px (grosse Sektionen), 999 px (Pillen) | `--radius-card` 16, `--radius-panel` 24, `--radius-section` 32 |
| Schatten | sehr zurückhaltend, oft weisse Ringe `0 0 0 6px rgba(255,255,255,.5)` um Mockups, sonst flach | Karten flach mit 1-px-Linie, ein weicher Schatten nur für hervorgehobene Elemente |
| Sektionen | grosse hellgraue Container (`#f7f7f8`, Radius 32) mit viel Weissraum, ein dunkler Sicherheits-Abschnitt | Hero auf hellgrauer Fläche mit Verlauf, dunkle Karte für «Nächster Schritt» |
| Bildsprache | weichgezeichnete Farbverläufe (warmes Orange, Hellblau) hinter UI-Mockups | eigene Verläufe in Nordvik-Tönen (Sand, Salbei, Fjordblau), rein dekorativ (`aria-hidden`) |
| App-Muster (Dashboard-Mockup) | Sidebar mit Gruppen, Kennzahlkarten mit Serif-Zahl, Tabellen, «Needs your approval»-Liste mit Karten | Dashboard: Kennzahlkarten mit Serif-Zahl, Listen mit Karten, Navigation oben (mobil: Menü) |
| Navigation | schlanke Kopfzeile, Logo links, Links mittig, Aktionen rechts, mobil Burger | gleich, mobil eigenes Menü mit `<details>` (ohne JavaScript bedienbar) |
| FAQ | Akkordeon-Karten auf hellgrau, «+» rechts | `faqBlock` mit `<details>`/`<summary>` |

## Tokens

### Farben

| Token | Wert | Verwendung | Kontrast |
|---|---|---|---|
| `ink` | `#18181b` | Text, primäre Buttons, dunkle Flächen | 17.7:1 auf Weiss |
| `ink-muted` | `#52525b` | Sekundärtext, zweite Headline-Zeile | 7.7:1 auf Weiss, 7.2:1 auf `surface` |
| `ink-subtle` | `#71717a` | Metadaten (min. 14 px) | 4.8:1 auf Weiss |
| `line` | `#e4e4e7` | dekorative Kartenränder | – (nicht informationstragend) |
| `line-strong` | `#8a8a94` | Ränder von Bedienelementen (Checkbox, Eingaben) | 3.4:1 auf Weiss (WCAG 1.4.11) |
| `surface` | `#f7f7f8` | Seitensektionen, Blockflächen | – |
| `canvas` | `#ffffff` | Seiten- und Kartenhintergrund | – |
| `accent` | `#2f6b4f` | Fortschritt, Fokus, Links, «erledigt» | 6.3:1 auf Weiss, 5.9:1 auf `surface` |
| `accent-soft` | `#e7efe9` | Flächen für Erfolg, Badges | Text `#1f4a36` darauf 8.6:1 |
| `warm` | `#9a3b22` auf `#fbeee8` | Hinweise, Termine | 6.1:1 |
| `ink-on-dark-muted` | `#a1a1aa` | Sekundärtext auf `ink` | 6.9:1 |

Fokus: 2 px `accent`, Offset 2 px, auf dunklen Flächen weiss. Status wie «erledigt» nie nur über Farbe: immer Häkchen-Icon und Text (A11Y-03).

### Typografie

| Rolle | Schrift | Grösse mobil / ab 640 px | Gewicht | Tracking |
|---|---|---|---|---|
| Display (Hero) | Hedvig Letters Serif | 36 / 52 px, Zeilenhöhe 1.05 | 400 | −0.04 em |
| H1 Seite | Hedvig Letters Serif | 32 / 44 px | 400 | −0.035 em |
| H2 Sektion | Hedvig Letters Serif | 26 / 32 px | 400 | −0.03 em |
| H3 Karte | Geist | 18 / 20 px | 500 | −0.01 em |
| Kennzahl | Hedvig Letters Serif | 32 / 40 px | 400 | −0.03 em |
| Text | Geist | 16 px, Zeilenhöhe 1.55 | 400 | normal |
| Klein / Meta | Geist | 14 px | 400 | normal |
| Eyebrow | Geist | 14 px | 500 | normal |

Schriftgrössen in `rem`, damit Zoom bis 200 % funktioniert (A11Y-05).

### Abstände, Radien, Schatten

- Raster 4 px. Seitenrand 16 px mobil, 24 px ab 640 px, 32 px ab 1024 px. Inhaltsbreite max. 1200 px, Lesetext max. 720 px.
- Abstand zwischen Sektionen 48 px mobil, 72 px Desktop. Kartenpolster 20 px mobil, 24 px Desktop.
- Radien: `--radius-sm` 10 px (Badges, Eingaben), `--radius-card` 16 px, `--radius-panel` 24 px, `--radius-section` 32 px, Pillen voll.
- Schatten: `--shadow-button` `0 4px 8px rgb(0 0 0 / .15)`, `--shadow-float` `0 1px 2px rgb(0 0 0 / .06), 0 10px 26px -6px rgb(0 0 0 / .10)`, `--shadow-ring` `0 0 0 6px rgb(255 255 255 / .5)`.
- Touch-Ziele mindestens 44 × 44 px (A11Y-07, WCAG 2.5.8 verlangt 24 px).

## Komponenten

| Komponente | Datei | Muster aus der Vorlage |
|---|---|---|
| `AppHeader` mit Navigation | `components/app-header.tsx` | schlanke Kopfzeile, Pillen-Aktionen, mobil Menü |
| `Button`, `ButtonLink` | `components/ui/button.tsx` | schwarze Pille mit Schatten, weisse Pille mit Linie |
| `Eyebrow`, `PageTitle` | `components/ui/typography.tsx` | Icon-Label über Serif-Headline, zweite Zeile grau |
| `Card`, `Panel` | `components/ui/card.tsx` | 16-px-Karte mit Linie, 32-px-Sektion auf `surface` |
| `StatCard` | `components/ui/stat-card.tsx` | Kennzahl in Serif wie im Dashboard-Mockup |
| `ProgressBar`, `ProgressRing` | `components/ui/progress.tsx` | eigene Ergänzung, `role="progressbar"` mit Wert und Label |
| `Badge` | `components/ui/badge.tsx` | kleine Pille, Text plus Icon |
| `Avatar` | `components/ui/avatar.tsx` | Initialen statt Fotos (keine Bilder der Vorlage, keine Personenfotos) |
| Blöcke | `components/blocks/*` | je Blocktyp eine Darstellung, siehe [Blockkatalog](../research/onboarding-content.md#blockkatalog) |
| Zustände | `components/states.tsx` | Laden (Skeleton), leer, Fehler, nicht zugeordnet, 404 |

## Barrierefreiheit (WCAG 2.2 AA)

- Landmarks: `header`, `nav` (mit `aria-label`), `main`, `footer`. Ein Skip-Link «Zum Inhalt» als erstes Element.
- Überschriften lückenlos (`h1` pro Seite, Sektionen `h2`, Karten `h3`).
- Checklisten sind echte `<input type="checkbox">` mit `<label>`, der Speicherstatus wird über eine `aria-live`-Region angesagt.
- Fortschritt: `role="progressbar"` mit `aria-valuenow`, `aria-valuemin`, `aria-valuemax` und sichtbarem Text («3 von 8»).
- Quiz: `fieldset`/`legend`, Radio-Buttons, Rückmeldung als Text und Icon, nicht nur Farbe.
- Bewegung: Übergänge nur bei `prefers-reduced-motion: no-preference`.
- Videos: nur Link zum Player plus Transkript im Block (A11Y-08).
