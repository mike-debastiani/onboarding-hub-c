# Website-Architektur

> Stand: 11.12.2026 · Zweck: Hier steht, wo im Prototyp welches Kapitel liegt und wie die Seiten aufgebaut sind. Was es auf `main` schon gibt, ist mit ✅ markiert, Vorschläge mit ➕.

## 1 · Sitemap

Die Webapp hat für die neue Person nur drei Seiten. Alle Kapitel liegen auf der Seite «Mein Onboarding». Die Führungskraft arbeitet im eingebetteten Sanity Studio. Die KI (Onboarding-Agent) und die Wissensbasis (Notion) liegen ausserhalb der Webapp.

```mermaid
flowchart TB
    L(["Luca · neue Person"])
    S(["Sandra · Führungskraft"])

    subgraph Webapp["Next.js-Webapp"]
        direction TB
        SI["✅ Login<br/>/sign-in"]
        HO["✅ Meine Onboardings<br/>/"]
        subgraph OB["✅ Mein Onboarding · /onboardings/[slug]"]
            direction TB
            K["✅ Kopf: Titel, Start, Ansprechperson"]
            NEU["➕ Heute dran · Ansprechpersonen · Frage stellen"]
            Z["✅ Zeitpunkt-Menü: Vor dem Start · Tag 1 · Woche 1 · Monat 1 · Monat 2–3"]
            MK["✅ Modulkarten mit Blöcken<br/>➕ Kategorie-Label (PR #10)"]
            K --> NEU --> Z --> MK
        end
        ST["✅ Sanity Studio<br/>/studio"]
    end

    subgraph Studio["Seitenleiste im Studio"]
        direction TB
        ST1["Onboardings"]
        ST2["Rollen · Personen"]
        ST3["Modul- und Blockvorlagen"]
    end

    OA["Onboarding-Agent<br/>in Claude"]
    KB[("Notion-Wissensbasis<br/>nur lesen")]

    L --> SI --> HO --> OB
    S --> ST --> Studio
    Studio -- «Prüfen und freigeben» --> OB
    NEU -- «Frage stellen» --> OA
    OA --> KB
```

**Technische Seiten** (für Nutzer:innen nicht sichtbar):

| Route | Zweck |
|---|---|
| `/api/revalidate` | Webhook von Sanity: Nach einem Publish wird die Seite neu geladen |
| `/setup-status` | Prüft lokal und auf Previews, ob die Umgebung richtig eingerichtet ist |
| `error.tsx`, `not-found.tsx` | Fehlerseite und 404, zum Beispiel für ein fremdes oder unbekanntes Onboarding |

## 2 · Aufbau der Seiten (Wireframe)

Die Webapp hat bewusst kein grosses Menü. Auf jeder Seite gibt es den Header. Auf der Onboarding-Seite dient die Zeitpunkt-Leiste als eigentliches Menü.

### Seite 1: Meine Onboardings (`/`)

```mermaid
flowchart TB
    subgraph P1["/ · Meine Onboardings"]
        direction TB
        H1["✅ Header: Nordvik Onboarding · Name · Abmelden"]
        G1["✅ «Hallo Luca»"]
        T1["➕ Karte «Heute dran: Tag 1» · 5 Module, weiter zum Onboarding"]
        O1["✅ Karte pro Onboarding: Titel, Kurzbeschreibung, Start, Anzahl Module"]
        H1 --> G1 --> T1 --> O1
    end
```

### Seite 2: Mein Onboarding (`/onboardings/[slug]`)

```mermaid
flowchart TB
    subgraph P2["/onboardings/[slug] · Mein Onboarding"]
        direction TB
        H2["✅ Header: Nordvik Onboarding · Name · Abmelden"]
        B2["✅ Zurück zu «Meine Onboardings»"]
        K2["✅ Titel, Kurzbeschreibung, Startdatum"]
        A2["✅ Box «Deine Ansprechperson»"]
        Z2["✅ Menü Zeitpunkt (Anker)<br/>Vor dem Start · Tag 1 · Woche 1 · Monat 1 · Monat 2–3"]
        F2["➕ Filter Kategorie<br/>Alle · Unternehmen · Fachlich · Mein Team · Sicherheit · Organisation · Entwicklung"]
        subgraph S2["✅ Abschnitt pro Zeitpunkt, z. B. «Tag 1»"]
            direction TB
            M2["Modulkarte<br/>➕ Kategorie-Label · ✅ Titel · ✅ Ziel"]
            BL["✅ Blöcke: Text · Checkliste · Link · Kontakt"]
            M2 --> BL
        end
        AP["➕ Bereich «Deine Ansprechpersonen»<br/>Sandra · Marco · Buddy · IT · HR · Lieferung & Montage"]
        FR["➕ «Frage stellen» → Onboarding-Agent in Claude"]
        H2 --> B2 --> K2 --> A2 --> Z2 --> F2 --> S2 --> AP --> FR
    end
```

**Menüs und Navigation:**

| Element | Status | Funktion |
|---|---|---|
| Header | ✅ | «Nordvik Onboarding» führt zur Startseite, rechts stehen Name und «Abmelden». Eine Navigationsleiste braucht es nicht, weil die Person nur ihre eigenen Onboardings sieht. |
| Zeitpunkt-Menü | ✅ | Chips springen per Anker zum Abschnitt (`#vor-start`, `#tag-1`, `#woche-1`, `#monat-1`, `#monat-2-3`). Module ohne Zeitpunkt stehen unter «Weitere Module». |
| Kategorie-Label | ➕ PR #10 | Zeigt die Kategorie über dem Modultitel (CMS-09, ENT-24). |
| Kategorie-Filter | ➕ | Blendet nur Module einer Kategorie ein. So findet man ein Kapitel auch nach Thema. |
| «Heute dran» | ➕ | Zeigt den aktuellen Abschnitt anhand des Startdatums. |
| Ansprechpersonen | ➕ | Sammelt alle Kontakte aus den Kontaktblöcken an einem Ort. |
| «Frage stellen» | ➕ | Link zum Onboarding-Agenten in Claude. Es gibt keinen Chat in der Webapp, weil die KI in Claude läuft. |
| Mobile | ✅ | Gleicher Aufbau in einer Spalte. Bei den Chip-Leisten ➕ seitliches Scrollen statt Umbruch. |

## 3 · Wo liegt welches Kapitel?

Alle Kapitel aus [Onboarding-Inhalte Nordvik](../research/08-onboarding-inhalte-nordvik.md) liegen auf `/onboardings/[slug]`. Diese Datei liegt im Branch `docs/research` (PR #8). Der Zeitpunkt bestimmt den Abschnitt und damit den Anker. Die Kategorie steht als Label auf der Modulkarte.

| Abschnitt (Anker) | Kategorie | Modul | Für wen |
|---|---|---|---|
| Vor dem Start (`#vor-start`) | Mein Team | Standort Zürich-Nord | Haus Zürich-Nord |
| Tag 1 (`#tag-1`) | Fachlich | Aufgaben & Verantwortung | Rolle Küche & Bad |
| | Fachlich | IT-Systeme | Alle |
| | Mein Team | Direktes Team (mit Buddy) | Person |
| | Sicherheit | Notfall und Evakuation | Alle |
| | Organisation | Zeiterfassung | Alle |
| Woche 1 (`#woche-1`) | Unternehmen | Geschichte | Alle |
| | Unternehmen | Werte und Kultur | Alle |
| | Unternehmen | So funktioniert ein Nordvik-Haus | Alle |
| | Fachlich | Verkauf – Planung Küche | Rolle Küche & Bad |
| | Fachlich | KI-Planungsassistent | Rolle Küche & Bad |
| | Fachlich | Kasse und Rückgabe | Alle im Verkauf |
| | Fachlich | Verkauf – Markthalle | Rolle Markthalle |
| | Sicherheit | Safety & Security | Alle |
| | Sicherheit | Verhaltenskodex | Alle |
| | Sicherheit | KI-Richtlinie und Datenschutz | Alle |
| | Organisation | Absenzen und Ferienplanung | Alle |
| | Organisation | Sonstige Reglemente | Alle |
| | Entwicklung | Check-in-Gespräche | Person |
| Monat 1 (`#monat-1`) | Unternehmen | Ziele | Alle |
| | Fachlich | Verkaufstrainings | Rolle Küche & Bad |
| | Sicherheit | Brandschutz und Erste Hilfe | je nach Verantwortung |
| | Organisation | Mitarbeiterrabatt | Alle |
| | Entwicklung | Weiterbildung | Alle |
| Monat 2–3 (`#monat-2-3`) | – | noch keine Module | – |

Luca sieht 22 der 24 Module: nicht «Verkauf – Markthalle» (andere Rolle) und «Brandschutz und Erste Hilfe» nur, wenn er dafür eingeteilt ist. Die Sichtbarkeit steuert das Feld «Für wen» (`audience`, siehe [Datenmodell](04-datenmodell-und-zugriff.md)).

## Aussehen

Farben, Schrift und Bausteine der gewählten Variante 2 stehen in [docs/design](../design/README.md).

## Offene Punkte

- Die ➕-Elemente sind Vorschläge (H). Sie werden erst umgesetzt, wenn das Team sie als Requirement in `docs/requirements.csv` aufnimmt.
- Im Abschnitt «Monat 2–3» fehlen noch Inhalte.
- Der Link für «Frage stellen» hängt davon ab, wie der Onboarding-Agent in Claude geteilt wird (Projekt pro Rolle).
