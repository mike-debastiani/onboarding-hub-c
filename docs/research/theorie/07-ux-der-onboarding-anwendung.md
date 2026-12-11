# R9: Was die Onboarding-Anwendung können muss (UX)

> Stand 11.12.2026 · Runde 2, Fokus Anwendung · Qualität: A = Behörde/Wissenschaft, B = Fachpresse/Verband, C = Anbieter
> Zurück zur [Übersicht](../README.md)
> Hinweis: Unabhängige UX-Forschung zu Onboarding-Apps für Mitarbeitende auf der Verkaufsfläche ist dünn. Die meisten Quellen sind Anbieter. Endgültige Design-Entscheide brauchen Tests mit echten neuen Mitarbeitenden.

## Erkenntnisse

| # | Erkenntnis | Quelle | Qualität |
|---|---|---|---|
| U1 | Pre-Boarding steigert Zufriedenheit und Bindung und kann Tage bis Monate vor dem Start beginnen | [Paylocity](https://www.paylocity.com/resources/library/articles/preboarding/), [IKEA US](https://www.ikea.com/us/en/this-is-ikea/work-with-us/your-step-by-step-guide-to-the-ikea-recruitment-process-pubfffab7d1/) | C/I |
| U2 | Neue Frontline-Mitarbeitende haben vor Tag 1 oft **keine Firmen-E-Mail**; ein Intranet-Portal allein funktioniert nicht, es braucht eine mobile Lösung | [Zensai](https://zensai.com/articles/mobile-onboarding-for-frontline-workers/), [LumApps](https://www.lumapps.com/insights/blog/onboarding-frontline-employees-guide) | C |
| U3 | Prüfstein: Kann die neue Person auf demselben Handy Dokumente erledigen, die Führung kennenlernen und ihre erste Schicht sehen? | [MangoApps](https://www.mangoapps.com/articles/frontline-hiring-mobile-first-talent-platform) | C |
| U4 | Unklare Login-Anleitungen sind ein typisches Problem; Neue fragen häufig, wie sie sich anmelden | [Paylocity](https://paylocity.com/resources/resource-library/blog-post/preboarding) | C |
| U5 | Ein Onboarding-Portal soll zuerst die Kernbotschaften festlegen und dann eine Startseite mit dem Wichtigsten bieten: Firma, Kultur, was am ersten Tag passiert | [SHRM](https://www.shrm.org/topics-tools/news/talent-acquisition/tips-creating-effective-onboarding-site) | B |
| U6 | Kurze Einheiten (unter 5 Min.) in regelmässigen Abständen werden langen Schulungen vorgezogen | [TalentLMS](https://www.talentlms.com/research/deskless-workers-training), [Axonify](https://axonify.com/blog/deskless-worker-training/) | C |
| U7 | Checklisten mit Zeitachse (30/60/90 Tage) und Buddy-Schichten sind das gängige Strukturmuster | [Zensai](https://zensai.com/articles/mobile-onboarding-for-frontline-workers/), [Deputy](https://www.deputy.com/blog/retail-employee-training-timeline) | C |
| U8 | Rollen und Abteilungen haben unterschiedliche Bedürfnisse, auch schon vor dem Start | [Paylocity](https://www.paylocity.com/resources/library/articles/preboarding/) | C |

## Folgerungen für unsere Webapp

| Folgerung | Aus | Bezug zum Konzept | Status |
|---|---|---|---|
| **Mobile-first** gestalten: eine Spalte, grosse Tippflächen, kurze Blöcke | U2, U3, U6, A10 | Next.js-Frontend | (H) bestätigt Richtung |
| **Login ohne Firmen-E-Mail** ermöglichen, z. B. per Magic Link an die private E-Mail-Adresse oder Einladungslink | U2, U4 | Offene Entscheidung 1 (Auth-Provider): Clerk kann beides; als Kriterium in den Entscheid aufnehmen | ➕ neues Kriterium |
| **Startseite «Heute»**: Was steht heute an, wer ist mein Buddy, wo muss ich hin | U3, U5 | Detailseite Onboarding | ➕ Vorschlag |
| **Modul «Vor dem Start»** vor Tag 1 | U1, U2 | Zeitpunkt `vor-start` existiert bereits, Modulvorlage fehlt | ➕ Vorlage vorschlagen ([06](06-onboarding-kategorien.md)) |
| **Kategorien als Filter oder Abschnitte** zusätzlich zur Zeitachse | U8 | Sanity-Schema, Feld `category` | ➕ offen, siehe Fragen in [06](06-onboarding-kategorien.md#offene-fragen-ans-team) |
| **Kontakt-Blöcke prominent** (Buddy, Führung) statt am Ende | U3, Connection (4 C) | Blocktyp `contact` vorhanden | ✅ |
| **Einfache Login-Anleitung** im Einladungstext | U4 | Doku/Einladung | ➕ Vorschlag |
| Kein Fortschritts-Tracking im MVP, aber Checklisten lokal abhakbar wäre ein günstiger Zwischenschritt | U7 | Out of Scope (Fortschritt speichern), offene Entscheidung 4 | (H) nach MVP |
