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

| Phase | Ergebnis | Fertig, wenn | Stand 11.12.2026 |
|---|---|---|---|
| 1 | Schema und Studio unter `/studio` | Ein Onboarding lässt sich von Hand anlegen und publizieren | ✅ umgesetzt (PR #3), CMS-02 noch In Review |
| 2 | Seiten «Meine Onboardings» und Detail | Publiziertes Onboarding erscheint nach Webhook ohne Redeploy | ✅ umgesetzt (PR #6, #9), Publish in Production nach rund 2 s sichtbar (E, CMS-05) |
| 3 | Login, Personen- und Rollenzuordnung | Zwei Testpersonen sehen unterschiedliche Onboardings | ✅ umgesetzt (ENT-18 bis ENT-20, ENT-23, ENT-24), in Production mit Luca und Lea belegt (E, 11.12.2026) |
| 4 | `CLAUDE.md`, Skills, Sanity MCP | Agent erstellt per Chat einen gültigen Draft | Sanity MCP eingerichtet ([ENT-14](06-entscheidungen.md#ent-14--sanity-mcp-projektweit-in-mcpjson)), Harness offen |
| 5 | Notion MCP, Quellenpflicht | Draft enthält belegte Quellen aus Notion | offen |
| 6 | Mitarbeitenden-Harness mit Rollenkontext und Notion MCP (nur lesen) | Agent beantwortet eine Rollenfrage mit Link zur Notion-Quelle | offen, blockiert durch Entscheidungen 5 und 6 |

## MVP-Schnitt (4 Tage)

Abgeleitet aus dem [Product Brief](../product-brief.md#5-scope-für-vier-tage), Muss-Funktionen M1 bis M4:

- 1 Rolle (Verkaufsberater:in Küche & Bad bei Nordvik), 1 Beispiel-Onboarding, 4 Blocktypen (text, checklist, link, contact)
- 2 Testpersonen mit unterschiedlicher Sichtbarkeit (echter Login mit Clerk, der Fallback Rollenwechsel wird nicht gebraucht)
- Builder-Agent erstellt einen Draft live im Chat (Demo-Moment)
- Mitarbeitenden-Agent in einfacher Form: ein Rollen-Prompt und Lesezugriff auf die Demo-Wissensbasis
- Demo-Wissensbasis in Notion: erste Version mit 60 fiktiven Wissensartikeln, 20 Ansprechpersonen, 8 Standorten und 11 Trainings ([knowledge-base.md](../knowledge-base.md))
- **Nicht im MVP:** Kompetenz-Check, Team-Übersicht für Führungskräfte, Workshop-Empfehlungen, SSO und HR-Anbindung, Mehrsprachigkeit, Vektor-Sync
- **Nach MVP umgesetzt (11.12.2026):** Fortschritt speichern (ENT-26), Quiz und weitere Blocktypen (ENT-25), Dashboard, Ansprechpersonen, Ressourcen, Profil (APP-09 bis APP-13)

Die Phasen 1 bis 6 oben passen in den Tagesplan des Product Briefs: Tag 1 = Phase 1, Tag 2 = Phase 2, Tag 3 = Phasen 3 bis 5, Tag 4 = Phase 6 und Durchstich.

## Offene Entscheidungen

Getroffene Entscheidungen mit Begründung stehen im [Entscheidungslog](06-entscheidungen.md).

| # | Frage | Optionen | Empfehlung |
|---|---|---|---|
| 1 | ~~Auth-Provider~~ | Clerk · Auth.js (Magic Link) · Supabase Auth | **Entschieden:** Clerk mit E-Mail und Passwort, siehe [ENT-18](06-entscheidungen.md#ent-18--auth-provider-clerk) |
| 2 | Wo liegen die Agent Harnesses? | Ordner `agents/` im Repo · eigenes Repo | Im Repo, damit Schema und Agent-Regeln zusammen versioniert sind |
| 3 | ~~Studio-Hosting~~ | eingebettet unter `/studio` · Sanity-Hosting | **Entschieden:** eingebettet, siehe [ENT-02](06-entscheidungen.md#ent-02--studio-eingebettet-unter-studio) |
| 4 | ~~Fortschritt speichern~~ | gar nicht · Sanity · Supabase · Clerk | **Entschieden:** Clerk `privateMetadata`, nur serverseitig, nur IDs, siehe [ENT-26](06-entscheidungen.md#ent-26--fortschritt-in-clerk-privatemetadata) |
| 5 | Wo läuft der Onboarding-Agent? | Claude-Projekt in der Claude-App · Claude Code | Claude-Projekt: kein Terminal nötig, niedrigere Hürde für neue Personen |
| 6 | Haben neue Personen einen Claude-Zugang? | Team-Plan · eigener Account · nur in der Demo | Für das Bootcamp klären |
| 7 | ~~Notion-Struktur~~ | ein Teamspace · Datenbank mit Tags | **Entschieden:** vier Datenbanken mit Wiki-Seiten, siehe [ENT-21](06-entscheidungen.md#ent-21--knowledge-base-mit-vier-notion-datenbanken) und [knowledge-base.md](../knowledge-base.md) |

## Risiken

| Risiko | Gegenmassnahme |
|---|---|
| Agent erfindet Firmenwissen | Quellenpflicht, Review vor Publish |
| Schema und Agent-Regeln laufen auseinander | Skill liest Schema live über Sanity MCP |
| Falsche Sichtbarkeit | Privates Dataset, Filter in der Query, Tests mit Testpersonen |
| MCP-Logins pro Person | Setup-Anleitung analog [team-setup.md](../team-setup.md) |
| Scope wächst | MVP-Schnitt oben gilt bis zur ersten Demo |
| Clerk läuft in Production als Development-Instanz (Banner «Development mode», Testcode 424242, Inaktivitäts-Timeout als Pro-Funktion gratis) | Nach dem MVP Production-Instanz mit eigener Domain, dann Pro-Plan oder Timeout weglassen ([ENT-23](06-entscheidungen.md#ent-23--e-mail-code-statt-passwort-testdomain-nordvikexamplecom)) |
| Sanity-Testphase endet (etwa 09.01.2027) | Danach prüfen, ob Dataset privat bleibt und Limits reichen ([ENT-04](06-entscheidungen.md#ent-04--eigene-sanity-organisation-und-eigenes-projekt)) |
| Rate-Limit gilt nur pro Server-Instanz | Signatur schützt zusätzlich; bei Bedarf Vercel Firewall ([ENT-10](06-entscheidungen.md#ent-10--webhook-mit-signaturprüfung-und-rate-limit)) |
| Team-Rechner mit Node unter 22.12 | Mindestversion in [team-setup.md](../team-setup.md), Upgrade auf Sanity 7 erst ab Node 22.21 ([ENT-03](06-entscheidungen.md#ent-03--sanity628-statt-version-7)) |
