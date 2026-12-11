# Datenmodell und Zugriffsrechte

## Sanity-Schema (umgesetzt, CMS-01)

Das Schema liegt versioniert unter `studio/schemaTypes/` und ist in Sanity deployt (`npm run schema:deploy`). Typen für die Webapp erzeugt `npm run typegen` nach `frontend/src/sanity/types.ts`.

```mermaid
erDiagram
    ONBOARDING ||--|{ MODULE : enthaelt
    MODULE ||--|{ BLOCK : enthaelt
    ONBOARDING }o--o{ ROLE : "sichtbar fuer"
    ONBOARDING }o--o{ PERSON : "sichtbar fuer"
    ONBOARDING }o--o| PERSON : "Ansprechperson"
    PERSON }o--|| ROLE : hat
    ONBOARDING ||--o{ SOURCE : "basiert auf"
    MODULE }o--o| MODULE_TEMPLATE : "kopiert aus"
    BLOCK }o--o| BLOCK_TEMPLATE : "kopiert aus"
    MODULE_TEMPLATE }o--o{ ROLE : "passend fuer"

    ONBOARDING {
        string title "Pflicht"
        slug slug "Pflicht"
        text summary
        date startDate
        reference contactPerson "person"
        array modules "mind. 1"
        string audience "all | roles | persons, Pflicht"
        array roles "Pflicht bei audience=roles"
        array persons "Pflicht bei audience=persons"
        array sources
        string status "aktiv | archiviert, Pflicht"
    }
    MODULE {
        string title "Pflicht"
        string timing "vor-start | tag-1 | woche-1 | monat-1 | monat-2-3"
        string category "unternehmen | fachlich | team | sicherheit | organisation | entwicklung, Pflicht"
        text goal
        array blocks "mind. 1"
        reference basedOn "moduleTemplate, nur lesen"
        boolean adapted
    }
    BLOCK {
        string _type "textBlock | checklistBlock | linkBlock | contactBlock"
        reference basedOn "blockTemplate, nur lesen"
        boolean adapted
    }
    ROLE {
        string name "Pflicht"
        text description
    }
    PERSON {
        string name "Pflicht"
        string email "Pflicht, eindeutig, Login-Zuordnung"
        reference role "Pflicht"
    }
    SOURCE {
        string title "Pflicht"
        url url "Notion-Seite, https"
    }
    MODULE_TEMPLATE {
        string title
        text description "interne Notiz"
        array roles
    }
    BLOCK_TEMPLATE {
        string title
        text description
        array block "genau 1 Block"
    }
```

Module, Blöcke und Quellen sind im MVP **eingebettete Arrays** im Onboarding-Dokument, keine eigenen Dokumente. Das hält Abfragen und Agent-Schreibvorgänge einfach.

**Abweichungen vom Entwurf**

| Entwurf | Umsetzung | Grund |
|---|---|---|
| Blocktypen `text`, `checklist`, `link`, `contact` | `textBlock`, `checklistBlock`, `linkBlock`, `contactBlock` | `text` ist in Sanity ein reservierter Grundtyp |
| `timing` als freier Text | feste Werte `vor-start`, `tag-1`, `woche-1`, `monat-1`, `monat-2-3` | Webapp kann sortieren, Agent kann keine eigenen Werte erfinden |
| Person ohne Rollenpflicht | `person.role` ist Pflicht | Sichtbarkeit `audience=roles` braucht die Rolle |
| keine Vorlagen | Dokumenttypen `moduleTemplate` und `blockTemplate` | Vordefinierte Module und Blöcke, Grundlage für BLD-08 |
| keine Kategorie | `category` mit 6 festen Werten an Modul und Modulvorlage | Agent erkennt fehlende Themen, Webapp zeigt das Thema (CMS-09, ENT-24) |

### Vorlagen (Datenmodell für BLD-08)

Vorlagen werden ins Onboarding **kopiert, nicht referenziert**. Im Studio geht das über den Button «Modul aus Vorlage einfügen» bzw. «Block aus Vorlage einfügen», der Builder-Agent kopiert per Sanity MCP.

- Die Kopie hält ihre Herkunft in `basedOn` fest (Referenz auf die Vorlage, im Studio nur lesbar).
- `adapted` markiert, dass die Kopie für die Person angepasst wurde.
- Die Vorlage selbst bleibt unverändert. Eine spätere Änderung an der Vorlage wirkt nur auf neue Onboardings.
- Nur publizierte Vorlagen stehen zur Auswahl.

(H) Kopieren statt Referenzieren passt besser zu Sandras Arbeitsweise, weil jedes Onboarding auf die Person zugeschnitten wird. Prüfen im ersten Test mit dem Builder-Agenten.

### Blocktypen (MVP fett)

| Typ | Schema-Name | Inhalt |
|---|---|---|
| **text** | `textBlock` | Überschrift, Portable Text (Normal, Zwischentitel, Listen) |
| **checklist** | `checklistBlock` | Titel, Liste von Aufgaben (mind. 1) |
| **link** | `linkBlock` | Titel, URL (http/https), Beschreibung |
| **contact** | `contactBlock` | Referenz auf Person, Grund («Fragen zum Planungsassistenten») |
| toolIntro | – | Tool-Name, Zweck, Zugang beantragen, erste Schritte |
| video | – | URL, Dauer |
| quiz | – | Fragen mit Antworten |
| task | – | «Dein erster Task» mit Ziel und Abgabe |

### Testdaten

Testmatrix SEC-02 (Stand 11.12.2026, per MCP als Draft angelegt, Publizieren durch einen Menschen):

| Person | Rolle | sieht |
|---|---|---|
| Luca Meier | Verkaufsberater:in Küche & Bad | «Onboarding Verkaufsberater:in Küche & Bad», «Willkommen bei Nordvik» |
| Lea Brunner (neu) | Verkaufsberater:in Wohnen | «Onboarding Verkaufsberater:in Wohnen», «Willkommen bei Nordvik» |
| Nadia Frei | IT-Support | «Willkommen bei Nordvik» |

`audience=persons` ist noch ohne Testfall, weil ein Draft nur publizierte Personen referenzieren kann. Nach dem Publish von Lea Brunner nachholen.

`studio/seed/nordvik.ndjson` enthält fiktive Rollen, Personen (`@nordvik.example.com`), Modul- und Blockvorlagen. Import mit `npm run seed:import` (legt nur fehlende Dokumente an), erzeugt durch `studio/seed/build-seed.py`.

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
| `SANITY_REVALIDATE_SECRET` | Signaturprüfung des Webhooks, identisch im Sanity-Webhook | **nein** |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk im Browser (ENT-18) | ja (unkritisch) |
| `CLERK_SECRET_KEY` | Session-Prüfung auf dem Server | **nein** |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | `/sign-in` | ja |

Die Werte stehen lokal in `frontend/.env.local` (Vorlage `frontend/.env.example`) und in Vercel für Production und Preview, Token und Secret als «Sensitive». Für das eigenständige Studio und die Sanity-CLI gibt es `studio/.env` mit `SANITY_STUDIO_PROJECT_ID` und `SANITY_STUDIO_DATASET` (nicht geheim).

## Umsetzung von Zugriff und Aktualisierung

| Thema | Umsetzung |
|---|---|
| Dataset | `production`, privat. Abfrage ohne Token liefert keine Dokumente (E, geprüft 10.12.2026) |
| CORS | nur `http://localhost:3000` und `https://onboarding-hub-c.vercel.app`, je mit Credentials. Keine Wildcard für Previews, weil ein Muster wie `onboarding-hub-c-*.vercel.app` auch fremde Vercel-Projekte treffen könnte |
| Lesen | `frontend/src/sanity/lib/server-client.ts` mit `server-only`, Perspektive `published`, ohne CDN |
| Cache | `'use cache'` mit `cacheTag("onboarding")`, Fallback `cacheLife("hours")` |
| Webhook | `POST /api/revalidate`: Rate-Limit 10/min (429), Signaturprüfung mit `parseBody` (401), dann `revalidateTag("onboarding", { expire: 0 })`. Filter im Sanity-Webhook: `_type in ["onboarding", "role", "person"]`, Projection `{_type}`, ohne Drafts |
| Login | Clerk, `src/proxy.ts` leitet ohne Session auf `/sign-in` ([ENT-18](06-entscheidungen.md#ent-18--auth-provider-clerk)) |
| Zuordnung | verifizierte Haupt-E-Mail → `person.email` in `src/lib/auth/viewer.ts`, unbekannt → Hinweis ohne Inhalte (ENT-19) |
| Sichtbarkeit | Filter oben in `VISIBLE_ONBOARDINGS_QUERY` und `VISIBLE_ONBOARDING_BY_SLUG_QUERY`, Detail fremd → 404 (ENT-20) |
| Cache pro Person | `'use cache'` mit Person-ID und Rollen-ID im Schlüssel, nicht exportiert, Tag `onboarding` |
| Grenze | Das Rate-Limit zählt im Speicher pro Server-Instanz, nicht global |
