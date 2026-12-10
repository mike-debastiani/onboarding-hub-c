# Datenmodell und Zugriffsrechte

## Sanity-Schema (Entwurf)

```mermaid
erDiagram
    ONBOARDING ||--|{ MODULE : enthaelt
    MODULE ||--|{ BLOCK : enthaelt
    ONBOARDING }o--o{ ROLE : "sichtbar fuer"
    ONBOARDING }o--o{ PERSON : "sichtbar fuer"
    ONBOARDING }o--o| PERSON : "Ansprechperson"
    PERSON }o--|| ROLE : hat
    ONBOARDING ||--o{ SOURCE : "basiert auf"

    ONBOARDING {
        string title
        slug slug
        text summary
        string audience "all | roles | persons"
        date startDate
        string status "aktiv | archiviert"
    }
    MODULE {
        string title
        string timing "Tag 1, Woche 1, Monat 1"
        text goal
    }
    BLOCK {
        string type "text, checklist, video, link, toolIntro, quiz, task, contact"
        object content
    }
    ROLE {
        string name
        text description
    }
    PERSON {
        string name
        string email "Login-Zuordnung"
    }
    SOURCE {
        string title
        url url "Notion-Seite"
    }
```

Module und Blöcke sind im MVP **eingebettete Arrays** im Onboarding-Dokument, keine eigenen Dokumente. Das hält Abfragen und Agent-Schreibvorgänge einfach.

### Blocktypen (MVP fett)

| Typ | Inhalt |
|---|---|
| **text** | Portable Text, Überschrift |
| **checklist** | Liste von Aufgaben |
| **link** | Titel, URL, Beschreibung |
| **contact** | Referenz auf Person, Grund («Fragen zum Planungsassistenten») |
| toolIntro | Tool-Name, Zweck, Zugang beantragen, erste Schritte |
| video | URL, Dauer |
| quiz | Fragen mit Antworten |
| task | «Dein erster Task» mit Ziel und Abgabe |

## Sichtbarkeit

| `audience` | Wer sieht es |
|---|---|
| `all` | alle eingeloggten Personen |
| `roles` | Personen mit einer der referenzierten Rollen |
| `persons` | nur die referenzierten Personen |

GROQ-Filter, immer serverseitig mit Werten aus der Session:

```groq
*[_type == "onboarding" && status == "aktiv" && (
  audience == "all" ||
  (audience == "roles"   && $roleId   in roles[]._ref) ||
  (audience == "persons" && $personId in persons[]._ref)
)]
```

## Sicherheitsregeln

1. **Dataset ist privat.** Ohne Token gibt Sanity nichts heraus. Bei einem öffentlichen Dataset wären auch eingeschränkte Onboardings per API abrufbar.
2. **Der Read-Token lebt nur auf dem Server** (Server Components, Route Handler). Nie `NEXT_PUBLIC_`.
3. **Filtern in der Query, nicht im UI.** Auch die Detailseite prüft die Berechtigung erneut, damit niemand per URL fremde Onboardings öffnet.
4. **Der Agent schreibt nur Drafts.** Publizieren ist eine menschliche Entscheidung.
5. **Notion: nur ein freigegebener Bereich** wird mit dem MCP verbunden.
6. **Onboarding-Agent nur lesend:** Die neue Person verbindet den Notion MCP mit Leserechten auf den freigegebenen Bereich. Was sie sieht, steuern die Notion-Berechtigungen. Ein Hinweis im Prompt allein schützt nicht.
7. **Demo-Daten:** Im Bootcamp keine echten Firmeninhalte verwenden.

## Umgebungsvariablen (Vercel)

| Variable | Zweck | Öffentlich? |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Projekt-ID | ja (unkritisch) |
| `NEXT_PUBLIC_SANITY_DATASET` | Dataset-Name | ja (unkritisch) |
| `SANITY_API_READ_TOKEN` | Lesen im privaten Dataset | **nein** |
| `SANITY_REVALIDATE_SECRET` | Webhook-Prüfung | **nein** |
| Auth-Variablen | je nach Provider | **nein** |
