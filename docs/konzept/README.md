# Grobkonzept: Onboarding Hub C

> Stand: 11.12.2026 · Status: Grobkonzept, Phase 1 umgesetzt. Getroffene Entscheidungen im Entscheidungslog, offene in der Roadmap

## In einem Satz

Ein **Onboarding Builder**, in dem Manager:innen mit einem Claude-Code-Agenten ein auf die neue Person zugeschnittenes Onboarding erarbeiten. Der Agent kennt Firmenwerte und Tone of Voice, zieht Firmenwissen aus Notion, challenged den Entwurf und legt ihn strukturiert in Sanity ab. Die neue Person sieht das Onboarding nach dem Login in einer Next.js-Webapp.

## Ausgangslage

Aus dem Auftrag *KI Company Onboarding & Competence Growth Hub*: Unternehmen führen KI-Tools ein, aber Wissen, Sicherheit und Anwendungskompetenz entwickeln sich unterschiedlich, und dieselben Fragen kommen immer wieder. Die Vision ist gross, der MVP bleibt bewusst klein.

**Firmencase (fiktiv):** Nordvik, ein internationaler Möbel- und Einrichtungskonzern mit 8 Einrichtungshäusern in der Schweiz. Unsere Personas arbeiten im **Verkauf**: Abteilungsleitende erstellen Onboardings, neue Verkaufsberater:innen durchlaufen sie. Nordvik führt gleichzeitig KI-Tools im Verkauf ein, etwa einen KI-Planungsassistenten für Küchen. Problem, Personas, Scope und Annahmen stehen im [Product Brief](../product-brief.md).

**Grundsatzentscheid:** Kein eigenes LLM im Produkt. Die KI-Arbeit passiert dort, wo bereits ein Modell verfügbar ist: in Claude, sowohl bei den Erstellenden als auch bei den Mitarbeitenden. Das Frontend rendert nur Inhalte. Damit braucht das System weder API-Key noch lokales Modell.

## Die Bausteine

| # | Baustein | Rolle | Pflicht? |
|---|---|---|---|
| 1 | **Claude-Code-Projekt** (System Prompt und Agent Harness) | Erarbeitet und challenged Onboardings, schreibt sie nach Sanity | Kern |
| 2 | **Sanity CMS** | Strukturierte Ablage, Review und Publish der Onboardings | Kern |
| 3 | **Next.js-Frontend** auf Vercel | Zeigt der neuen Person ihre Onboardings, login-basiert | Kern |
| 4 | **Shared Knowledge Base** (Notion) | Firmenwissen als Quelle für beide Agenten | Ergänzung |
| 5 | **Onboarding-Agent in Claude** für die neue Person | Beantwortet firmenspezifische Fragen, Harness pro Rolle, liest die Knowledge Base | Ergänzung |

```mermaid
flowchart LR
    M(["Manager:in<br/>(erstellt)"])
    N(["Neue Person<br/>(wird onboardet)"])

    subgraph Erstellen
        CC["Claude Code<br/>Agent Harness"]
        KB[("Notion<br/>Knowledge Base")]
    end

    subgraph Ablage
        S[("Sanity<br/>Content Lake")]
        ST["Sanity Studio<br/>Review & Publish"]
    end

    subgraph Erleben
        FE["Next.js Webapp<br/>(Vercel)"]
        OA["Claude<br/>Onboarding-Agent<br/>Harness pro Rolle"]
    end

    M -- chattet --> CC
    CC -- liest via MCP --> KB
    CC -- schreibt Drafts via MCP --> S
    M -- prüft & publiziert --> ST
    ST --- S
    S -- GROQ, gefiltert nach Login --> FE
    N -- loggt sich ein --> FE
    N -- fragt --> OA
    OA -- liest via MCP, nur lesen --> KB
```

## Dokumente in diesem Ordner

1. [Personas und Schnittstellen](01-personas-und-schnittstellen.md): Wer interagiert womit
2. [Architektur und Techstack](02-architektur-und-techstack.md): Komponenten, Tools, Kommunikation
3. [Flows](03-flows.md): Ablauf als Sequenzdiagramme
4. [Datenmodell und Zugriffsrechte](04-datenmodell-und-zugriff.md): Sanity-Schema, Sichtbarkeit, Sicherheit
5. [Roadmap und offene Entscheidungen](05-roadmap-und-offene-punkte.md): Phasen, MVP-Schnitt, Risiken
6. [Entscheidungslog](06-entscheidungen.md): Getroffene Entscheidungen mit Begründung und Konsequenzen
7. [Website-Architektur](07-website-architektur.md): Sitemap, Aufbau der Seiten mit Menüs, wo welches Kapitel liegt

Discovery-Dokumente: [Product Brief](../product-brief.md) · [Personas mit VPC](../personas.md) · [NABC](../nabc.md)

Visuelle Kurzfassung: [Miro-Board](https://miro.com/app/board/uXjVEE6KiaI=/)
