# Layout-Ideen für die Webapp

> Stand 11.12.2026 · **Ideensammlung, noch nicht entschieden** · Grundlage für das spätere Design Manual (`docs/design-manual.md`)
> Bezug: [Website-Architektur](konzept/07-website-architektur.md), [Onboarding-Inhalte](research/08-onboarding-inhalte-nordvik.md), [Requirements](requirements.csv)

## Wozu diese Datei

Hier sammeln wir Ideen, wie die Webapp für Luca aussehen und sich anfühlen soll. Alles hier ist eine Hypothese (H), bis das Team entscheidet. Entscheide wandern danach in `requirements.csv` und ins [Entscheidungslog](konzept/06-entscheidungen.md).

Legende: **Grundidee** = von Pia eingebracht · **➕ Ergänzung** = Vorschlag dazu · **⚠️ Konflikt** = passt nicht zu einem bisherigen Entscheid und braucht eine Klärung · **✅ Entscheid Pia** = von Pia festgelegt, Bestätigung durch das Team noch offen

## Entscheide von Pia (11.12.2026)

| # | Frage | Entscheid | Folge |
|---|---|---|---|
| 1 | Soll der Fortschritt wirklich funktionieren? | **Ja**, keine Simulation | APP-08 (heute Could) wird Must; Product Brief Out of Scope Nr. 1 anpassen |
| 2 | Was zählt als «erledigt»? | **Checklistenpunkte und Knopf «Gelesen»**. Klickt Luca auf «Gelesen», werden die Checklistenpunkte des Moduls direkt mit abgehakt | Logik siehe [Abschnitt 1](#1--fortschritt-sichtbar-machen) |
| 3 | Sollen Videos und Quiz funktionieren? | **Ja** | CMS-08 (heute Deferred) wird für `video` und `quiz` vorgezogen; Untertitel für Videos (A11Y-08) |
| 4 | Woher kommen die Bilder? | **KI-generiert** | Kennzeichnung und Prompt-Vorlage siehe [Abschnitt 3](#3--bilder-und-vorbild) |
| 5 | Farbrichtung | **Vorgeschlagene Richtung** (Off-White, Anthrazit, Nordsee-Blau, Salbeigrün, Sand) | Kontraste prüfen, als Tokens ins Design Manual |
| 6 | Dunkelmodus | **Entschieden:** hell und dunkel mit Umschalter, Standard = Systemeinstellung ([ENT-32](konzept/06-entscheidungen.md#ent-32--hell-und-dunkel-mit-umschalter)) | Farbkonzept im [Design-System](design/design-system.md#dark-mode-ent-32) |
| 7 | Logo | **Neu gestalten** | Entwurf unter [`docs/design/logo/`](design/logo/), siehe [Abschnitt 6](#6--logo) |

> **Hinweis (ENT-31):** Das Design-System [design-system.md](design/design-system.md) ist verbindlich. Ideen hier, die davon abweichen (z. B. Farbrichtung, Bilder), brauchen einen Entscheid und ein Update des Design-Systems vor der Umsetzung.

Die Entscheide 1 und 3 vergrössern den MVP-Scope. Sie werden erst gültig, wenn das Team zustimmt; danach Eintrag als ENT im [Entscheidungslog](konzept/06-entscheidungen.md) und Anpassung von `requirements.csv`.

---

## 1 · Fortschritt sichtbar machen

**Grundidee:** Luca sieht in Prozent, wie viel vom Onboarding er schon abgeschlossen hat.

**➕ Ergänzungen**
- **Fortschrittsring oder -balken** oben auf «Mein Onboarding», zum Beispiel «42 % geschafft · 11 von 26 Punkten».
- **Fortschritt pro Zeitabschnitt** in der Zeitleiste: Tag 1 ✓ · Woche 1 60 % · Monat 1 0 %. So sieht Luca, wo er steht, ohne zu rechnen.
- **✅ Entscheid Pia: Was zählt als «erledigt»?** Jeder abgehakte Checklistenpunkt und der Knopf «Gelesen» pro Modul. «Gelesen» hakt alle Checklistenpunkte dieses Moduls mit ab. Ein Modul gilt als erledigt, wenn «Gelesen» gedrückt ist.
- **Rechenvorschlag (H):** Jedes Modul zählt gleich viel. Fortschritt = erledigte Module ÷ sichtbare Module. Checklistenpunkte zeigen den Teilfortschritt innerhalb eines Moduls (z. B. «2 von 4»).
- **Rückgängig machen:** «Gelesen» und Häkchen lassen sich wieder entfernen, falls Luca sich verklickt.
- **Nächster Schritt statt nur Zahl:** eine Karte «Als Nächstes: IT-Systeme einrichten». Eine Prozentzahl allein motiviert wenig, ein klarer nächster Schritt schon (H).
- **Status nicht nur über Farbe:** Häkchen-Symbol und Text («erledigt»), damit es auch bei Farbschwäche funktioniert (A11Y-03).

**⚠️ Konflikt:** Im [Product Brief](product-brief.md#out-of-scope) steht «Fortschritts-Tracking» unter **Out of Scope**. **✅ Entscheid Pia:** Der Fortschritt soll wirklich funktionieren. Zwei Wege:

| Weg | Wie | Vorteil | Nachteil |
|---|---|---|---|
| A · Nur im Browser (APP-08) | Häkchen im Browser gespeichert | schnell umsetzbar, keine Personendaten auf dem Server | auf anderem Gerät oder nach Löschen der Browserdaten weg; Sandra sieht nichts |
| B · Auf dem Server | Häkchen pro Person gespeichert (z. B. in Sanity oder einer kleinen Datenbank) | auf allen Geräten gleich, Sandra könnte den Stand sehen | mehr Aufwand, Datenschutz klären, offene Entscheidung 4 in der [Roadmap](konzept/05-roadmap-und-offene-punkte.md#offene-entscheidungen) |

Empfehlung (H): Weg A für die Demo, Weg B erst nach dem MVP.

```mermaid
flowchart LR
    A["Luca hakt Punkt ab<br/>oder klickt «Gelesen»"] --> B["Webapp speichert<br/>(Weg A: Browser)"]
    B --> C["Webapp rechnet %<br/>pro Abschnitt und gesamt"]
    C --> D["Ring oben +<br/>Häkchen in der Zeitleiste"]
```

---

## 2 · Farben und Stil: nordisch, hell, clean

**Grundidee:** Nordisches, dänisch inspiriertes Farbschema, helle Farben, schöner cleaner Stil.

**➕ Ergänzungen**
- **Viel Weissraum**, grosszügige Abstände, wenige Linien, abgerundete Ecken nur leicht (4–8 px).
- **Natürliche Töne** statt knalliger Farben. Erster Vorschlag als Startpunkt, Kontraste noch zu prüfen:

| Rolle | Farbe | Wirkung |
|---|---|---|
| Hintergrund | warmes Off-White, z. B. `#FAF8F5` | wie heller Holzboden, weicher als reines Weiss |
| Fläche (Karten) | `#FFFFFF` | Karten heben sich leicht ab |
| Text | Anthrazit, z. B. `#2B2B2B` | ruhiger als Schwarz |
| Akzent 1 | gedecktes Nordsee-Blau, z. B. `#3E5C76` | Buttons, Links |
| Akzent 2 | Salbeigrün, z. B. `#8FA98F` | Fortschritt, «erledigt» |
| Akzent 3 | Sand / helles Eichenholz, z. B. `#E8DCC8` | Hintergründe von Abschnitten |

- **Schrift:** eine klare, serifenlose Schrift (z. B. «Inter» oder «Nunito Sans», beide frei nutzbar). Titel etwas grösser und luftig.
- **Prüfpflicht:** Text mindestens 4.5 : 1 Kontrast (A11Y-03). Helle Farben sind schön, aber Salbeigrün oder Sand als Textfarbe wären zu schwach.
- **✅ Entscheid Pia:** Diese Farbrichtung gilt.
- **Dunkelmodus (offen):** Die Webapp schaltet heute automatisch auf dunkel, wenn das Gerät dunkel eingestellt ist. Für den hellen nordischen Stil wäre «immer hell» einfacher (H).

---

## 3 · Bilder und Vorbild

**Grundidee:** Vorbild IKEA-Website, ansprechende Bilder von Heimeinrichtung.

**➕ Ergänzungen**
- **Was wir vom Vorbild übernehmen:** grosse, helle Wohnbilder, klare Karten, einfache Sprache, Fokus auf Menschen in echten Räumen.
- **Wo Bilder sitzen könnten:**
  - Startseite: ein grosses Willkommensbild («Hallo Luca, willkommen bei Nordvik»)
  - Pro Kategorie ein Stimmungsbild, z. B. Küche für «Fachlich», Team am Tisch für «Mein Team»
  - Pro Modulkarte ein kleines Bild oder Symbol
- **Bilder sparsam auf dem Handy:** Auf dem Handy eher kleine Bilder, damit Luca nicht ewig scrollt und die Seite schnell lädt.
- **Alt-Texte:** Jedes Bild, das etwas aussagt, braucht eine kurze Beschreibung für Screenreader. Reine Deko-Bilder bleiben ohne.

**⚠️ Achtung:** Nordvik ist eine **fiktive** Firma. Wir dürfen uns von IKEA inspirieren lassen, aber **keine IKEA-Bilder, -Logos, -Schriften oder -Farben kopieren** (Bild- und Markenrechte, siehe Präsentation Tag 1: «Keine unklaren Bild- oder Markenrechte»).

**✅ Entscheid Pia: KI-generierte Bilder.** Regeln dazu:
- **Kennzeichnen:** kleiner Hinweis «Bild KI-generiert» in der Fusszeile oder im Alt-Text, und eine Liste aller Bilder mit Tool und Prompt in `docs/ai-disclosure.md` (Repo-Blueprint der Präsentation).
- **Keine echten Marken, Produkte oder erkennbaren Personen** im Prompt («im Stil von IKEA» weglassen).
- **Nutzungsbedingungen** des Bild-Tools prüfen, ob die Bilder im Projekt verwendet werden dürfen.
- **Ablage:** `frontend/public/images/`, Dateiname nach Inhalt (z. B. `kueche-hell.webp`), komprimiert (unter 300 KB pro Bild).
- **Gleicher Look für alle Bilder:** immer dieselbe Prompt-Vorlage verwenden.

**Prompt-Vorlage (Entwurf):**

```text
Helles, skandinavisch eingerichtetes [RAUM, z. B. Küche mit Kochinsel], natürliches Tageslicht,
helles Eichenholz, weisse Wände, Akzente in gedecktem Blau und Salbeigrün, ruhige Komposition,
viel Weissraum, Fotografie-Stil, keine Logos, keine Schrift, keine erkennbaren Marken. Querformat 3:2.
```

**Bildliste (Vorschlag):**

| Bild | Wo | Raum im Prompt |
|---|---|---|
| Willkommen | Startseite, gross | offener Wohn- und Essbereich mit Morgenlicht |
| Unternehmen | Kategorie | hell eingerichteter Ausstellungsraum eines Möbelhauses, ohne Personen |
| Fachlich | Kategorie | Küche mit Kochinsel und Badezimmer im Anschnitt |
| Mein Team | Kategorie | Holztisch mit Kaffeetassen und Planungsskizzen, Hände im Bild, keine Gesichter |
| Sicherheit | Kategorie | ruhiger Flur mit grünem Notausgangsschild |
| Organisation | Kategorie | aufgeräumter Arbeitsplatz mit Kalender |
| Entwicklung | Kategorie | Leseecke mit Sessel und Bücherregal |

---

## 4 · Lerncontent: Lesen, Videos, Gamification

**Grundidee:** Ein Mix aus Leseteilen, Videos und Gamification soll sichtbar sein.

**➕ Ergänzungen**
- **Symbol pro Inhaltsart** auf der Modulkarte, damit Luca auf einen Blick sieht, was ihn erwartet: 📖 Lesen · ▶️ Video · ✅ Checkliste · 🎯 Quiz · 👤 Kontakt
- **Dauer anzeigen:** «ca. 5 Min» pro Modul. Hilft, kurze Pausen auf der Verkaufsfläche zu nutzen (H, passt zu UX-01).
- **Gamification-Ideen, von leicht bis aufwendig:**

| Idee | Aufwand | Braucht |
|---|---|---|
| Fortschrittsring und Häkchen | klein | APP-08 |
| Abzeichen pro abgeschlossenem Abschnitt («Tag 1 geschafft 🎉») | klein | APP-08 |
| Kleines Quiz am Ende eines Moduls (3 Fragen) | mittel | neuer Blocktyp `quiz` |
| Punkte oder Rangliste im Team | gross | Speicherung auf dem Server, Datenschutz |

- **Vorschlag:** Für den Prototyp nur die ersten zwei Zeilen. Eine Rangliste vergleicht Mitarbeitende miteinander und passt schlecht zu einem freundlichen Einstieg (H).

**⚠️ Konflikt:** Heute gibt es nur 4 Blocktypen (Text, Checkliste, Link, Kontakt). Video und Quiz sind in **CMS-08** vorgesehen, aber auf **Deferred** (nach dem MVP) gesetzt.

**✅ Entscheid Pia:** Videos und Quiz sollen funktionieren. Was dafür nötig ist:

| Baustein | Video | Quiz |
|---|---|---|
| Neuer Blocktyp in Sanity | `videoBlock`: Titel, Video-Link, Dauer, Untertitel | `quizBlock`: Frage, 2–4 Antworten, richtige Antwort, Erklärung |
| Anzeige in der Webapp | eingebetteter Player mit Untertiteln (A11Y-08) | Antwort wählen, sofort Rückmeldung «richtig / leider nicht, weil …» |
| Zählt für Fortschritt? | über «Gelesen» des Moduls | Vorschlag: Quiz bestanden = Modul erledigt (H) |
| Builder-Agent | muss den Typ kennen (Skill aktualisieren) | dito, Fragen nur aus Notion-Quellen |
| Offen | Woher kommen die Videos? | Wie viele Fragen pro Modul? |

Die Ergebnisse bleiben wie die Häkchen im Browser gespeichert (Weg A). Es gibt keine Rangliste, also keinen Vergleich zwischen Personen.

---

## 5 · Weitere Ergänzungen

- **Persönliche Begrüssung mit Startdatum:** «Noch 3 Tage bis zu deinem Start» bzw. «Tag 4 von 90».
- **Ansprechpersonen mit Foto** (fiktiv): Gesichter machen den Einstieg persönlicher, z. B. Buddy und Führungskraft gross oben.
- **Knopf «Frage stellen»** gut sichtbar, aber ruhig, zum Beispiel unten rechts oder am Ende jedes Abschnitts.
- **Mobile zuerst:** Luca liest vermutlich oft auf dem Handy (UX-01). Alles muss in einer Spalte funktionieren.

## Skizze: Seite «Mein Onboarding»

```mermaid
flowchart TB
    H["Header: Nordvik · Luca · Abmelden"]
    HERO["Grosses Wohnbild<br/>«Hallo Luca, schön bist du da» · Tag 4 von 90"]
    P["Fortschritt 42 % · Als Nächstes: IT-Systeme einrichten"]
    Z["Zeitleiste: Vor dem Start ✓ · Tag 1 ✓ · Woche 1 60 % · Monat 1 · Monat 2–3"]
    K["Modulkarten mit Bild, Kategorie, Symbol (📖 ▶️ ✅ 🎯) und Dauer"]
    A["Deine Ansprechpersonen mit Foto"]
    F["Frage stellen"]
    H --> HERO --> P --> Z --> K --> A --> F
```

---

## 6 · Logo

**✅ Entscheid Pia:** Nordvik bekommt ein eigenes Logo. Erster Entwurf (H):

| Datei | Verwendung |
|---|---|
| [`design/logo/nordvik-logo.svg`](design/logo/nordvik-logo.svg) | Signet und Wortmarke, für den Header |
| [`design/logo/nordvik-signet.svg`](design/logo/nordvik-signet.svg) | nur das Zeichen, für Favicon und App-Symbol |

- **Idee:** Ein Haus mit Satteldach. Linke Wand, Diagonale und rechte Wand bilden zusammen ein **N**. Das Logo steht damit für Nordvik und für Wohnen.
- **Farben:** Haus in Nordsee-Blau `#3E5C76`, Diagonale in Salbeigrün `#8FA98F`, Wortmarke in Anthrazit `#2B2B2B`.
- **Wortmarke:** «nordvik» in Kleinbuchstaben, leicht gesperrt, ruhig und freundlich.
- **Bewusst anders als das Vorbild:** kein Blau-Gelb, keine Schrift in einer Box.
- **Umgesetzt (ENT-30):** In der Webapp eingebaut (Header, Login, Favicon, Studio), Wortmarke als Text in Nunito Sans, Regeln in [design-system.md](design/design-system.md#logo).
- **Noch zu tun (nur Druck/Präsentation):** Die Wortmarke nutzt derzeit eine Systemschrift. Für den Einsatz in der Webapp die Schrift festlegen (z. B. «Nunito Sans») und die Schrift im SVG in Pfade umwandeln, damit das Logo überall gleich aussieht.

---

## Offene Fragen an das Team

1. **Scope:** Ist das Team einverstanden, dass Fortschritt (APP-08) sowie Video und Quiz (CMS-08) in den MVP kommen? Das ist zusätzlicher Aufwand für die verbleibenden Tage.
2. **Speicherort des Fortschritts:** Reicht «nur im Browser» (Weg A), oder muss er geräteübergreifend und für Sandra sichtbar sein (Weg B)?
3. **«Gelesen» und Checklisten:** Manche Checklistenpunkte sind Aufgaben, z. B. «Badge am Empfang abholen». Soll «Gelesen» wirklich auch diese abhaken, oder nur Leseteile?
4. **Videos:** Woher kommen sie? KI-generiert, selbst gedreht oder frei lizenziert? Wo liegen sie (z. B. YouTube «nicht gelistet», Vimeo)?
5. **Quiz:** Wie viele Fragen pro Modul? Muss Luca alle richtig haben, damit das Modul als erledigt gilt?
6. **Dunkelmodus:** Immer hell, oder soll es weiterhin einen dunklen Modus geben?
7. **Logo:** Passt der Entwurf, oder sollen wir Varianten zeigen?
