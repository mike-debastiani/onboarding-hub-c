# Flows

## Flow 1: Onboarding erstellen (Manager:in mit Agent)

```mermaid
sequenceDiagram
    actor M as Manager:in
    participant CC as Claude Code Agent
    participant NO as Notion MCP
    participant SA as Sanity MCP

    M->>CC: «Onboarding für Luca, Verkaufsberater Küche & Bad, Start Montag»
    CC->>M: Rückfragen: Vorwissen, Buddy, Ziele Woche 1 und Monat 1
    M->>CC: Antworten
    CC->>SA: Schema, Rollen und bestehende Onboardings lesen
    SA-->>CC: Blocktypen, Rolle «Verkauf Küche & Bad», Vorlagen
    CC->>NO: Suche: Verkaufsprozess Küche, Planungsassistent, KI-Richtlinie
    NO-->>CC: Relevante Seiten
    CC->>M: Strukturvorschlag mit Modulen und Quellen
    loop Challengen und iterieren
        M->>CC: Feedback
        CC->>M: Überarbeitung, Hinweise auf Lücken oder Überladung
    end
    CC->>SA: Draft anlegen (onboarding, module, blocks, audience, sources)
    SA-->>CC: Dokument-ID
    CC->>M: Studio-Link zum Review
```

## Flow 2: Review und Publish

```mermaid
sequenceDiagram
    actor M as Manager:in
    participant ST as Sanity Studio
    participant SA as Sanity Content Lake
    participant FE as Next.js (Vercel)

    M->>ST: Draft öffnen und prüfen
    M->>ST: Anpassen, Zielgruppe setzen
    M->>ST: Vorschau im Frontend
    M->>ST: Publish
    ST->>SA: Dokument publizieren
    SA->>FE: Webhook POST /api/revalidate (Secret)
    FE->>FE: revalidateTag("onboarding")
```

## Lebenszyklus eines Onboardings

```mermaid
stateDiagram-v2
    [*] --> Entwurf: Agent schreibt Draft
    Entwurf --> Entwurf: Iteration im Chat oder Studio
    Entwurf --> Veröffentlicht: Manager:in publiziert
    Veröffentlicht --> Entwurf: Änderung (neuer Draft)
    Veröffentlicht --> Archiviert: Onboarding abgeschlossen
    Archiviert --> [*]
```

## Flow 3: Onboarding erleben (neue Person)

```mermaid
sequenceDiagram
    actor N as Neue Person
    participant FE as Next.js (Vercel)
    participant AU as Auth-Provider
    participant SA as Sanity Content Lake

    N->>FE: Webapp öffnen
    FE->>AU: Session prüfen
    AU-->>FE: Kein Login
    FE->>N: Login-Seite
    N->>AU: Login per E-Mail
    AU-->>FE: Session mit E-Mail
    FE->>SA: Person per E-Mail laden (Rolle, ID)
    FE->>SA: Onboardings mit Filter (alle, Rolle, Person)
    SA-->>FE: Nur freigegebene Onboardings
    FE->>N: «Meine Onboardings»
    N->>FE: Onboarding öffnen
    FE->>SA: Detail laden (erneut mit Filter)
    FE->>N: Module, Checklisten, Ansprechpersonen
```

## Flow 4: Fragen an den Onboarding-Agenten (neue Person)

```mermaid
sequenceDiagram
    actor N as Neue Person
    participant OA as Claude Onboarding-Agent
    participant NO as Notion MCP (nur lesen)

    N->>OA: «Darf ich Fotos von Kundenküchen in den Planungsassistenten laden?»
    OA->>OA: Rollenkontext laden (Verkauf Küche & Bad)
    OA->>NO: Suche in der Knowledge Base
    NO-->>OA: Relevante Seiten
    OA->>N: Antwort im Tone of Voice, mit Link zur Notion-Seite
    Note over OA,NO: Fehlt Wissen: «Weiss ich nicht, frag deinen Buddy»
```

Der Agent läuft in Claude, nicht in der Webapp. Er nutzt dieselbe Knowledge Base wie der Builder-Agent, hat aber nur Leserechte und keinen Zugriff auf Sanity.
