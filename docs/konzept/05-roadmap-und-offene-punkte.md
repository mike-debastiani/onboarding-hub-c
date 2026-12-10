# Roadmap und offene Entscheidungen

## Phasen

```mermaid
flowchart LR
    P1["Phase 1<br/>Sanity-Schema<br/>& Studio"] --> P2["Phase 2<br/>Frontend<br/>Liste & Detail"]
    P2 --> P3["Phase 3<br/>Login &<br/>Sichtbarkeit"]
    P3 --> P4["Phase 4<br/>Agent Harness<br/>+ Sanity MCP"]
    P4 --> P5["Phase 5<br/>Notion als<br/>Wissensquelle"]
    P5 --> P6["Phase 6<br/>Onboarding-Agent<br/>für Mitarbeitende"]
```

| Phase | Ergebnis | Fertig, wenn |
|---|---|---|
| 1 | Schema und Studio unter `/studio` | Ein Onboarding lässt sich von Hand anlegen und publizieren |
| 2 | Seiten «Meine Onboardings» und Detail | Publiziertes Onboarding erscheint nach Webhook ohne Redeploy |
| 3 | Login, Personen- und Rollenzuordnung | Zwei Testpersonen sehen unterschiedliche Onboardings |
| 4 | `CLAUDE.md`, Skills, Sanity MCP | Agent erstellt per Chat einen gültigen Draft |
| 5 | Notion MCP, Quellenpflicht | Draft enthält belegte Quellen aus Notion |
| 6 | Mitarbeitenden-Harness mit Rollenkontext und Notion MCP (nur lesen) | Agent beantwortet eine Rollenfrage mit Link zur Notion-Quelle |

## MVP-Schnitt (4 Tage)

Abgeleitet aus dem [Product Brief](../product-brief.md#5-scope-für-vier-tage), Muss-Funktionen M1 bis M4:

- 1 Rolle (Verkaufsberater:in Küche & Bad bei Nordvik), 1 Beispiel-Onboarding, 4 Blocktypen (text, checklist, link, contact)
- 2 Testpersonen mit unterschiedlicher Sichtbarkeit (Fallback: Rollenwechsel per Auswahl statt echtem Login)
- Builder-Agent erstellt einen Draft live im Chat (Demo-Moment)
- Mitarbeitenden-Agent in einfacher Form: ein Rollen-Prompt und Lesezugriff auf die Demo-Wissensbasis
- Demo-Wissensbasis in Notion mit rund 10 fiktiven Nordvik-Seiten
- **Nicht im MVP:** Fortschritt speichern, Quiz, Kompetenz-Check, Team-Übersicht, Workshop-Empfehlungen, SSO und HR-Anbindung, Mehrsprachigkeit, Vektor-Sync

Die Phasen 1 bis 6 oben passen in den Tagesplan des Product Briefs: Tag 1 = Phase 1, Tag 2 = Phase 2, Tag 3 = Phasen 3 bis 5, Tag 4 = Phase 6 und Durchstich.

## Offene Entscheidungen

| # | Frage | Optionen | Empfehlung |
|---|---|---|---|
| 1 | Auth-Provider | Clerk · Auth.js (Magic Link) · Supabase Auth | Clerk: schnellste Next.js-Integration, Gratis-Tier, kein eigener Mail-Versand |
| 2 | Wo liegen die Agent Harnesses? | Ordner `agents/` im Repo · eigenes Repo | Im Repo, damit Schema und Agent-Regeln zusammen versioniert sind |
| 3 | Studio-Hosting | eingebettet unter `/studio` · Sanity-Hosting | Eingebettet |
| 4 | Fortschritt speichern | gar nicht · Sanity · Supabase | Erst nach MVP entscheiden |
| 5 | Wo läuft der Onboarding-Agent? | Claude-Projekt in der Claude-App · Claude Code | Claude-Projekt: kein Terminal nötig, niedrigere Hürde für neue Personen |
| 6 | Haben neue Personen einen Claude-Zugang? | Team-Plan · eigener Account · nur in der Demo | Für das Bootcamp klären |
| 7 | Notion-Struktur | ein Teamspace · Datenbank mit Tags | Eine Datenbank «Onboarding-Wissen» mit Tags pro Rolle |

## Risiken

| Risiko | Gegenmassnahme |
|---|---|
| Agent erfindet Firmenwissen | Quellenpflicht, Review vor Publish |
| Schema und Agent-Regeln laufen auseinander | Skill liest Schema live über Sanity MCP |
| Falsche Sichtbarkeit | Privates Dataset, Filter in der Query, Tests mit Testpersonen |
| MCP-Logins pro Person | Setup-Anleitung analog [team-setup.md](../team-setup.md) |
| Scope wächst | MVP-Schnitt oben gilt bis zur ersten Demo |
