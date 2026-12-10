# NABC: Onboarding Hub für Nordvik

> Stand 10.12.2026 · Legende: **(H)** = Hypothese, **(E)** = Evidenz
> NABC = **N**eed, **A**pproach, **B**enefit, **C**ompetition. Die Methode verdichtet das Vorhaben zu einem Pitch, der in rund zwei Minuten erzählt werden kann.
> Wie in der Kursvorlage deckt «Competition» zwei Fragen ab: welche Alternativen es gibt und welche Risiken die Lösung birgt.
> Visuell: [Miro, Frame «8 NABC»](https://miro.com/app/board/uXjVEE6KiaI=/?moveToWidget=3458764693056925485)

## Kurzfassung

**Das Problem in einem Satz:** Einarbeiten im Verkauf kostet die Führung zu viel Zeit und überfordert die Neuen, gerade jetzt, wo neue KI-Tools dazukommen.

| | Führung (Sandra) | Neue (Luca) |
|---|---|---|
| **Need** | Keine Zeit, jedes Onboarding von Grund auf zusammenzustellen · Wissen verstreut und teils veraltet · Immer wieder dieselben Fragen, oft mitten im Kundengespräch | Informationsflut am ersten Tag, unklar, was zuerst zählt · Hemmung, ständig Kolleg:innen zu fragen · Unsicher, was bei den neuen KI-Tools erlaubt ist |
| **Approach** | Beschreibt die neue Person im Chat, ein Agent schlägt ein Onboarding aus dem Firmenwissen vor · Der Agent hinterfragt den Entwurf und weist auf Lücken hin, etwa die KI-Richtlinie · Erst nach ihrer Freigabe wird das Onboarding sichtbar | Sehen nach dem Login ihren Pfad: Tag 1, Woche 1, Monat 1 · Fragen einen Assistenten, der nur geprüftes Firmenwissen nutzt und die Quelle nennt · Werden an eine Ansprechperson verwiesen, wenn er nicht weiterweiss |
| **Benefit** | Onboarding in Minuten statt an einem Nachmittag · Weniger Unterbrechungen, Buddies entlastet · Gleiche Qualität in allen Häusern, KI-Regeln immer drin | Wissen jeden Tag, was zählt · Antwort in Sekunden, ohne Hemmung · Nach rund 4 Wochen selbständig und sicher in der Beratung |

**Competition**
- **Heute:** Word-Checkliste und Buddy sind persönlich, aber generisch und veraltet. Intranet und PDFs sind vorhanden, aber schwer zu finden. Ein allgemeiner KI-Chat ist schnell, kennt aber kein Firmenwissen.
- **Risiken:** Falsches oder fehlendes Wissen, dagegen helfen Quellen und die Freigabe durch die Führung. Datenschutz und Zugang zu Claude früh mit IT klären.

Visuell: [Miro, Frame «8b NABC Kurzfassung»](https://miro.com/app/board/uXjVEE6KiaI=/?moveToWidget=3458764693057232913)

## Pitch in drei Sätzen

Abteilungsleitende im Nordvik-Verkauf haben keine Zeit, neue Leute passend einzuarbeiten, und beantworten immer wieder dieselben Fragen, gerade jetzt, wo KI-Tools neu im Verkauf sind. Unser Onboarding Builder erstellt im Dialog aus geprüftem Firmenwissen ein zugeschnittenes Onboarding, das die Führungskraft freigibt, und neue Mitarbeitende fragen einen Assistenten statt der Kolleg:innen. So sparen Führungskräfte Stunden pro Neueintritt, und Neue beraten nach vier Wochen selbständig und regelkonform.

## N: Need. Welches sind die Bedürfnisse der User?

**Hauptpersona Sandra Keller (Abteilungsleitung Verkauf):**
- Neue Leute nach 4 Wochen selbständig auf der Fläche haben (H)
- Onboardings nicht jedes Mal bei null zusammenstellen, heute mehr als 3 Stunden pro Person (H, A1)
- Nicht dieselben Fragen immer wieder beantworten (E: Auftrag)
- Sicherstellen, dass die KI-Regeln zum Planungsassistenten eingehalten werden (E: Auftrag)

**Nebenpersona Luca Meier (neuer Verkaufsberater):**
- Wissen, was heute und diese Woche zählt, statt Informationsflut (H)
- Fragen stellen können, ohne zu stören oder sich zu blamieren (H)
- Im Kundengespräch schnell eine verlässliche Antwort haben (H)

**Grösse des Problems (H):** 8 Häuser, rund 1'200 Personen im Verkauf, laufend Neueintritte, Spitzen vor Herbst und Weihnachten. Bei 3 bis 5 Neueintritten pro Quartal und Abteilung summiert sich der Aufwand auf mehrere hundert Führungsstunden pro Jahr.

## A: Approach. Wie reagieren wir auf die Bedürfnisse?

| Baustein | Was er tut | Antwort auf |
|---|---|---|
| Erstellungs-Agent in Claude Code | Fragt nach Person, Rolle und Zielen, recherchiert im Firmenwissen, schlägt Module mit Quellen vor, weist auf Lücken hin | Keine Zeit, Wissen verstreut |
| Sanity CMS mit Freigabe | Speichert den Entwurf strukturiert (Tag 1, Woche 1, Monat 1), die Führungskraft prüft und gibt frei | Kontrolle und Qualität |
| Next.js-Webapp mit Login | Zeigt der neuen Person nur ihr Programm, Checklisten, Links und Ansprechpersonen | Informationsflut |
| Onboarding-Agent in Claude | Beantwortet Rollenfragen nur aus der Wissensbasis, mit Quelle, verweist sonst an eine Ansprechperson | Wiederholungsfragen, Hemmung beim Fragen |
| Notion-Wissensbasis | Eine geprüfte Quelle für beide Agenten, nur lesend | Widersprüchliche Infos |

**Prinzipien:**
- Kein eigenes LLM, keine eigene Datenbank: Die KI läuft in Claude.
- Der Mensch gibt frei: Der Agent schreibt nur Entwürfe.
- Der MVP umfasst 4 Muss-Funktionen in 4 Tagen (M1 bis M4 im [Product Brief](product-brief.md)).

## B: Benefit. Welches sind die Vorteile für die User?

| Für | Vorteil | Messbar als (Ziel, H) |
|---|---|---|
| Sandra | Onboarding in 30 Minuten statt einem Nachmittag | Erstellungszeit unter 30 Min. |
| Sandra | Weniger Unterbrechungen auf der Fläche | Mindestens 50 % weniger Rückfragen in Woche 1 |
| Sandra | Gleiche Qualität in allen Häusern, KI-Richtlinie immer drin | 100 % der Onboardings enthalten die KI-Richtlinie |
| Luca | Klarer Pfad: was heute, was diese Woche | Weiss am ersten Tag, was er bis Freitag erreichen soll |
| Luca | Antwort in Sekunden, ohne Hemmung | Antwortzeit unter 1 Min., mit Quellenlink |
| Luca | Schneller selbständig | Erste eigene Küchenberatung nach 4 statt 6 Wochen |
| Nordvik | Sicherer, regelkonformer Einsatz der KI-Tools im Verkauf | Weniger Verstösse gegen die KI-Richtlinie |

## C: Competition. Welche Alternativen gibt es, welche Risiken birgt die Lösung?

### Alternativen

| Alternative | Stärke | Schwäche gegenüber unserer Lösung |
|---|---|---|
| Status quo: Word-Checkliste und Buddy | Kostet nichts, persönlich | Generisch, veraltet, bindet Buddy und Führung |
| Intranet und PDF-Sammlung | Bereits vorhanden | Schwer auffindbar, keine Reihenfolge, nicht rollenspezifisch |
| Klassisches LMS / E-Learning | Tracking, Standardkurse | Aufwendig zu pflegen, nicht auf die Person zugeschnitten, keine Fragen im Moment |
| Allgemeiner KI-Chat (ChatGPT, Copilot) | Schnell, bekannt | Kennt kein Nordvik-Wissen, keine Quellen, Datenschutzrisiko |
| HR-Onboarding-Software (Personio, Workday) | Admin-Prozesse, Verträge | Deckt Fachwissen und Verkaufsalltag kaum ab |

**Unser Unterschied:** zugeschnitten pro Person und Rolle, gestützt auf geprüftes Firmenwissen mit Quellen, Freigabe durch die Führungskraft, und ein Assistent für Fragen im Moment.

### Risiken und Gegenmassnahmen

| Risiko | Annahme | Gegenmassnahme |
|---|---|---|
| Agent erfindet oder verdreht Inhalte | A8 | Nur Entwürfe, Quellen zu jeder Aussage, Freigabe durch Führungskraft |
| Firmenwissen fehlt oder ist veraltet | A2 | Agent zeigt Lücken an, Owner pro Notion-Seite, Review-Datum |
| Datenschutz: Firmenwissen geht an externen KI-Dienst | A9 | Früh mit Datenschutz und IT klären, keine Personendaten in der Wissensbasis |
| Neue haben keinen Zugang zu Claude | A4 | Lizenz klären, Fallback: Assistent später in der Webapp |
| Führungskräfte nutzen den Chat nicht | A3 | Demo mit 3 Führungskräften, Vorlagen pro Rolle als Einstieg |
| Neue fragen trotzdem lieber Kolleg:innen | A6 | Assistent verweist aktiv an Ansprechpersonen, ersetzt den Buddy nicht |
| Keine Zeit und kein Gerät in der Schicht | A10 | Mobile-first, kurze Module für 10-Minuten-Pausen |

Siehe auch: [Product Brief](product-brief.md) · [Personas](personas.md) · [Grobkonzept](konzept/README.md) · [Miro-Board](https://miro.com/app/board/uXjVEE6KiaI=/)
