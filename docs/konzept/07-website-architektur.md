# Website-Architektur

> Stand: 11.12.2026 · Zweck: Hier steht, wo im Prototyp welches Kapitel liegt und wie die Seiten aufgebaut sind. Was es auf `main` gibt, ist mit ✅ markiert, Vorschläge mit ➕.

## 1 · Sitemap

Seit PR #16 (CMS-09, APP-09 bis APP-13) hat die Webapp für die neue Person sechs Seiten, alle nur nach Login. Die Sichtbarkeit filtert die GROQ-Query serverseitig (ENT-20), ein fremdes Onboarding gibt HTTP 404 (ENT-24). Die Führungskraft arbeitet im eingebetteten Sanity Studio. Die KI (Onboarding-Agent) und die Wissensbasis (Notion) liegen ausserhalb der Webapp. Gestaltung: [design-system.md](../design/design-system.md) (ENT-27).

```mermaid
flowchart TB
    L(["Luca · neue Person"])
    S(["Sandra · Führungskraft"])

    subgraph Webapp["Next.js-Webapp · alles nach Login"]
        direction TB
        SI["✅ Login<br/>/sign-in"]
        HO["✅ Übersicht (Dashboard)<br/>/"]
        OL["✅ Meine Onboardings<br/>/onboardings"]
        OB["✅ Mein Onboarding<br/>/onboardings/[slug]"]
        TE["✅ Ansprechpersonen<br/>/team"]
        RE["✅ Ressourcen<br/>/ressourcen"]
        PR["✅ Profil und Daten<br/>/profil"]
        ST["✅ Sanity Studio<br/>/studio"]
    end

    CL[("Clerk<br/>Login, Fortschritt (IDs)")]
    OA["Onboarding-Agent<br/>in Claude"]
    KB[("Notion-Wissensbasis<br/>nur lesen")]

    L --> SI --> HO
    HO --> OL --> OB
    HO --> TE
    HO --> RE
    HO --> PR
    OB -- «abhaken» --> CL
    S --> ST -- «Publish» --> OB
    OB -- Quellen --> KB
    OA --> KB
```

**Technische Seiten** (für Nutzer:innen nicht sichtbar):

| Route | Zweck |
|---|---|
| `/api/revalidate` | Webhook von Sanity: Nach einem Publish wird die Seite neu geladen |
| `/setup-status` | Prüft lokal und auf Previews, ob die Umgebung richtig eingerichtet ist |
| `/nicht-gefunden` | Ziel des Proxy-Rewrites mit HTTP 404 (ENT-24) |
| `error.tsx`, `not-found.tsx` | Fehler und 404; Ladezustand als Suspense-Fallback `LoadingPage` (UX-04) |
| Server Action `setItemDone` | Speichert abgehakte Einheiten in Clerk (ENT-26), kein eigener Endpunkt |

## 2 · Aufbau der Seiten

Auf jeder Seite gibt es den Header mit Hauptnavigation (Übersicht, Onboardings, Ansprechpersonen, Ressourcen, Profil), Name und «Abmelden». Auf dem Handy liegt die Navigation in einem Menü. Ein Skip-Link «Zum Inhalt» führt an der Navigation vorbei.

### Übersicht (`/`, APP-09)

```mermaid
flowchart TB
    subgraph P1["/ · Übersicht"]
        direction TB
        H1["Hero: «Hallo Luca», Tag n des Onboardings, Weitermachen"]
        R1["Gesamtfortschritt (Ring) und nächster Meilenstein"]
        K1["Kennzahlen: erledigt · Onboardings · diese Woche · offen"]
        N1["Deine nächsten Schritte (max. 3)"]
        W1["Diese Woche: Termine, Tasks, Meilensteine, Überfälliges"]
        F1["Dein Fortschritt: Karte pro Onboarding mit «x von y»"]
        A1["Für dich da: bis 4 Ansprechpersonen"]
        L1["Nützliche Links"]
        H1 --> R1 --> K1 --> N1 --> W1 --> F1 --> A1 --> L1
    end
```

### Mein Onboarding (`/onboardings/[slug]`)

```mermaid
flowchart TB
    subgraph P2["/onboardings/[slug] · Mein Onboarding"]
        direction TB
        K2["Titel, Kurzbeschreibung, Start, heute Tag n"]
        A2["Fortschritt und Ansprechperson"]
        Z2["Zeitabschnitt-Leiste (sticky)<br/>Vor dem Start · Tag 1 · Woche 1 · Monat 1 · Monat 2–3 · Quellen"]
        subgraph S2["Abschnitt pro Zeitpunkt mit «x von y»"]
            direction TB
            M2["Modul: Titel, Ziel, Fortschritt"]
            BL["Blöcke: Text · Checkliste · Link · Kontakt · Video · Tool · Quiz · Task · Meilenstein · Termin · FAQ · Zitat · Ressourcen"]
            M2 --> BL
        end
        Q2["Quellen mit Link in die Wissensbasis (APP-06)"]
        K2 --> A2 --> Z2 --> S2 --> Q2
    end
```

**Menüs und Navigation:**

| Element | Status | Funktion |
|---|---|---|
| Hauptnavigation | ✅ | Fünf Einträge, aktive Seite mit `aria-current`. Mobil als Menü, schliesst bei Seitenwechsel und mit Escape. |
| Zeitabschnitt-Leiste | ✅ | Springt per Anker zum Abschnitt (`#vor-start`, `#tag-1`, `#woche-1`, `#monat-1`, `#monat-2-3`, `#quellen`), seitlich scrollbar. Module ohne Zeitpunkt stehen unter «Weitere Module». |
| Modul-Anker | ✅ | `#modul-<key>`, Ziel der «nächsten Schritte» im Dashboard. |
| Abhaken | ✅ | Echte Checkboxen für Checklisten, «Als erledigt markieren» für Task und Meilenstein, Quiz zählt beim Bestehen (APP-13). |
| Kategorie-Label und -Filter | ➕ | Vorschlag aus dem geschlossenen PR #10, nicht umgesetzt. Braucht eine neue Requirement-ID. |
| «Frage stellen» | ➕ | Link zum Onboarding-Agenten in Claude (APP-07). Es gibt keinen Chat in der Webapp, weil die KI in Claude läuft. |

## 3 · Wo liegt welches Kapitel?

Alle Kapitel aus [Onboarding-Inhalte Nordvik](../research/08-onboarding-inhalte-nordvik.md) liegen auf `/onboardings/[slug]`. Der Zeitpunkt bestimmt den Abschnitt und damit den Anker. Die Kategorie ist ein Vorschlag (➕) und steht noch nicht im Schema.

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

## Offene Punkte

- Die ➕-Elemente sind Vorschläge (H).
- Die Beispiel-Onboardings aus PR #16 decken einen Teil dieser Kapitel ab (siehe [04](04-datenmodell-und-zugriff.md#testdaten)), die 24 Module aus Research 08 sind noch nicht alle in Sanity. Sie werden erst umgesetzt, wenn das Team sie als Requirement in `docs/requirements.csv` aufnimmt.
- Im Abschnitt «Monat 2–3» fehlen noch Inhalte.
- Der Link für «Frage stellen» hängt davon ab, wie der Onboarding-Agent in Claude geteilt wird (Projekt pro Rolle).
