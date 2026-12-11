# R4: Recht, KI-Kompetenz und Datenschutz

> Stand 11.12.2026 · Annahmen A4, A9 · Qualität: A = Behörde/Gesetz/Anbieterdokumentation, B = Kanzlei/Beratung, C = Sekundärquelle
> Zurück zur [Übersicht](../README.md)
> **Kein Rechtsrat.** Für den Bootcamp-Case reicht diese Einordnung, für eine echte Einführung braucht es eine juristische Prüfung.

## EU AI Act, Art. 4: KI-Kompetenz

| Befund | Quelle | Qualität | geprüft |
|---|---|---|---|
| Art. 4 gilt seit 02.02.2025: Anbieter und Betreiber von KI-Systemen sollen für ausreichende KI-Kompetenz ihres Personals sorgen | [artificialintelligenceact.eu](https://artificialintelligenceact.eu/article/4/), [EU-Kommission FAQ](https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers) | A | nein |
| Die Kommission verlangt keine Messung des Wissensstands; Schulungen sollen auf die Rolle zugeschnitten sein, Dokumentation wird empfohlen | [CMS](https://cms.law/en/int/legal-updates/european-commission-clarifies-literacy-requirements-under-the-ai-act) | B | nein |
| Revision 2026 (Digital Omnibus, VO (EU) 2026/1744, in Kraft seit ca. 27.07.2026): Pflicht abgeschwächt von «sicherstellen» zu «Massnahmen zur Förderung ergreifen»; kein bestimmtes Niveau pro Person mehr verlangt | [Trussed](https://trussed.ai/resources/digital-omnibus-eu-ai-act-ai-literacy-obligation), [Data Literacy](https://dataliteracy.com/blog/eu-ai-act-article-4-ai-literacy-guide), [Rat der EU](https://data.consilium.europa.eu/doc/document/ST-6245-2026-INIT/en/pdf) | B/C | **nein, Primärtext EUR-Lex prüfen** |
| Für Schweizer Firmen gilt der AI Act nur, wenn KI-Systeme oder deren Ergebnisse in der EU genutzt werden | [CMS Schweiz](https://cms.law/en/che/blogs/law-now-blog/compulsory-or-optional-ai-literacy-a-central-component-of-compliance-with-ai-act) | B | nein |

**Einordnung:** Nordvik ist im Case ein **internationaler** Konzern. Sobald Personal in EU-Ländern KI nutzt, ist Art. 4 relevant. Für die Schweizer Häuser allein ist er nicht direkt verbindlich. Ein Onboarding-Modul zur KI-Richtlinie ist in beiden Fällen eine einfache, dokumentierbare Massnahme. (E/H)

## Schweiz

| Befund | Quelle | Qualität | geprüft |
|---|---|---|---|
| Es gibt kein KI-spezifisches Gesetz; es gelten bestehende Gesetze, allen voran das Datenschutzgesetz (DSG) | [netzwoche](https://www.netzwoche.ch/news/2025-05-12/so-betrifft-das-schweizer-datenschutzgesetz-ki-anwendungen), [BJ](https://www.bj.admin.ch/de/kuenstliche-intelligenz) | A/B | nein |
| Das DSG verlangt bei Bearbeitungen mit hohem Risiko eine Datenschutz-Folgenabschätzung (DSFA) | [netzwoche](https://www.netzwoche.ch/news/2025-05-12/so-betrifft-das-schweizer-datenschutzgesetz-ki-anwendungen) | B | nein |
| Der Bundesrat hat im Februar 2025 entschieden, die KI-Konvention des Europarats zu übernehmen und sektorspezifisch statt technologiebezogen zu regulieren | [swissinfo](https://www.swissinfo.ch/ger/bundesrat-will-ki-konventionen-des-europarates-%c3%bcbernehmen/88864257), [BFH](https://www.bfh.ch/dam/jcr:d9b58600-671b-4cc7-a401-4759e7ec73ec/PSP2026_27_Rechtliche%20Aspekte%20von%20KI.pdf) | A/B | nein |
| Die Vernehmlassung zur Umsetzung ist laut Bund für Frühling 2027 geplant (frühere Angaben nannten Ende 2026) | [KMU-Portal](https://www.kmu.admin.ch/de/bis-anfang-2027-soll-ein-vorentwurf-zur-ki-regulierung-ausgearbeitet-werden) | A | nein |

**Einordnung für A9:** Firmenwissen ohne Personendaten (Prozesse, Richtlinien) ist datenschutzrechtlich wenig heikel. Heikel werden **Personendaten**: Name, Vorwissen und Ziele der neuen Person im Builder-Dialog sowie Fragen von Mitarbeitenden an den Assistenten. Empfehlung: Personendaten im Builder auf das Nötige beschränken und prüfen, ob eine DSFA nötig ist. (H)

**Bezug zum Kernflow:** Lucas Beispielfrage «Darf ich Fotos von Kundenküchen in den Planungsassistenten laden?» ist realistisch und datenschutzrelevant. Sie eignet sich gut als Demo-Frage. (H)

## Claude: Datennutzung bei Firmenplänen

| Befund | Quelle | Qualität | geprüft |
|---|---|---|---|
| Bei kommerziellen Produkten (Claude for Work: Team, Enterprise) werden Eingaben und Antworten standardmässig nicht fürs Training genutzt, ausser die Firma nimmt am Development Partner Program teil | [Anthropic Support](https://support.claude.com/en/articles/9267385-how-does-anthropic-use-my-data), [Anthropic Enterprise](https://www.anthropic.com/product/enterprise) | A | nein |
| Unter den Commercial Terms ist die Firma Verantwortliche, Anthropic Auftragsbearbeiter | [Anthropic Privacy](https://support.claude.com/en/articles/9267385-does-anthropic-act-as-a-data-processor-or-controller) | A | nein |
| Die Änderung der Consumer-Bedingungen 2025 (Training mit Opt-in, 5 Jahre Aufbewahrung) gilt **nicht** für Claude for Work | [Anthropic News](https://www.anthropic.com/news/updates-to-our-consumer-terms) | A | nein |
| Aufbewahrungsfristen sind bei Enterprise konfigurierbar; für bestimmte Modelle behält sich Anthropic Sicherheitsprüfungen vor | [Service Specific Terms](https://www.anthropic.com/legal/service-specific-terms) | A | nein |

**Einordnung für A4/A9:**
- Neue Mitarbeitende brauchen einen **Firmen-Account** (Team oder Enterprise), keinen privaten. Mit privaten Accounts gelten die Consumer-Bedingungen. Das klärt offene Entscheidung 6 in der [Roadmap](../../konzept/05-roadmap-und-offene-punkte.md). (E)
- Für das Bootcamp reicht ein Demo-Zugang. Im Pitch sollten wir aber sagen: «Im Betrieb über Claude Team/Enterprise, Daten werden nicht fürs Training genutzt.» (H)
- Aufbewahrungsdauer und Serverstandort im Trust Center prüfen, bevor wir das im Pitch behaupten.
