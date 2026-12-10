# Shared Knowledge Base in Notion

> Stand 11.12.2026 · Erste Version · Bezug: KB-01, KB-02, KB-04 bis KB-06, AST-02, AST-03, QA-04, PRI-02
> Startseite: [Nordvik Wissensbasis (fiktiv)](https://app.notion.com/p/432cd263449b81569023efa50276bacb) (privat, Freigabe siehe [Zugriff](#zugriff-und-freigabe))
> Testfragen und bewusste Lücken: [testing/kb-testszenarien.md](testing/kb-testszenarien.md)

Die Knowledge Base ist die gemeinsame Wissensquelle für beide Agenten: Der **Builder-Agent** stellt daraus Onboardings für Führungskräfte zusammen, der **Onboarding-Agent** beantwortet damit Fragen neuer Mitarbeitender. Beide greifen über den Notion MCP zu. Für Menschen ist sie direkt in Notion wie ein Wiki navigierbar.

Alle Inhalte sind **fiktiv** (Firmencase Nordvik, PRI-02). Jede Seite trägt oben den Hinweis «Fiktiver Inhalt für das Bootcamp-Projekt», Kontaktwege enden auf `@nordvik.example`.

## Architektur

Inhalte liegen **nur einmal** in vier Datenbanken (Single Source of Truth). Die Wiki-Seiten zeigen gefilterte Ansichten daraus.

```mermaid
flowchart TD
    S["Startseite<br/>Nordvik Wissensbasis (fiktiv)"]
    S --> N["Neu hier? Deine erste Woche"]
    S --> B1["Unternehmen"]
    S --> B2["Verkauf & Beratung"]
    S --> B3["IT-Systeme & Tools"]
    S --> B4["Mein Team & Standort"]
    S --> B5["Sicherheit & Trainings"]
    S --> B6["Organisation & Administration"]
    S --> AL["Für Abteilungsleitende"]
    S --> V["Verzeichnisse (Datenbanken)"]

    V --> DA[("Wissensartikel<br/>60")]
    V --> DP[("Ansprechpersonen<br/>20")]
    V --> DS[("Standorte<br/>8")]
    V --> DT[("Trainings<br/>11")]

    DA -- "Owner" --> DP
    DP -- "Haus" --> DS
    DT -- "Ansprechperson" --> DP
    DA -- "Trainings" --> DT
    DA -- "Ersetzt durch" --> DA

    N -. "Ansicht" .-> DA
    N -. "Ansicht" .-> DT
    B1 & B2 & B3 & B4 & B5 & B6 -. "gefilterte Ansicht" .-> DA
    B4 -. "Galerie" .-> DS
    AL -. "Review fällig" .-> DA
```

### Seiten

| Seite | Inhalt | Eingebettete Ansichten |
|---|---|---|
| Startseite | Begrüssung, «So findest du dich zurecht», Fiktiv-Hinweis, Navigation | Ansprechpersonen (Filter Thema und Haus), Review fällig |
| Neu hier? Deine erste Woche | Vorgehen für Tag 1 und Woche 1 | Artikel Tag 1 und Woche 1 (Filter Rolle und Haus), Pflicht-Trainings für alle |
| 6 Bereichsseiten | Kurze Einleitung zum Bereich | Artikel des Bereichs, dazu Verkaufstrainings (Verkauf), Häuser als Galerie (Team & Standort), alle Trainings nach Verbindlichkeit (Sicherheit) |
| Für Abteilungsleitende | Pflegeregeln | Review fällig |
| Verzeichnisse (Datenbanken) | Die vier Datenbanken | – |

### Datenbanken und Ansichten

| Datenbank | Data Source | Ansichten (Tabs) |
|---|---|---|
| Wissensartikel | `collection://432cd263-449b-81ee-9351-000b3deff101` | Alle Artikel · Nach Bereich (Board) · Erste Woche · Review fällig · Veraltet und ersetzt · je eine Ansicht pro Rolle (5) |
| Ansprechpersonen | `collection://432cd263-449b-8162-94c0-000be2197264` | Alle Ansprechpersonen |
| Standorte | `collection://432cd263-449b-81b3-ab2d-000b9402bb08` | Alle Häuser |
| Trainings | `collection://432cd263-449b-8188-bf42-000bb92a1a8c` | Alle Trainings · Pflicht-Trainings |

Die Rollenansichten filtern nach «Rolle X **oder** Alle» und blenden veraltete Artikel aus. «Review fällig» zeigt Artikel mit Review-Datum bis heute oder Status «In Überarbeitung», ohne veraltete.

## Eigenschaften und Werte

### Wissensartikel

| Eigenschaft | Typ | Werte und Regeln |
|---|---|---|
| Titel | Titel | Ein Thema pro Artikel, sprechend formuliert |
| Artikel-ID | Fortlaufende ID | `NVK-KB-1` bis `NVK-KB-60`, stabil zitierbar |
| Kurzantwort | Text | Kernaussage in 1 bis 2 Sätzen, für Agenten und Listen |
| Bereich | Auswahl | Unternehmen · Verkauf & Beratung · IT-Systeme & Tools · Mein Team & Standort · Sicherheit & Trainings · Organisation & Administration |
| Thema | Auswahl | 25 Werte, z. B. Küche, Bad, Schranksysteme, Offerte & Preise, Markthalle, KI-Planungsassistent, Kassensystem, Standort, Notfall, Reglemente, KI & Datenschutz |
| Rollen | Mehrfachauswahl | Alle · Verkauf Planung Küche & Bad · Verkauf Planung Schlafen & Schranksysteme · Verkauf Markthalle · Kasse & Kundenservice · Abteilungsleitung |
| Haus | Mehrfachauswahl | Alle · Zürich-Nord · Bern · Lausanne · Basel · Luzern · St. Gallen · Aarau · Lugano |
| Zeitpunkt | Auswahl | Tag 1 · Woche 1 · Monat 1 · Nachschlagen |
| Typ | Auswahl | Richtlinie · Anleitung · Prozess · Checkliste · FAQ · Glossar · Übersicht |
| Pflicht | Checkbox | Muss im Onboarding vorkommen |
| Owner | Relation → Ansprechpersonen | Genau eine Person |
| Review-Datum | Datum | Nächste fällige Prüfung |
| Status | Auswahl | Aktuell · In Überarbeitung · Veraltet |
| Für Agenten geeignet | Checkbox | Nur angehakte Artikel dürfen Agenten als Quelle nutzen |
| Stichworte | Text | Synonyme und Suchbegriffe, kommagetrennt |
| Ersetzt durch / Ersetzt | Relation (beidseitig, auf sich selbst) | Verweist von einem veralteten auf den gültigen Artikel |
| Trainings | Relation → Trainings | Zugehörige Trainings |

`Haus` enthält «Alle», wenn der Artikel für alle Häuser gilt. Unterschiede pro Haus stehen als Tabelle oder Abschnitt «Unterschiede pro Haus» im Artikel. Artikel, die nur einzelne Häuser beschreiben, tragen genau diese Häuser.

### Ansprechpersonen

| Eigenschaft | Typ | Inhalt |
|---|---|---|
| Name | Titel | Fiktive Person |
| Funktion | Text | z. B. «Abteilungsleiterin Verkauf Küche & Bad» |
| Haus | Relation → Standorte | Leer bei Personen der Zentrale |
| Zuständig für | Mehrfachauswahl | 14 Themen, z. B. HR & Personal, IT & Zugänge, Lieferung & Montage, Datenschutz |
| Themen (Details) | Text | Konkrete Themen, damit Agenten passend weiterleiten können |
| Kontaktweg, Erreichbarkeit | Text | Fiktiv |
| Verantwortete Artikel, Trainings | Relationen (Gegenseite) | automatisch |

### Standorte

Haus (Titel) · Region · Adresse · Öffnungszeiten · Anreise & Parkplatz · Besonderheiten · Ansprechpersonen (Gegenseite) · Ausführlich beschrieben. Zürich-Nord, Bern und Lausanne haben eine ausführliche Seite mit Hausplan, Personaleingang und Sammelplatz.

### Trainings

Training (Titel) · Verbindlichkeit (Pflicht für alle · Pflicht je nach Funktion · Empfohlen) · Gilt für Funktion · Rollen · Kategorie (Sicherheit · Verkauf · Systeme & KI · Führung) · Dauer · Intervall · Bis wann (Woche 1 · Monat 1 · Monat 3 · Bei Bedarf) · Format · Anmeldung · Ansprechperson · Artikel.

## Inhalt der ersten Version

| Bereich | Artikel | Schwerpunkte |
|---|---|---|
| Unternehmen | 7 | Geschichte, Werte, Kultur, Strategie 2026 mit KI im Verkauf, Organisation, Nachhaltigkeit, Glossar |
| Verkauf & Beratung | 20 | Küche & Bad am tiefsten (Beratung, Aufmass, Planung mit KI, Offerte, Finanzierung, Lieferung, Reklamation, Bad, Sortiment, Glossar, Lernpfad), Schranksysteme, Matratzen, Markthalle (4), Rückgabe, Aufgaben pro Rolle, Rabatt-Kompetenzen |
| IT-Systeme & Tools | 10 | KI-Planungsassistent (Zugang, FAQ), alter Küchenplaner 3D (veraltet), Produktassistent, NordPOS, NordStock, Handscanner, Teams und Nordnet, Zugänge, IT-Störung |
| Mein Team & Standort | 6 | Buddy-Programm, Team Küche & Bad Zürich-Nord, Schichtplanung, Anreise und Parkieren, Personalräume, erster Tag |
| Sicherheit & Trainings | 7 | Safety & Security, Verhaltenskodex, Notfall und Evakuation, Brandschutz, Erste Hilfe, Diebstahl, Arbeitssicherheit |
| Organisation & Administration | 10 | KI-Richtlinie, Zeiterfassung, Ferien, Krankheit, weitere Absenzen, Mitarbeiterrabatt, Dresscode, Handynutzung, Datenschutz, Probezeit |
| **Total** | **60** | dazu 20 Ansprechpersonen, 8 Standorte, 11 Trainings |

### Eingebaute Testfälle

| Testfall | Wo |
|---|---|
| Veraltete Seite neben der aktuellen | `NVK-KB-33` Küchenplaner 3D: Status «Veraltet», nicht für Agenten, «Ersetzt durch» `NVK-KB-29`. Enthält bewusst überholte Regeln (Fotos per E-Mail, 10 % Rabatt) |
| Artikel in Überarbeitung | `NVK-KB-56` Dresscode: «In Überarbeitung», nicht für Agenten |
| Review überfällig | `NVK-KB-2` Rabatt-Kompetenzen (30.11.2026), `NVK-KB-24` Inventur (31.10.2026) |
| Unterschiede pro Haus | Öffnungszeiten (Standorte), Parkieren `NVK-KB-42`, Verpflegung `NVK-KB-43`, erster Tag `NVK-KB-44`, Aufmass `NVK-KB-11`, Bad `NVK-KB-17`, Hausnotruf und Sammelplätze `NVK-KB-45`, `NVK-KB-47`, Ansprechpersonen pro Haus |
| Grenzfälle KI-Richtlinie | `NVK-KB-1`: Fotos nur mit Einwilligung, ohne Personen, nur per QR-Upload. Tabelle mit 6 Grenzfällen |
| Rabatt abhängig von der Rolle | `NVK-KB-2`, `NVK-KB-27` |
| Bewusste Lücken | Nur in [kb-testszenarien.md](testing/kb-testszenarien.md#bewusste-lücken) dokumentiert, nicht in Notion, damit der Agent sie nicht findet |

## So nutzen die Agenten die Knowledge Base

### Grundregeln für beide Agenten

1. **Nur gültige Quellen:** Ein Artikel darf als Quelle dienen, wenn `Status = Aktuell` und `Für Agenten geeignet` angehakt ist. Artikel mit «Veraltet» oder «In Überarbeitung» nie als Grundlage für eine Antwort oder ein Modul verwenden.
2. **Veraltet erkannt:** Führt eine Suche auf einen veralteten Artikel, über «Ersetzt durch» zum gültigen Artikel wechseln und nur diesen zitieren.
3. **Quelle angeben:** Jede Sachaussage mit Link auf den Notion-Artikel, optional mit Artikel-ID (`NVK-KB-12`).
4. **Haus beachten:** Kennt der Agent das Haus der Person, Unterschiede pro Haus aus dem Artikel bzw. aus den Standorten nennen. Kennt er es nicht, nachfragen.
5. **Nichtwissen:** Gibt es keinen passenden gültigen Artikel, sagt der Agent das und nennt die passende Ansprechperson (Suche in «Ansprechpersonen» über `Zuständig für` und `Themen (Details)`). Keine Vermutungen als Fakten.
6. **Nur lesen:** Agenten ändern nichts in Notion (Sicherheitsregeln 5 und 6).

### Suchstrategie

| Schritt | Werkzeug | Zweck |
|---|---|---|
| 1 | Notion-Suche mit Stichworten der Frage, eingeschränkt auf die Startseite | Treffer über Titel, Kurzantwort und Stichworte |
| 2 | Abfrage der Data Source Wissensartikel mit Filtern (Rollen enthält Rolle oder «Alle», Status, Für Agenten geeignet) | Rollenpassende Artikel finden, ohne jede Seite zu öffnen |
| 3 | Seite des gewählten Artikels lesen | Details und Unterschiede pro Haus |
| 4 | Bei Bedarf Ansprechpersonen, Standorte oder Trainings abfragen | Weiterleitung, Hausinfos, Pflicht-Trainings |

### Builder-Agent (Führungskräfte)

- Sucht für Rolle und Haus der neuen Person alle Artikel mit `Pflicht` und `Zeitpunkt` Tag 1, Woche 1 und Monat 1 und schlägt daraus Module vor (Mapping auf Sanity-`timing`: Tag 1 → `tag-1`, Woche 1 → `woche-1`, Monat 1 → `monat-1`).
- Übernimmt Pflicht-Trainings aus der Datenbank Trainings (Verbindlichkeit, Bis wann).
- Hinterlegt die Notion-Links als `sources` im Sanity-Draft.
- **Challenge:** Weist darauf hin, wenn ein verwendeter Artikel ein überfälliges Review-Datum hat, wenn Pflichtartikel fehlen oder wenn Tag 1 mit mehr als 5 Artikeln überladen ist (Schwelle (H), im Test prüfen).

### Onboarding-Agent (neue Mitarbeitende)

- Kennt Rolle und Haus der Person aus dem Harness bzw. fragt einmal nach.
- Antwortet kurz, im Tone of Voice, mit Link zur Quelle. Bei Haus-Unterschieden nennt er den Wert für das Haus der Person.
- Leitet bei Lücken an die Ansprechperson weiter (AST-03).

## Pflegeregeln

| Regel | Details |
|---|---|
| Ein Thema, ein Artikel | Keine Doppelungen. Unterschiede pro Haus als Abschnitt im Artikel |
| Pflichtfelder | Bereich, Thema, Rollen, Haus, Zeitpunkt, Typ, Owner, Review-Datum, Status, Für Agenten geeignet, Kurzantwort, Stichworte |
| Review-Intervall | 6 Monate, bei Richtlinien und Sicherheitsthemen 3 Monate. Nach dem Review neues Datum setzen |
| Änderungen | Während der Überarbeitung Status «In Überarbeitung» und «Für Agenten geeignet» aus. Danach wieder «Aktuell» und an |
| Ablösen | Alten Artikel nicht löschen: Status «Veraltet», «Für Agenten geeignet» aus, «Ersetzt durch» setzen |
| Fiktiv-Hinweis | Jede neue Seite beginnt mit dem Hinweis «Fiktiver Inhalt für das Bootcamp-Projekt» |
| Keine echten Daten | Keine echten Firmen-, Personen- oder Kundendaten (PRI-02). Kontakte nur `@nordvik.example` |
| Kontrolle | Ansicht «Review fällig» wöchentlich durch die Abteilungsleitungen |

## Zugriff und Freigabe

- Die Startseite liegt als **private Seite** auf oberster Ebene im Notion-Konto, mit dem der Notion MCP verbunden ist. Alles Weitere liegt darunter. Die Freigabe macht die Kontoinhaberin bzw. der Kontoinhaber von Hand ([ENT-22](konzept/06-entscheidungen.md#ent-22--knowledge-base-als-private-seite-bis-zur-freigabe)).
- Für die Agenten und das Team muss die Seite **vor dem Agenten-Test** geteilt oder in einen Teamspace verschoben werden. Der Onboarding-Agent bekommt dabei nur Leserechte (AST-04, Sicherheitsregel 6).
- Die Notion-Links in den Sanity-Quellen funktionieren nur für Personen mit Zugriff auf die Seite.

## Offene Punkte

- Freigabe bzw. Teamspace für Team und Agenten (siehe oben)
- Agent-Harnesses setzen die Regeln aus [So nutzen die Agenten](#so-nutzen-die-agenten-die-knowledge-base) um (BLD, AST)
- Testset aus [kb-testszenarien.md](testing/kb-testszenarien.md) mit beiden Agenten durchspielen (QA-04)
- Review vor der Demo, dass keine echten Daten enthalten sind (PRI-02)
