# Personas und Schnittstellen

## Personas

Im Firmencase Nordvik sind beide Personas im Verkauf. Die vollständigen Persona Cards stehen in [personas.md](../personas.md), Problem und Scope im [Product Brief](../product-brief.md).

### Manager:in (erstellt Onboardings) · Hauptpersona

- **Beispiel:** Sandra Keller, Abteilungsleiterin Verkauf Küche & Bad, 14 Verkaufsberater:innen, 3 bis 5 Neueintritte pro Quartal
- **Wer:** Abteilungsleitung im Verkauf, Teamlead, HR oder Buddy, verantwortlich für den Start einer neuen Person
- **Ziel:** Mit wenig Aufwand ein Onboarding bauen, das zur Person, Rolle und Firmenkultur passt
- **Pain:** Onboardings werden jedes Mal neu zusammengesucht, Wissen ist verstreut, Qualität schwankt
- **Braucht:** Claude-Abo mit Claude Code, Zugriff auf Notion und Sanity

### Neue Person (wird onboardet) · Nebenpersona

- **Beispiel:** Luca Meier, 23, neuer Verkaufsberater Küche & Bad, kommt aus dem Detailhandel
- **Wer:** Neue Mitarbeitende im Verkauf, auch Personen, die intern die Rolle wechseln
- **Ziel:** Schnell wissen, was wichtig ist, was zu tun ist und wen man fragt
- **Pain:** Informationsflut, unklare Prioritäten, Hemmung, «dumme» Fragen zu stellen
- **Braucht:** Einen Login für die Webapp und einen Claude-Zugang für den Onboarding-Agenten

### Admin (Nebenrolle)

- Pflegt Rollen, Personen, Blocktypen und beide Agent Harnesses (System Prompts, Skills)
- Im Bootcamp übernimmt das Team diese Rolle

## Schnittstellen-Übersicht

| Schnittstelle | Manager:in | Neue Person | Inhalt |
|---|:---:|:---:|---|
| **Claude Code** (Chat im Projekt) | ✅ | | Onboarding erarbeiten, challengen, nach Sanity schreiben |
| **Sanity Studio** (`/studio`) | ✅ | | Drafts prüfen, anpassen, publizieren, Zielgruppe setzen |
| **Notion** (Knowledge Base) | ✅ pflegt | indirekt über Agent | Firmenwissen: Prozesse, Tools, Werte, FAQ |
| **Webapp: Login** | | ✅ | Anmeldung, Zuordnung zu Rolle und Person |
| **Webapp: Meine Onboardings** | 👀 Vorschau | ✅ | Liste der für mich freigegebenen Onboardings |
| **Webapp: Onboarding-Detail** | 👀 Vorschau | ✅ | Module, Blöcke, Checklisten, Fortschritt |
| **Claude: Onboarding-Agent** | | ✅ | Firmenspezifische Fragen, Harness pro Rolle, liest die Knowledge Base |

```mermaid
flowchart TB
    subgraph PM["Manager:in"]
        direction TB
        M1["Claude Code<br/>Chat mit Agent"]
        M2["Sanity Studio<br/>Review & Publish"]
        M3["Notion<br/>Wissen pflegen"]
    end

    subgraph PN["Neue Person"]
        direction TB
        N1["Login"]
        N2["Meine Onboardings"]
        N3["Onboarding-Detail<br/>Module & Checklisten"]
        N4["Claude<br/>Onboarding-Agent"]
        N1 --> N2 --> N3
        N3 -- Fragen --> N4
    end
```

## Was die Schnittstellen grob enthalten

### Claude Code (Manager:in)

- **Einstieg:** «Erstelle ein Onboarding für Luca, neuer Verkaufsberater Küche & Bad, Start Montag»
- **Agent fragt nach und challenged:** Was soll Luca nach Woche 1 können? Was bringt er aus dem Detailhandel mit? Wer ist Buddy? Fehlt die KI-Richtlinie zum Planungsassistenten?
- **Agent recherchiert** in Notion und zeigt, auf welche Seiten er sich stützt
- **Agent schlägt Struktur vor** (Module und Blöcke), Manager:in iteriert im Chat
- **Agent schreibt Draft** nach Sanity und gibt den Studio-Link zurück

### Sanity Studio (Manager:in)

- Onboarding-Liste mit Status (Draft, Published)
- Editor mit Modulen und Blöcken, Drag & Drop
- Felder für Zielgruppe (alle, Rollen, Personen) und Quellen
- Publish-Button, Vorschau im Frontend

### Webapp (neue Person)

- **Login** per E-Mail
- **Startseite (Dashboard):** «Hallo Luca», Fortschritt pro Onboarding, nächste Schritte, «Diese Woche», Ansprechpersonen und Links (APP-09)
- **Onboarding-Detail:** Module nach Zeitabschnitt mit 13 Blocktypen, darunter Video, Tool-Einführung, Quiz, «Dein erster Task», Meilenstein und Termin (CMS-09); Abhaken wird geräteübergreifend gespeichert (APP-13)
- **Weitere Seiten:** Ansprechpersonen, Ressourcen, Profil mit Daten-Transparenz (APP-10 bis APP-12)

### Claude: Onboarding-Agent (neue Person)

- Läuft in Claude (Claude-App oder Claude Code) mit einem eigenen Harness, nicht in der Webapp
- **Harness pro Rolle:** Werte, Tone of Voice und Rollenkontext, z. B. «Verkaufsberater:in Küche & Bad» mit Planungsassistent, Kassensystem und Ansprechpersonen
- **Liest die Knowledge Base** über den Notion MCP, dieselbe wie bei den Manager:innen, aber nur mit Leserechten
- Beispiel: «Darf ich Fotos von Kundenküchen in den Planungsassistenten laden?», Antwort mit Link auf die KI-Richtlinie in Notion
- Fehlt Wissen, verweist der Agent auf die Ansprechperson statt zu raten
