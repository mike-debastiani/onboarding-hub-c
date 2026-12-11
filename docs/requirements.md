# Requirements: Onboarding Hub für Nordvik

> Stand 10.12.2026 · Massgebliches Artefakt für die Umsetzung
> Datei: [requirements.csv](requirements.csv), Struktur gemäss Kursvorlage

Die Requirements übersetzen [Product Brief](product-brief.md), [Personas](personas.md), [NABC](nabc.md) und [Grobkonzept](konzept/README.md) in prüfbare User Stories. Allgemeine Qualitätsanforderungen (Security, Accessibility, Responsive UX, QA, Dokumentation, Versionierung) sind aus der Beispielvorlage übernommen und auf unseren Case angepasst.

## Spalten

| Spalte | Inhalt |
|---|---|
| EPIC | Übergeordneter Bereich |
| Feature | Fähigkeit innerhalb des Epics |
| User Story ID | Eindeutige ID, wird nie wiederverwendet |
| User Story | «Als … möchte ich …, damit …» |
| Description | Was konkret umgesetzt wird |
| Preconditions | Was vorher erfüllt sein muss, oft andere IDs |
| Acceptance Criteria (QAM) | Messbare Kriterien, getrennt durch «;» |
| Postconditions / State | Zustand nach erfolgreicher Umsetzung |
| Priority | MoSCoW, siehe unten |
| Status | Umsetzungsstand, siehe unten |
| Comments | Herkunft: M1 bis M4, Flows, Annahmen, übernommene Beispiel-IDs |

## Epics und ID-Präfixe

| Präfix | Epic | Bezug |
|---|---|---|
| BLD | Onboarding erstellen (Builder-Agent) | M1, Flow 1 |
| CMS | Prüfen und freigeben (CMS) | M2, Flow 2, Lebenszyklus |
| APP | Onboarding erleben (Webapp) | M3, Flow 3 |
| AST | Fragen stellen (Onboarding-Agent) | M4, Flow 4 |
| KB | Shared Knowledge Base | Demo-Wissensbasis, Werte und Tone of Voice |
| SEC | Security | Sicherheitsregeln aus Konzept 04 |
| PRI | Privacy | Datenminimierung, fiktive Daten, KI-Dienst |
| UX | Responsive UX | Mobile-first (Annahme A10) |
| A11Y | Accessibility | WCAG 2.2 AA |
| REL, PERF | Reliability, Performance | Fehlerzustände, Ladezeiten |
| DOC | Documentation | README, Anleitungen, Demo-Skript |
| VER | Versioning | Git-Workflow, Releases |
| QA | Quality Assurance | Tests, Durchstich, Agenten-Evaluation |
| FUT | Später (nicht im MVP) | Out of Scope laut Product Brief |

## Priority (MoSCoW)

| Wert | Bedeutung |
|---|---|
| Must | Gehört zum MVP, ohne sie keine Demo |
| Should | Wichtig, umsetzen, wenn Must erledigt ist |
| Could | Nice to have, nur bei freier Zeit |
| Won't (MVP) | Bewusst ausserhalb des MVP |

## Status

| Wert | Bedeutung |
|---|---|
| Open | Noch nicht begonnen |
| In Progress | In Arbeit, Person im Kommentar vermerken |
| In Review | Umgesetzt, Pull Request oder Prüfung offen |
| Done | Alle Akzeptanzkriterien erfüllt und belegt |
| Blocked | Wartet auf Entscheid oder Abhängigkeit, Grund im Kommentar |
| Deferred | Bewusst verschoben |

**Regeln**
- Status nach jedem Merge nachführen.
- «Done» nur, wenn jedes Akzeptanzkriterium belegt ist (QA-01).
- Geänderte Anforderungen bekommen eine neue ID, die alte wird auf «Deferred» gesetzt.

## Bearbeiten

Die CSV ist UTF-8 mit BOM, alle Felder in Anführungszeichen. Sie öffnet sich korrekt in Excel, Numbers und Google Sheets. Beim Speichern das Format «CSV UTF-8» wählen, damit Umlaute erhalten bleiben. Für Dropdowns beim Status kann man in Google Sheets eine Datenvalidierung mit den Werten oben setzen.

## Blockierende Entscheide

Diese offenen Punkte aus [05-roadmap-und-offene-punkte.md](konzept/05-roadmap-und-offene-punkte.md) blockieren Must-Stories:

| Entscheid | Blockiert |
|---|---|
| ~~1 Auth-Provider~~ entschieden: Clerk, siehe [ENT-18](konzept/06-entscheidungen.md#ent-18--auth-provider-clerk) | – |
| 5 Wo läuft der Onboarding-Agent | AST-01 |
| 6 Claude-Zugang für neue Personen | AST-01, DOC-04 |
| ~~Datenmodell für Vorlagen~~ entschieden: Kopie mit `basedOn`, siehe [04](konzept/04-datenmodell-und-zugriff.md#vorlagen-datenmodell-für-bld-08) | – (vorher BLD-08) |
