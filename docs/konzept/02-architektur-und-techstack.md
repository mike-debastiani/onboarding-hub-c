# Architektur und Techstack

## Systemübersicht

```mermaid
flowchart LR
    subgraph Ersteller["Erstellungsseite (lokal bei Manager:in)"]
        CC["Claude Code<br/>CLAUDE.md · Skills"]
        MCP1["Notion MCP"]
        MCP2["Sanity MCP"]
        CC --> MCP1
        CC --> MCP2
    end

    subgraph Cloud["Cloud-Dienste"]
        NO[("Notion<br/>Knowledge Base")]
        SA[("Sanity<br/>Content Lake")]
        AU["Auth-Provider<br/>(offen)"]
    end

    subgraph Vercel["Vercel"]
        FE["Next.js App Router<br/>Server Components"]
        STU["Sanity Studio<br/>/studio"]
        API["Route Handler<br/>/api/revalidate"]
    end

    subgraph Mitarbeitende["Neue Person"]
        U(["Browser"])
        OA["Claude<br/>Onboarding-Agent<br/>Harness pro Rolle"]
        MCP3["Notion MCP<br/>nur lesen"]
        OA --> MCP3
    end

    MCP1 -- "OAuth, lesen" --> NO
    MCP2 -- "OAuth, lesen & Drafts schreiben" --> SA
    MCP3 -- "OAuth, lesen" --> NO
    STU -- "Publish" --> SA
    SA -- "Webhook bei Publish" --> API
    FE -- "GROQ mit Read-Token<br/>(nur serverseitig)" --> SA
    U -- HTTPS --> FE
    FE -- Session --> AU
```

Beide Agenten nutzen **dieselbe Knowledge Base**. Der Agent der Manager:innen darf zusätzlich nach Sanity schreiben, der Agent der Mitarbeitenden nur in Notion lesen.

## Techstack

| Bereich | Lösung | Begründung |
|---|---|---|
| Repo | **npm workspaces**: `frontend/` (Webapp) und `studio/` (Sanity) | Klare Trennung, ein Install, siehe [ENT-01](06-entscheidungen.md#ent-01--monorepo-mit-frontend-und-studio) |
| Frontend | **Next.js 16** (App Router, TypeScript, `cacheComponents`), **Tailwind CSS** | Steht bereits im Repo |
| Hosting | **Vercel** | Deployment pro Push, Env-Variablen, Preview-URLs |
| CMS | **Sanity** 6.28 (Content Lake, GROQ, `next-sanity` 13) | Strukturierter Content, gute Next.js-Anbindung, offizieller MCP-Server |
| CMS-Oberfläche | **Sanity Studio**, eingebettet unter `/studio` | Schema liegt im Repo, eine Codebasis für Frontend und Studio |
| Agent | **Claude Code** mit `CLAUDE.md`, Skills und Subagents | Läuft im Abo der Erstellenden, kein API-Key nötig |
| Agent ↔ Sanity | **Sanity MCP** (remote, OAuth) | Lesen, Drafts anlegen und patchen, Schema abfragen |
| Agent ↔ Wissen | **Notion MCP** (remote, OAuth) | Seiten suchen und lesen |
| Knowledge Base | **Notion**: vier Datenbanken mit Wiki-Seiten, vorerst private Seite, Freigabe offen ([knowledge-base.md](../knowledge-base.md), ENT-21, ENT-22) | Bekanntes Tool, Firmenwissen ist dort ohnehin oft |
| Login | **Clerk** mit E-Mail-Code, keine Registrierung | Siehe [ENT-18](06-entscheidungen.md#ent-18--auth-provider-clerk) und [ENT-23](06-entscheidungen.md#ent-23--e-mail-code-statt-passwort-testdomain-nordvikexamplecom) |
| Aktualisierung | **Sanity Webhook → `revalidateTag`** | Publiziertes erscheint ohne Redeploy |
| Agent für Mitarbeitende | **Claude** mit eigenem Harness pro Rolle, **Notion MCP** nur lesen | Kein eigenes LLM und kein API-Key in der Webapp nötig |
| Fortschritt | **Clerk `privateMetadata`**, nur IDs, nur serverseitig | Kein weiterer Dienst und kein Write-Token, siehe [ENT-26](06-entscheidungen.md#ent-26--fortschritt-in-clerk-privatemetadata) |

## Kommunikation zwischen den Komponenten

| Von → Nach | Wie | Auth | Richtung |
|---|---|---|---|
| Claude Code → Notion | Notion MCP | OAuth der Manager:in | nur lesen |
| Claude Code → Sanity | Sanity MCP | OAuth der Manager:in | lesen, Drafts schreiben |
| Studio → Sanity | Sanity Client | Sanity-Login | lesen, schreiben, publizieren |
| Sanity → Next.js | Webhook `POST /api/revalidate` | Webhook-Secret | Push bei Publish |
| Next.js → Sanity | GROQ über `next-sanity` | Read-Token, nur serverseitig | lesen (published) |
| Browser → Next.js | HTTPS | Session-Cookie des Auth-Providers | lesen |
| Onboarding-Agent → Notion | Notion MCP | OAuth der neuen Person, Leserechte | nur lesen |

## Die Agent Harnesses im Detail

Es gibt zwei Harnesses, die sich Werte und Tone of Voice teilen. Sie liegen im selben Repo unter `agents/` oder in einem eigenen Repo (offen).

```text
agents/
├── gemeinsam/
│   ├── werte.md
│   └── tone-of-voice.md
├── builder/                  # für Manager:innen
│   └── (Aufbau siehe unten)
└── mitarbeitende/            # für neue Personen
    ├── CLAUDE.md             # Rolle: Onboarding-Begleiter, Grundregeln
    ├── .mcp.json             # nur Notion MCP, nur lesen
    └── rollen/
        ├── verkauf-kueche-bad.md   # Kontext, Tools, Ansprechpersonen pro Rolle
        └── verkauf-wohnen.md
```

### Builder-Harness (Manager:in)

Das Claude-Code-Projekt zum Erstellen ist das Herzstück.

```text
agents/builder/
├── CLAUDE.md                 # Rolle, Werte, Tone of Voice, Grundregeln
├── .mcp.json                 # Notion MCP und Sanity MCP
├── .claude/
│   ├── skills/
│   │   ├── onboarding-erstellen/   # Ablauf: Interview → Recherche → Struktur → Draft
│   │   ├── onboarding-challengen/  # Checkliste: Lücken, Überladung, Tonalität
│   │   └── sanity-schreiben/       # Erlaubte Blocktypen, Feldregeln, nur Drafts
│   └── agents/
│       └── wissens-recherche.md    # Subagent: sucht in Notion, liefert Quellen
└── referenz/
    └── beispiel-onboarding.md
```

**Grundregeln im System Prompt**

- Immer zuerst fragen, dann bauen: Person, Rolle, Startdatum, Ziele nach Woche 1 und Monat 1
- Nur Wissen aus Notion verwenden und jede Aussage mit Quelle belegen. Fehlt Wissen, nachfragen statt erfinden
- Nur Blocktypen aus dem Sanity-Schema verwenden
- Nur Drafts schreiben, nie publizieren
- Challengen: zu viel Inhalt am ersten Tag? Fehlen Ansprechpersonen? Passt der Ton?

### Mitarbeitenden-Harness (neue Person)

- **Wo:** Claude-Projekt in der Claude-App (System Prompt und Projektwissen) oder Claude Code mit dem Ordner `agents/mitarbeitende/`. Welche Variante, ist offen
- **Harness pro Rolle:** Der Agent kennt die Rolle der Person und lädt den passenden Rollenkontext
- **Nur lesen:** Einzige Anbindung ist der Notion MCP auf die Knowledge Base. Kein Zugriff auf Sanity
- **Grundregeln:** Antworten nur aus der Knowledge Base, immer mit Link auf die Quelle. Fehlt Wissen, auf die Ansprechperson verweisen statt raten. Freundlich, ermutigend, im Tone of Voice der Firma
