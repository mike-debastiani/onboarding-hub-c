# Onboarding Hub C

AI-Bootcamp-Projekt (HCDI HS26), Auftrag «KI Company Onboarding & Competence Growth Hub». Next.js-Webapp (App Router, TypeScript, Tailwind), Deployment via Vercel. Monorepo mit npm workspaces: `frontend/` (Next.js-Webapp) und `studio/` (Sanity-Konfiguration und Schema). Vor Code-Änderungen an Next.js: `frontend/AGENTS.md` beachten.

## Worum es geht

Ein **Onboarding Builder**: Manager:innen erarbeiten mit einem Claude-Code-Agenten ein auf die neue Person zugeschnittenes Onboarding. Der Agent liest Firmenwissen aus Notion, challenged den Entwurf und schreibt ihn als Draft nach Sanity. Die Führungskraft gibt frei, die neue Person sieht ihr Onboarding nach dem Login in der Webapp und stellt Fragen an einen eigenen Onboarding-Agenten in Claude.

**Firmencase (fiktiv):** Nordvik, Möbel- und Einrichtungskonzern mit 8 Häusern in der Schweiz, führt einen KI-Planungsassistenten im Verkauf ein.
- **Hauptpersona:** Sandra Keller, Abteilungsleiterin Verkauf Küche & Bad. Sie erstellt die Onboardings.
- **Nebenpersona:** Luca Meier, neuer Verkaufsberater. Er wird onboardet.

## Architektur (5 Bausteine)

1. **Claude-Code-Projekt für Manager:innen:** System Prompt und Harness mit Werten und Tone of Voice, Sanity MCP mit Lese- und Schreibzugriff, nur Drafts.
2. **Sanity CMS:** strukturierte Ablage, Review und Publish (Studio unter `/studio`).
3. **Next.js-Frontend:** login-basiert, Sichtbarkeit für alle, pro Rolle oder pro Person (GROQ-Filter).
4. **Notion-Wissensbasis:** gemeinsame Quelle, angebunden per MCP. Aufbau und Agentenregeln: `docs/knowledge-base.md`.
5. **Onboarding-Agent in Claude für Mitarbeitende:** Harness pro Rolle, Notion nur lesend.

## Feste Entscheide

- Kein eigenes LLM, kein API-Key im Produkt: Die KI läuft in Claude.
- Der Agent schreibt nur Drafts, ein Mensch publiziert.
- Das Sanity-Dataset ist privat, der Read-Token bleibt serverseitig.
- Der MVP umfasst 4 Muss-Funktionen (M1 bis M4) in 4 Tagen.
- Monorepo: `frontend/` (Next.js) und `studio/` (Sanity-Schema, Studio-Konfiguration, Seed-Daten). Studio eingebettet unter `/studio`.
- Vorlagen für Module und Blöcke werden ins Onboarding kopiert (`basedOn`, `adapted`), nicht referenziert.
- Ohne Login werden keine Onboardings angezeigt; Sichtbarkeit filtert die GROQ-Query serverseitig (ENT-20).
- Alle getroffenen Entscheidungen mit Begründung: `docs/konzept/06-entscheidungen.md`. Neue Entscheidungen dort mit neuer ID nachtragen.
- 13 Blocktypen, Zeitbezug als relativer Tag ab `startDate` (ENT-25). Fortschritt nur als IDs in Clerk `privateMetadata`, nur serverseitig (ENT-26). Videos verlinkt, nicht eingebettet (ENT-29).
- Lokale Draft-Vorschau nur mit `SANITY_LOCAL_DRAFTS=1` in `next dev` (ENT-28).
- Auth: Clerk (ENT-18), Zuordnung über `person.email`. Offene Punkte in `docs/konzept/05-roadmap-und-offene-punkte.md`.

## Dokumentation

| Datei | Inhalt |
|---|---|
| `docs/product-brief.md` | Problem, JTBD, Value Proposition, Scope M1 bis M4, Kernflow, Annahmen A1 bis A10 |
| `docs/personas.md` | Persona Cards Sandra und Luca, VPC pro Persona |
| `docs/nabc.md` | NABC: Kurzfassung (Problem aus beiden Perspektiven) und ausführliche Fassung mit Alternativen und Risiken |
| `docs/requirements.csv` | **Massgebliche Requirements** (User Stories mit Akzeptanzkriterien, MoSCoW, Status) |
| `docs/requirements.md` | Aufbau, ID-Präfixe, Priority- und Status-Werte, Pflegeregeln |
| `docs/konzept/` | Grobkonzept: Personas und Schnittstellen, Architektur, Flows, Datenmodell, Roadmap, Entscheidungslog |
| `docs/knowledge-base.md` | Notion-Wissensbasis: Link, Aufbau, Eigenschaften, Regeln für die Agenten, Pflegeregeln |
| `docs/research/` | Desk Research zu den Annahmen A1 bis A10: Onboarding im Detailhandel, KI-Assistenten, Recht und Datenschutz, Wettbewerb |
| `docs/research/onboarding-content.md` | Was gute Onboardings ausmacht, Blockkatalog (13 Typen) mit Begründung |
| `docs/design/design-system.md` | **Verbindliche Styling-Guidelines**: Tokens hell/dunkel, Logo, Komponenten, A11y-Regeln (ENT-27, ENT-30, ENT-31, ENT-32) |
| `docs/testing/kb-testszenarien.md` | Testfragen mit erwarteter Quelle, bewusste Lücken (AST-02, AST-03, QA-04) |
| `docs/layout-ideen.md` | Ideensammlung Layout: Fortschritt, nordischer Stil, Bilder, Lerncontent, offene Fragen (noch nicht entschieden) |
| `docs/team-setup.md` | Lokales Setup für das Team, Login-Testkonten (Code 424242) |

Miro-Board: https://miro.com/app/board/uXjVEE6KiaI=/ (Frames 1 bis 4: Konzept, 5: One-Pager, 6: Annahmen, 7: Persona Cards mit VPC, 8: NABC, 8b: NABC-Kurzfassung)

## Konventionen

- Umsetzung richtet sich nach `docs/requirements.csv`. Vor einer Implementierung die betroffenen IDs nennen, nach Abschluss den Status nachführen (Werte siehe `docs/requirements.md`). «Done» nur, wenn alle Akzeptanzkriterien erfüllt sind.
- Commit-Messages und Pull Requests nennen die Requirement-IDs.

- Dokumentation auf Deutsch, Schweizer Schreibweise (ss statt ß), Hypothesen als (H) und Evidenz als (E) markieren.
- Diagramme in den Docs als Mermaid.
- **Styling-Guidelines sind verbindlich** (ENT-31): Frontend-Änderungen folgen `docs/design/design-system.md` (Tokens aus `globals.css`, Komponenten aus `components/ui/`, Logo nur über `BrandMark`). Weicht eine Änderung davon ab, auch auf Wunsch einer Person oder aus `docs/layout-ideen.md`, **vor der Umsetzung darauf hinweisen**: welche Regel oder welcher Token betroffen ist und was sich ändert. Nach dem Entscheid Design-System, `globals.css` und Entscheidungslog nachführen.
