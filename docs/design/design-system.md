# Design-System Nordvik Onboarding (verbindlich)

> Stand 11.12.2026 · **Status: verbindliche Styling-Guidelines** ([ENT-31](../konzept/06-entscheidungen.md#ent-31--design-system-als-verbindliche-styling-guidelines)) · Bezug: UX-01, UX-04, A11Y-03, A11Y-07, [ENT-27](../konzept/06-entscheidungen.md#ent-27--gestaltung-angelehnt-an-eine-framer-vorlage), [ENT-30](../konzept/06-entscheidungen.md#ent-30--logo-von-pia-in-webapp-und-studio), [ENT-32](../konzept/06-entscheidungen.md#ent-32--hell-und-dunkel-mit-umschalter), [ENT-33](../konzept/06-entscheidungen.md#ent-33--abschnittsnavigation-im-onboarding-vertikal-links)
> Umsetzung: `frontend/src/app/globals.css` (Tokens als Tailwind-Theme) und `frontend/src/components/ui/`

## Verbindlichkeit und Änderungen

Dieses Dokument beschreibt den Stand des Frontends nach PR #16, dem Logo (ENT-30) und dem Dark Mode (ENT-32). Es gilt für jede Änderung an der Webapp, auch für Vorschläge aus [layout-ideen.md](../layout-ideen.md).

**Regeln für alle (Menschen und Claude):**

1. **Nur Tokens verwenden.** Farben, Radien, Schatten und Schriften kommen aus `globals.css` (`text-ink`, `bg-surface`, `rounded-[var(--radius-card)]` usw.). Keine neuen Hex-Werte, keine neuen Schriften, keine neuen Radien direkt im Code. **Kein `bg-white`, `text-white` oder `zinc-*`:** Diese wechseln nicht mit dem Modus. Flächen sind `bg-card`, `bg-canvas` oder `bg-surface`, dunkle Akzentflächen `bg-night` mit `text-on-night`.
6. **Jede Änderung in beiden Modi prüfen** (hell und dunkel, 375 und 1440 px).
2. **Bestehende Komponenten zuerst.** Buttons, Karten, Titel, Badges, Fortschritt und Zustände aus `components/ui/` und `components/states.tsx` verwenden, nicht nachbauen.
3. **Muster beibehalten:** Serif nur für Headlines und Kennzahlen, Geist für alles andere. Zweifarbige Seitentitel (zweite Zeile grau). Pillen-Buttons ≥ 44 px. Karten flach mit 1-px-Linie. Verläufe nur dekorativ.
4. **Barrierefreiheit ist nicht verhandelbar:** Kontraste aus der Farbtabelle, Status nie nur über Farbe, echte Formularelemente, Fokus sichtbar (Abschnitt «Barrierefreiheit»).
5. **Logo** nur über `BrandMark` und `NordvikSignet` (`components/ui/brand.tsx`), Logo-Farben nur im Logo.

**Änderungen sind erlaubt, aber nie stillschweigend.** Wer (oder welcher Agent) von diesem Dokument abweichen will:

1. weist **vor** der Umsetzung darauf hin: welche Regel oder welcher Token betroffen ist, was sich ändert, warum;
2. prüft die Kontraste neu, wenn Farben betroffen sind;
3. führt nach dem Entscheid dieses Dokument und `globals.css` nach und trägt die Änderung im [Entscheidungslog](../konzept/06-entscheidungen.md) ein (neue ENT-ID, wenn sich ein Grundsatz ändert).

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

## Logo

Entwurf von Pia ([layout-ideen.md, Abschnitt 6](../layout-ideen.md#6--logo)), Quelldateien in [`logo/`](logo/). Eingebaut mit ENT-30.

| Element | Umsetzung |
|---|---|
| Signet | Haus mit Satteldach, Wände und Diagonale bilden ein N. Inline-SVG `NordvikSignet`, Haus `brand-blue` `#3E5C76`, Diagonale `brand-sage` `#8FA98F` |
| Wortmarke | «nordvik» als echter Text in **Nunito Sans 600**, Tracking 0.05 em, Farbe `brand-ink` `#2B2B2B` (14.4:1 auf Weiss). Daneben «Onboarding» in Geist, `ink-subtle` |
| Header und Login | `BrandMark` (Signet 32 px + Wortmarke). Im Header als Link «Nordvik Onboarding, zur Übersicht» |
| Favicon | `frontend/src/app/icon.svg` (Signet auf weissem, abgerundetem Grund), `apple-icon.png` 180 px |
| Studio | Workspace-Icon `studio/components/NordvikIcon.tsx` |

- Logo-Farben (`brand-*`) gelten **nur für das Logo**, nicht für UI-Elemente. UI-Akzent bleibt `accent`.
- Im Dark Mode wird das Haus heller (`#8fb0cc`) und die Wortmarke hell (`#ececee`), Salbeigrün bleibt.
- Salbeigrün hat auf Weiss nur 2.5:1. Das ist im Logo erlaubt (WCAG 1.4.11 nimmt Logos aus), darf aber nie Text oder Bedienelemente einfärben.
- Mindestgrösse Signet 20 px, Schutzraum rundum ½ Signetbreite. Nicht verzerren, nicht umfärben, nicht auf dunklen Flächen ohne weissen Grund.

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
| `brand-blue`, `brand-sage`, `brand-ink` | `#3e5c76`, `#8fa98f`, `#2b2b2b` | nur Logo (ENT-30) | siehe Abschnitt Logo |
| `card` | `#ffffff` | Karten, Eingaben, Buttons «secondary» | – |
| `night` | `#18181b` | dunkle Akzentflächen (Fortschrittskarte, Video, Meilenstein), in beiden Modi dunkel | Text `on-night` `#ffffff` 17.7:1 |

### Dark Mode (ENT-32)

Alle Farben oben sind CSS-Variablen (`--nv-*`) in `:root` (hell) und `.dark` (dunkel). Tailwind liest sie über `@theme inline`, darum wechseln alle Utilities automatisch. Die Klasse `dark` auf `<html>` setzt ein Skript vor dem ersten Zeichnen (`lib/theme.ts`), damit nichts aufblitzt. Ohne eigene Wahl folgt die Seite der Systemeinstellung, die Wahl liegt nur im `localStorage` (`nv-theme`).

**Farbkonzept:** neutrale Zinc-Töne wie im hellen Modus, kein Blaustich. Drei Ebenen von dunkel nach hell: Hintergrund, Sektion, Karte. Text hell, Akzente aufgehellt, damit sie auf Dunkel AA erreichen. Weiche Verläufe in gedämpften Nordvik-Tönen. Primäre Buttons werden zur hellen Pille mit dunklem Text.

| Token | Hell | Dunkel | Kontrast dunkel |
|---|---|---|---|
| `canvas` (Hintergrund) | `#ffffff` | `#111113` | – |
| `surface` (Sektionen) | `#f7f7f8` | `#18181b` | – |
| `card` (Karten) | `#ffffff` | `#1e1e22` | – |
| `surface-strong` | `#efeff1` | `#2a2a2f` | – |
| `night` (dunkle Akzentfläche) | `#18181b` | `#1a1a1e` + 1-px-Linie | – |
| `ink` | `#18181b` | `#f4f4f5` | 17.2 auf `canvas`, 15.1 auf `card` |
| `ink-muted` | `#52525b` | `#b4b4bc` | 9.2 auf `canvas`, 8.1 auf `card` |
| `ink-subtle` | `#71717a` | `#90909a` | 6.0 auf `canvas`, 5.3 auf `card` |
| `line` | `#e4e4e7` | `#2e2e33` | dekorativ |
| `line-strong` | `#8a8a94` | `#6e6e78` | 3.7 auf `canvas`, 3.3 auf `card` (UI ≥ 3) |
| `accent` | `#2f6b4f` | `#6cc095` | 8.6 auf `canvas`, 7.6 auf `card` |
| `accent-strong` auf `accent-soft` | `#1f4a36` auf `#e7efe9` | `#a8dcc0` auf `#15291f` | 10.0 |
| `warm` auf `warm-soft` | `#9a3b22` auf `#fbeee8` | `#f2a68c` auf `#2c1912` | 8.5 |
| `danger` auf `danger-soft` | `#a1271b` auf `#fdecea` | `#f39a90` auf `#2e1614` | 7.9 |
| `brand-blue` (Logo) | `#3e5c76` | `#8fb0cc` | 8.3 |
| `brand-ink` (Wortmarke) | `#2b2b2b` | `#ececee` | 16.0 |

- Text auf `accent`, `danger` oder `ink` als Fläche ist `text-canvas` (hell: weiss, dunkel: fast schwarz), Kontrast ≥ 8.6.
- Schatten sind im Dark Mode dunkler, der weisse Ring wird zur feinen Linie.
- Umschalter: `ThemeToggle` (`components/theme-toggle.tsx`) im Header und auf der Login-Seite. Toggle-Button nach WAI-ARIA APG: Name «Dunkles Design», Zustand über `aria-pressed`, 44 px.
- Clerk übernimmt die Farben über CSS-Variablen in `lib/clerk-appearance.ts`.
- Nicht umgeschaltet: Favicon und Studio-Icon (Signet auf weissem Grund bzw. Studio-eigenes Theme).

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
| Wortmarke Logo | Nunito Sans | 20.8 px | 600 | 0.05 em |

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
| `AppHeader`, `PageShell`, `AppFooter` | `components/app-header.tsx` | schlanke Kopfzeile, Pillen-Aktionen, mobil Menü |
| `DesktopNav`, `MobileNav` | `components/nav-links.tsx` | Navigation mit `aria-current`, mobil `<details>` |
| `SectionNav` | `components/section-nav.tsx` | Abschnitte im Onboarding: ab 1024 px vertikal links und mitlaufend, darunter waagrechte Leiste; aktiver Abschnitt per Scrollspy mit `aria-current`, weiches Scrollen (ENT-33) |
| `BrandMark`, `NordvikSignet` | `components/ui/brand.tsx` | eigenes Logo (ENT-30) |
| `ButtonLink`, `buttonClass` | `components/ui/primitives.tsx` | schwarze Pille mit Schatten, weisse Pille mit Linie, ghost, inverse |
| `Eyebrow`, `PageTitle`, `SectionTitle` | `components/ui/primitives.tsx` | Icon-Label über Serif-Headline, zweite Zeile grau |
| `Card`, `Container` | `components/ui/primitives.tsx` | 16-px-Karte mit Linie, Inhaltsbreite 1200 px |
| `StatCard` | `components/ui/primitives.tsx` | Kennzahl in Serif wie im Dashboard-Mockup |
| `Badge`, `Avatar` | `components/ui/primitives.tsx` | kleine Pille; Initialen statt Fotos |
| `ProgressBar`, `ProgressRing` | `components/ui/progress.tsx` | eigene Ergänzung, `role="progressbar"` mit Wert und Label |
| Icons | `components/ui/icons.tsx` | eigene Linien-Icons, `aria-hidden` |
| Blöcke | `components/blocks/*` | je Blocktyp eine Darstellung, siehe [Blockkatalog](../research/onboarding-content.md#blockkatalog) |
| Zustände | `components/states.tsx` | Laden (Skeleton), leer, Fehler, nicht zugeordnet, 404 |
| Clerk-Login | `lib/clerk-appearance.ts` | Karte 24 px, Serif-Titel, Pillen-Button |
| `ThemeToggle` | `components/theme-toggle.tsx` | Umschalter Hell/Dunkel (ENT-32) |

## Barrierefreiheit (WCAG 2.2 AA)

- Landmarks: `header`, `nav` (mit `aria-label`), `main`, `footer`. Ein Skip-Link «Zum Inhalt» als erstes Element.
- Überschriften lückenlos (`h1` pro Seite, Sektionen `h2`, Karten `h3`).
- Checklisten sind echte `<input type="checkbox">` mit `<label>`, der Speicherstatus wird über eine `aria-live`-Region angesagt.
- Fortschritt: `role="progressbar"` mit `aria-valuenow`, `aria-valuemin`, `aria-valuemax` und sichtbarem Text («3 von 8»).
- Quiz: `fieldset`/`legend`, Radio-Buttons, Rückmeldung als Text und Icon, nicht nur Farbe.
- Bewegung: Übergänge und weiches Scrollen nur bei `prefers-reduced-motion: no-preference`.
- Videos: nur Link zum Player plus Transkript im Block (A11Y-08).
