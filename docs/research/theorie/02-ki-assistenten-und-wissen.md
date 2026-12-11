# R2 / R3: KI-Assistenten und Firmenwissen

> Stand 11.12.2026 · Annahmen A2, A5, A6, A8 · Qualität: A = Behörde/Wissenschaft, B = Verband/Umfrage mit Methodik, C = Anbieter/Sekundärzitat
> Zurück zur [Übersicht](../README.md)

## Suchen nach Wissen und Wiederholungsfragen

| Befund | Quelle | Qualität | geprüft |
|---|---|---|---|
| Wissensarbeitende verbringen im Schnitt ca. 2,8 h pro Woche damit, Informationen zu suchen oder anzufragen (APQC zitiert) | [Zoho](https://www.zoho.com/connect/the-collective/digital-friction-at-work.html) | C | nein |
| Atlassian-Studie: Bis zu einem Viertel der Arbeitswoche geht für die Suche nach Informationen verloren; 43 % sagen, sie wären schneller, wenn Infos leichter auffindbar wären | [ITPro](https://www.itpro.com/uk/business/business-strategy/digital-hide-and-seek-workers-are-wasting-hundreds-of-hours-a-year-sourcing-the-information-they-need-to-carry-out-their-role) | C | nein |
| Wiederholungsfragen kosten doppelt: einmal bei der fragenden, einmal bei der antwortenden Person | [Slite](https://slite.com/learn/enterprise-search-survey-findings) | C | nein |

**Einordnung für A2/A5:** Belegt, dass Wissen schwer auffindbar ist und Fragen sich wiederholen. Wie stark sich die Fragen auf wenige Themen konzentrieren (A5: Top 20 decken über 60 % ab), wurde **nicht** gefunden. Das bleibt (H) und lässt sich nur intern prüfen.

## Fragen Neue lieber eine KI?

| Befund | Quelle | Qualität | geprüft |
|---|---|---|---|
| 44 % der Neuen nutzen bei Problemen zuerst eine KI, 25 % fragen eine Kollegin oder einen Kollegen, 20 % die Führungskraft | [NKU](https://onlinedegrees.nku.edu/?p=25464), [HCAMag](https://www.hcamag.com/ca/news/general/new-hires-turn-to-ai-over-managers-and-hr-during-onboarding/562719) | C | nein |
| 32 % der Neuen nutzen KI für Fragen statt Führung oder Kolleg:innen; 60 % erhalten im Onboarding **keine** KI-spezifische Schulung | [BambooHR Onboarding Benchmark 2025](https://www.bamboohr.com/resources/guides/onboarding-benchmarking) | B | nein |
| Nach Generation: Gen Z 44 %, Millennials 37 %, Gen X 29 %, Boomer 14 % nutzen KI statt die Führung zu fragen | [HCAMag](https://www.hcamag.com/ca/news/general/new-hires-turn-to-ai-over-managers-and-hr-during-onboarding/562719) | C | nein |
| Fragen an die KI und an Kolleg:innen unterstützen das Ankommen auf **unterschiedliche, sich ergänzende** Weise; Fragen an Menschen stärken die soziale Einbindung | [Universität Amsterdam](https://apac.uva.nl/publications/ai-changes-how-rookies-seek-help-and-adjust-at-work.html) | A | nein |
| Microsoft Research untersucht Copilot-Nutzung von Neuen im Spannungsfeld Produktivität und Sozialisierung | [Microsoft Research](https://www.microsoft.com/en-us/research/?p=1137204) | A | nein |

**Einordnung für A6:** Gestützt, besonders für jüngere Mitarbeitende wie unsere Persona Luca (23). **Wichtig:** Ein Assistent, der alle Fragen abfängt, kann die soziale Einbindung schwächen. Unser Konzept («verweist an Ansprechperson», «ersetzt den Buddy nicht») ist deshalb nicht nur eine Notlösung, sondern ein Designprinzip. (E)

**Zusatz-Insight:** 60 % der Neuen erhalten keine KI-Schulung im Onboarding (BambooHR). Das stützt unser Modul «KI-Richtlinie in Woche 1». (E)

## Verlässlichkeit von Assistenten mit Wissensbasis (RAG)

| Befund | Quelle | Qualität | geprüft |
|---|---|---|---|
| Juristische RAG-Systeme halluzinieren weiterhin; die beste Konfiguration lag bei 8 bis 20 % fehlerhaften Antworten je nach Rechtsgebiet. Suche und Modell beeinflussen die Fehlerrate stark | [arXiv 2608.14210](https://arxiv.org/pdf/2608.14210) | A | nein |
| Feldtest eines RAG-Finanzdienstes: hochgerechnet ca. 22 % halluzinierte Antworten, ein Teil wegen veralteter Dokumente | [arXiv 2605.29523](https://arxiv.org/pdf/2605.29523) | A | nein |
| Bachelorarbeit Uni Twente (Canon Medical): RAG verbessert die Faktentreue bei interner Dokumentation messbar | [Uni Twente](https://essay.utwente.nl/107394/) | A | nein |
| Die meisten Fehler entstehen bei der Suche (falsches oder veraltetes Dokument), nicht beim Modell | [Red Gate](https://www.red-gate.com/simple-talk/ai/how-to-stop-ai-hallucinations-in-enterprise-rag-systems-a-complete-guide/), [Atlan](https://atlan.com/know/rag-accuracy-problems/) | C | nein |

**Einordnung für A8:** Quellenbezug senkt Fehler, eliminiert sie aber nicht. Daraus folgt für uns:

1. **Freigabe durch die Führung bleibt Pflicht** (bereits entschieden). Sie sollte durch eine Checkliste im Studio unterstützt werden, z. B. «Quellen geöffnet? Aussage stimmt mit Quelle überein?». (H)
2. **Pflege der Wissensbasis ist entscheidend:** Owner und Review-Datum pro Notion-Seite (bereits in [knowledge-base.md](../../knowledge-base.md)) direkt adressieren. Veraltete Seiten sind die häufigste Fehlerquelle. (E)
3. **Testszenarien mit bewussten Lücken** ([kb-testszenarien.md](../../testing/kb-testszenarien.md)) sind der richtige Ansatz. Ergänzen um Fragen, bei denen zwei Seiten sich widersprechen. (H)
