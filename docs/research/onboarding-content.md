# Was macht gute Onboardings aus? Inhalte, Bausteine, Fortschritt

> Stand 11.12.2026 · Legende: **(E)** = Evidenz mit Quelle, **(H)** = Hypothese oder eigene Ableitung · Qualitätsstufen wie im [README](README.md): **A** Studie/Behörde, **B** Fachverband/grössere Umfrage, **C** Anbieter

Drei parallele Recherchen (11.12.2026) zu drei Fragen:

1. Was macht gute Mitarbeiter-Onboardings aus (Preboarding, 30-60-90, Buddy, Lernpsychologie, Microlearning, Retention)?
2. Welche Content-Formate und Bausteine nutzen führende Onboarding- und L&D-Plattformen?
3. Wie stellen solche Produkte Fortschritt, Motivation und Orientierung dar?

Daraus abgeleitet: ein [Blockkatalog](#blockkatalog) und die [Auswahl für Nordvik](#auswahl). Umsetzung: Schema in `studio/schemaTypes/objects/blocks.ts`, Entscheide ENT-25 bis ENT-29 in [06-entscheidungen.md](../konzept/06-entscheidungen.md).

## 1. Onboarding-Praxis

| # | Erkenntnis | Stufe | Quelle |
|---|---|---|---|
| 1.1 | Gutes Onboarding hat vier Ebenen («4 C»): Compliance, Clarification (Rolle, Erwartungen), Culture, Connection (Beziehungen). Die meisten Firmen bleiben bei den ersten zwei stehen. **(E)** | B | [Bauer 2010, SHRM Foundation](https://studentaffairs.uga.edu/wp-content/uploads/2021/08/Onboarding-New-Employees.pdf) |
| 1.2 | Rund die Hälfte der Stundenlohn-Angestellten verlässt eine neue Stelle innert 120 Tagen. Strukturiertes Onboarding mit Meilensteinen (30/60/90/120 Tage) ist eine der wirksamsten Gegenmassnahmen. **(E)** | B | Bauer 2010 (wie oben) |
| 1.3 | Realistische Vorschau auf die Arbeit senkt die Fluktuation. Fallbeispiele: Texas Instruments 2 Monate schneller produktiv, Corning 69 % höhere Bleibewahrscheinlichkeit nach strukturiertem Programm. **(E, Fallbeispiele)** | B | Bauer 2010 |
| 1.4 | Rollenklarheit, Selbstwirksamkeit und soziale Akzeptanz sagen Leistung, Zufriedenheit und Bleiben voraus (Meta-Analyse). **(E, nur Abstract geprüft)** | A | [Bauer et al. 2007, J. Appl. Psychol.](https://pubmed.ncbi.nlm.nih.gov/17484552/) |
| 1.5 | Buddy-Programm bei Microsoft: Wer sich in den ersten 90 Tagen öfter mit dem Buddy trifft, fühlt sich schneller produktiv (56 % bei 1 Treffen, 73 % bei 2–8, 86 % bei 8+, 97 % bei mehr). Zufriedenheit nach Woche 1 +23 %. **(E, firmenintern)** | C | [Microsoft Viva Insights Blog](https://techcommunity.microsoft.com/blog/viva_insights_blog/every-new-employee-needs-an-onboarding-buddy/3862435) |
| 1.6 | Nur 12 % der Mitarbeitenden finden ihr Onboarding gut. Wer die Führungskraft aktiv einbezogen erlebt, hat 3,4× eher ein sehr gutes Onboarding. Volle Leistung oft erst nach ~12 Monaten. **(E)** | B | [Gallup, Onboarding and Retention](https://www.gallup.com/workplace/353096/onboarding-experience-key-retention.aspx) |
| 1.7 | Die Führungskraft erklärt rund 70 % der Varianz im Team-Engagement. **(E)** | B | [Gallup, Frontline Managers](https://www.gallup.com/workplace/395210/engage-frontline-managers.aspx) |
| 1.8 | Abrufübung (Testen) und verteiltes Lernen sind die zwei Lerntechniken mit dem höchsten Nutzen. **(E)** | A | [Dunlosky et al. 2013](https://www.aft.org/ae/fall2013/dunlosky) |
| 1.9 | Verteiltes statt gebündeltes Lernen verbessert das Behalten deutlich (Meta-Analyse, 317 Experimente). **(E)** | A | [Cepeda et al. 2006](https://www.evullab.org/pdf/CepedaPashlerVulWixtedRohrer-PB-2006.pdf) |
| 1.10 | Wiederholtes Testen schlägt wiederholtes Lesen: 61 % vs. 40 % behalten nach einer Woche. **(E)** | A | [Roediger & Karpicke 2006, WashU](https://source.washu.edu/2006/03/repeated-testtaking-better-for-retention-than-repeated-studying-research-shows/) |
| 1.11 | Kurze, gut segmentierte Videos und Lerneinheiten senken die kognitive Last. **(E)** | A | [Castro-Alonso et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7940870) |
| 1.12 | Microlearning (kurze Einheiten, meist < 10 Min.) wirkt positiv auf Wissen und Motivation, die Studienqualität ist aber gemischt. **(E, Review)** | A | [Microlearning-Review 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11774797/) |

Nicht verifiziert und deshalb **nicht** verwendet: «82 % höhere Retention» (Brandon Hall), BCG-Zahlen zum Onboarding-Effekt, die Zahlen aus Carucci (HBR). Sie werden oft zitiert, die Primärquelle war nicht auffindbar.

**Folgerungen (H):**
- Ein Onboarding braucht eine **Zeitachse mit Meilensteinen** (Tag 30/60/90) und messbaren Kriterien, nicht nur Inhalte (1.2, 1.4).
- **Personen** müssen im Onboarding sichtbar sein: Buddy, Führungskraft, Fachkontakt, mit Anlass zum Kontakt (1.5–1.7).
- **Wissenschecks** gehören hinein, aber als Übung mit Erklärung, nicht als Prüfung (1.8, 1.10).
- **Kurze Einheiten** und Videos < 6 Minuten, verteilt über Wochen (1.9, 1.11, 1.12).

## 2. Bausteine führender Plattformen

Analysiert: Enboarder, BambooHR, Workday, Rippling (Onboarding), Trainual, WorkRamp, 360Learning, Seismic Learning (Lessonly), Mitti (Lernen), Axonify, Appical (Frontline), Notion (Vorlagen). Alles Stufe **C** (Herstellerdoku).

| Baustein | Anzahl Plattformen | Beispiele |
|---|---|---|
| Checkliste / Aufgaben | 9 | [Rippling](https://www.rippling.com/blog/the-top-5-ways-to-automate-your-onboarding-checklist), [BambooHR](https://www.bamboohr.com/platform/onboarding/), [Notion](https://www.notion.com/blog/employee-onboarding-checklist-startup-teams) |
| Video | 8 | [Enboarder Module](https://help.enboarder.com/en/articles/2938717-modules-content), [Mitti](https://www.mitti.com/training) |
| Quiz / Wissenscheck | 8 | [Trainual Fragetypen](https://help.trainual.com/en/articles/4109343-choosing-test-question-types), [Lessonly](https://intercom.help/lessonly/en/articles/5296654-question-elements-in-lessonly) |
| Text / Seite | 7 | [WorkRamp Guides](https://help.workramp.com/en/articles/2450446-creating-content-for-your-guide) |
| Ressourcen / Links | 7 | [360Learning Authoring](https://360learning.com/product/authoring-tool) |
| Umfrage / Pulse | 6 | Enboarder, Workday |
| Formular / E-Signatur | 5 | BambooHR, Rippling, [Workday](https://doc.workday.com/) |
| Personen / Team kennenlernen | 3 | Enboarder, [Appical](https://www.appical.com/nl/) |
| Meilensteine | 3 | Enboarder, Workday |
| Tool-Einführung | 3 | Notion, WorkRamp |
| Werte / Kultur | 3 | Appical, Enboarder |
| Termin / Event | 2 (+2 über Kalender) | Enboarder, Appical |
| FAQ | 1 | Notion |
| Gamification (Punkte, Ranglisten) | 2 | [Axonify](https://www.axonify.com/platform/), Appical |

**Frontline-Muster (E, C):** Plattformen für Detailhandel und Fläche (Axonify, Appical, Mitti) setzen auf 3–5 Minuten pro Einheit und mobile Nutzung, oft in Pausen ([Axonify Method](https://www.axonify.com/why-axonify/our-method/)).

**Folgerung (H):** Checkliste, Video, Quiz, Text und Ressourcen sind Standard. Personen, Meilensteine, Termine und Tool-Einführungen unterscheiden gute Onboardings von reinen Lernplattformen und passen zu den Befunden aus Abschnitt 1.

## 3. Fortschritt, Motivation, Orientierung

| # | Erkenntnis | Stufe | Quelle |
|---|---|---|---|
| 3.1 | Fortschrittsanzeigen senken Abbruch und Unsicherheit, wenn sie ehrlich sind. Bei mehrteiligen Aufgaben «x von y» statt nur Prozent. **(E)** | B | [NN/g, Progress Indicators](https://www.nngroup.com/articles/progress-indicators/) |
| 3.2 | Goal-Gradient: Menschen strengen sich mehr an, je näher das Ziel ist. Kurze Etappen erzeugen mehr «nahe Ziele». **(E)** | A | [Kivetz et al. 2006](https://business.columbia.edu/faculty/research/goal-gradient-hypothesis-resurrected-purchase-acceleration-illusionary-goal) |
| 3.3 | Ein geschenkter Startvorsprung erhöht die Abschlussrate (Endowed Progress). **(E)** | A | [Nunes & Drèze 2006](https://ideas.repec.org/a/oup/jconrs/v32y2006i4p504-512.html) |
| 3.4 | Der Zeigarnik-Effekt (Unerledigtes besser erinnert) ist schwach belegt, gut belegt ist der Ovsiankina-Effekt: Unterbrochenes will man fortsetzen. **(E)** | A | [Meta-Analyse 2025](https://ideas.repec.org/a/pal/palcom/v12y2025i1d10.1057_s41599-025-05000-w.html) |
| 3.5 | Gute Checklisten sind kurz (3–7 Punkte), zeigen den nächsten Schritt und lassen sich ausblenden. **(E)** | C | [Appcues, Checklist Examples](https://www.appcues.com/blog/best-checklist-examples) |
| 3.6 | Erzwungene Tutorials werden übersprungen. Besser: Hilfe im Kontext, wenn sie gebraucht wird. **(E)** | B | [NN/g, Onboarding Tutorials](https://www.nngroup.com/articles/onboarding-tutorials/) |
| 3.7 | Streaks binden, wirken aber über Verlustangst. Viele Designs bestrafen Pausen. **(E)** | C | [Duolingo](https://blog.duolingo.com/how-duolingo-streak-builds-habit), Kritik: [Mobbin, 859 Streak-Designs](https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs) |
| 3.8 | Erwartete, an Leistung gebundene Belohnungen schwächen intrinsische Motivation. **(E)** | A | [Deci, Koestner & Ryan 1999](https://pubmed.ncbi.nlm.nih.gov/10589297/) |
| 3.9 | Gamification mit Punkten und Ranglisten senkte in einer Längsschnittstudie Motivation und Prüfungsleistung. **(E)** | A | [Hanus & Fox 2015](https://dblp.org/rec/journals/ce/HanusF15) |
| 3.10 | Autonomie, Kompetenzerleben und Zugehörigkeit (SDT) erklären Motivation am Arbeitsplatz. **(E)** | A | [Dunlop et al., SDT](https://espace.curtin.edu.au/handle/20.500.11937/82435) |
| 3.11 | Barrierefreiheit: `role="progressbar"` mit Wert und Text, echte Checkboxen mit Label, Zustand nie nur über Farbe. **(E)** | A | [MDN progressbar](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/progressbar_role), [APG Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/), [WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) |

Benchmarks zu Abschlussraten von Userpilot und Appcues sind nicht vergleichbar (andere Produkte, andere Definitionen) und werden nicht verwendet.

**Folgerungen für das Dashboard (H):**
- Fortschritt als **«x von y erledigt»** pro Onboarding und Zeitabschnitt (3.1, 3.2), mit `role="progressbar"` (3.11).
- **Nächste Schritte** (max. 3) und **«Diese Woche»** statt einer langen Liste (3.4, 3.5).
- **Meilensteine** als Zeitachse mit Kriterien (1.2, 3.2).
- **Personen** prominent: «Für dich da» mit Anlass (1.5, 3.10).
- **Keine** Streaks, Punkte oder Ranglisten (3.7–3.9). Die Person bestimmt selbst, was sie abhakt (Autonomie, 3.10).

<a id="blockkatalog"></a>
## 4. Blockkatalog

| Block | Zweck | Felder (Kern) | Wann einsetzen | Beleg |
|---|---|---|---|---|
| **Text** `textBlock` | Erklären, Kontext geben | Titel, Rich Text | Einleitung, Abläufe, Hintergründe | 2 |
| **Checkliste** `checklistBlock` | Konkrete Schritte abhaken | Titel, 1–n Punkte | Vorbereitung, Zugänge, erste Woche | 2, 3.5 |
| **Link** `linkBlock` | Auf ein System oder Dokument verweisen | Titel, URL, Beschreibung | Einzelne Quelle | 2 |
| **Ansprechperson** `contactBlock` | Wer hilft wobei | Person (Ref), Beziehung (Buddy, Führung, fachlich, Support), Anlass | Jedes Onboarding, mind. Buddy und Führung | 1.5–1.7 |
| **Video** `videoBlock` | Persönlicher Einstieg, Vorzeigen | Titel, URL (https), Dauer, Beschreibung, **Transkript** | Willkommen der Führungskraft, Abläufe zeigen; < 6 Min. | 1.11, 2 |
| **Tool-Einführung** `toolIntroBlock` | Ein System nutzbar machen | Tool, Zweck, Zugang, erste Schritte (max. 7), Link, Kontakt | KI-Planungsassistent, Kasse, Intranet | 2 |
| **Quiz** `quizBlock` | Abrufübung mit Erklärung | 1–10 Fragen, 2–5 Optionen, genau eine richtig, Erklärung | Nach Lerninhalt, zum Festigen | 1.8, 1.10 |
| **Task** `taskBlock` | Erste echte Aufgabe | Ziel, Schritte, Ergebnis (Pflicht), Fälligkeit (Tag), Reviewer | Woche 1–4, schafft Selbstwirksamkeit | 1.4 |
| **Meilenstein** `milestoneBlock` | Etappe mit Kriterien | Tag (Pflicht), Beschreibung, 1–6 Kriterien, Gespräch mit | Tag 30/60/90 | 1.2, 3.2 |
| **Termin** `eventBlock` | Fixe Treffen | Tag, Uhrzeit, Dauer, Ort, mitbringen, Gastgeber:in | Erster Tag, Einführungstag, Check-ins | 1.6, 2 |
| **FAQ** `faqBlock` | Häufige Fragen vorwegnehmen | 1–12 Frage/Antwort | Vor dem Start, Tool-Einführung | 3.6 |
| **Zitat / Werte** `quoteBlock` | Kultur greifbar machen | Wert, Zitat (max. 400), Person, Funktion | Kultur, Haltung im Verkauf | 1.1 |
| **Ressourcen-Liste** `resourceListBlock` | Mehrere Quellen bündeln | Titel, Einträge mit Art (Artikel, Video, Dokument, Tool, Kurs) | Zum Nachschlagen am Ende eines Moduls | 2 |

Alle Blöcke haben die Vorlagenfelder `basedOn` und `adapted` (ENT-08) und ein Studio-Preview mit Icon.

<a id="auswahl"></a>
## 5. Auswahl und Begründung

**Umgesetzt (alle 13):** Die vier bestehenden Blöcke bleiben kompatibel (nur Icons, Previews und das optionale Feld `relation` im `contactBlock` kommen dazu). Neu sind neun Blöcke. Jeder davon ist entweder in mindestens drei Plattformen Standard (Video, Quiz, Ressourcen, Tool, Werte, Meilensteine) oder schliesst eine Lücke, die die Onboarding-Forschung klar benennt (Task für Selbstwirksamkeit, Termin und Ansprechperson für «Connection», Meilenstein für die 30/60/90-Struktur). FAQ ist nur bei einer Plattform belegt **(H)**, ersetzt aber Fragen an die Führungskraft in der ersten Woche und ist billig zu pflegen.

**Bewusst nicht umgesetzt:**

| Baustein | Grund |
|---|---|
| Umfrage / Pulse | Braucht Speicherung von Antworten mit Personenbezug (PRI-01) und eine Auswertung für Führungskräfte. Kandidat für später. |
| Formular / E-Signatur | Gehört ins HR-System, nicht ins Onboarding-Wissen. Rechtlich heikel. |
| Gamification (Punkte, Ranglisten, Streaks) | Schadet laut 3.7–3.9 eher. |
| SCORM / Kurs-Import | Kein LMS im Scope. Kurse werden als Ressource verlinkt. |
| Callout, Flip Card, Bildergalerie | Kein eigener Zweck. Text und Zitat decken das ab. |
| Video-Embed (YouTube, Vimeo) | Drittanbieter-Cookies und Tracking ohne Einwilligung. Video wird verlinkt, mit Transkript (ENT-29). |

**Zeitbezug (ENT-25):** Termine, Tasks und Meilensteine haben einen **relativen Tag** (Tag 1 = Startdatum, Kalendertage). So bleibt eine Vorlage für alle neuen Personen gültig. Das Frontend rechnet daraus das Datum.

**Fortschritt (ENT-26):** Abhakbar sind Checklisten-Punkte, Tasks, Quiz (beim Bestehen) und Meilensteine. Text, Video, FAQ, Zitat und Links zählen nicht, weil «gelesen» nicht überprüfbar ist und nur die Zahl aufbläht **(H)**.

## 6. Offene Punkte

- Die Wirkung der Blöcke ist für Nordvik nicht getestet. Erster Test mit Luca-Persona (QA-xx) nach dem Publish der Beispiel-Onboardings **(H)**.
- Quiz-Ergebnisse werden nicht gespeichert, nur «bestanden» als erledigt. Ob Führungskräfte Ergebnisse sehen sollen, ist offen (PRI-01).
- Die Video-URLs in den Beispieldaten sind fiktiv.
