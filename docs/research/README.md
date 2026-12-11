# Desk Research: Onboarding Hub für Nordvik

> Stand 11.12.2026 · Legende: **(E)** = Evidenz mit Quelle, **(H)** = Hypothese

**Aufbau:** `theorie/` enthält die Recherche (01 bis 07). Direkt in diesem Ordner liegt das, was daraus für Nordvik entsteht: [08-onboarding-inhalte-nordvik.md](08-onboarding-inhalte-nordvik.md).

## Runde 3: Inhalte, Bausteine, Fortschritt (11.12.2026)

Ziel: Welche Content-Blöcke braucht ein gutes Onboarding, und wie zeigt man Fortschritt ohne Druck? Ergebnis: [onboarding-content.md](onboarding-content.md) mit Blockkatalog, umgesetzt in CMS-09 und APP-09 bis APP-13.

**Kernerkenntnisse Runde 3:**

1. **Struktur schlägt Inhalt:** Meilensteine nach 30/60/90 Tagen, Buddy und Führungskraft haben den grössten belegten Effekt auf Bleiben und Produktivität.
2. **Testen festigt Wissen:** Wissenschecks mit Erklärung wirken besser als nochmals Lesen. Darum Quiz als Übung, nicht als Prüfung.
3. **Fortschritt ehrlich zeigen («x von y»), ohne Punkte, Streaks und Ranglisten:** Diese schwächen intrinsische Motivation.

## Runde 2: Fokus Anwendung (IKEA als Vorbild)

Ziel: Was gehört inhaltlich ins Nordvik-Onboarding, und was muss die Webapp dafür können?

| # | Frage | Dokument |
|---|---|---|
| R7 | Wie arbeitet IKEA neue Mitarbeitende ein, und was übernehmen wir? | [05-ikea-als-vorbild.md](theorie/05-ikea-als-vorbild.md) |
| R8 | Sind unsere Onboarding-Kategorien vollständig? (Ergänzungen mit ➕ markiert) | [06-onboarding-kategorien.md](theorie/06-onboarding-kategorien.md) |
| R9 | Was muss die Onboarding-Anwendung können (UX, mobil, Login)? | [07-ux-der-onboarding-anwendung.md](theorie/07-ux-der-onboarding-anwendung.md) |
| R10 | Wie sehen die Onboarding-Texte für Nordvik konkret aus? (24 Module, bereit für den Prototyp) | [08-onboarding-inhalte-nordvik.md](08-onboarding-inhalte-nordvik.md) |

**Kernerkenntnisse Runde 2:**

1. **IKEA arbeitet mit Pre-Boarding, Buddy ab Tag 1 und 30/60/90-Gesprächen.** Das passt zu unserer Zeitachse. Der Zeitpunkt «Vor dem Start» existiert im Schema bereits, es fehlen aber eine Vorlage dafür und feste Check-in-Gespräche.
2. **IKEA baut KI-Training ins Onboarding ein** und schaltet fortgeschrittene KI-Tools erst danach frei. Das ist praktisch unser Nordvik-Case. KI-Tools und die KI-Richtlinie fehlen bisher in den Kategorien und sind ergänzt.
3. **Kategorien:** Die 5 Team-Kategorien bleiben. Ergänzt wurden einzelne Themen (Kasse/Rückgabe, Arbeitssicherheit, Buddy u. a.) und eine 6. Kategorie «Entwicklung & Feedback». Alles ist in [06](theorie/06-onboarding-kategorien.md) mit ➕/✏️ markiert und begründet.
4. **Neue auf der Fläche haben vor Tag 1 oft keine Firmen-E-Mail.** Das ist ein Kriterium für den Auth-Entscheid (Magic Link an private Adresse oder Einladungslink).

## Runde 1: Annahmen A1 bis A10 (Kontext)

Ziel: Die offenen Annahmen A1 bis A10 aus dem [Product Brief](../product-brief.md#7-offene-annahmen) mit externen Quellen stützen oder schwächen.

## Wie gelesen werden soll

- Viele Zahlen stammen von **Anbietern** (HR- und Lern-Software), die ein Interesse an hohen Werten haben. Jede Quelle ist deshalb mit einer Qualitätsstufe markiert:
  - **A** = Behörde, Gesetzestext, wissenschaftliche Studie
  - **B** = Fachverband, Beratung, grössere Umfrage mit Methodik
  - **C** = Anbieter-Blog oder Sekundärzitat ohne auffindbare Primärquelle
  - **I** = IKEA-eigene Quelle (Selbstdarstellung, nur in Runde 2)
- Primärquellen sind in Runde 1 **noch nicht alle geöffnet** worden. Vor dem Zitieren in Pitch oder Präsentation die Primärquelle prüfen (Spalte «geprüft» in den Detaildokumenten).
- Desk Research ersetzt keine Interviews. Unser Case ist fiktiv, die Zahlen zeigen nur, ob das Problem in der realen Welt plausibel ist.

## Research-Fragen

| # | Frage | Annahmen | Dokument |
|---|---|---|---|
| R1 | Wie gross ist das Onboarding-Problem im Detailhandel (Abgänge, Zeit bis produktiv, Aufwand der Führung)? | A1, A7 | [01-onboarding-im-detailhandel.md](theorie/01-onboarding-im-detailhandel.md) |
| R2 | Fragen Neue lieber eine KI als Kolleg:innen, und wie viel Zeit kostet die Suche nach Wissen? | A5, A6 | [02-ki-assistenten-und-wissen.md](theorie/02-ki-assistenten-und-wissen.md) |
| R3 | Wie verlässlich sind Assistenten, die nur aus einer Wissensbasis antworten? | A2, A8 | [02-ki-assistenten-und-wissen.md](theorie/02-ki-assistenten-und-wissen.md) |
| R4 | Welche Regeln gelten für KI-Kompetenz und Datenschutz (Schweiz, EU, Claude)? | A4, A9 | [03-recht-und-datenschutz.md](theorie/03-recht-und-datenschutz.md) |
| R5 | Welche Alternativen gibt es am Markt, und wie setzen Möbelhändler KI im Verkauf ein? | Competition (NABC) | [04-markt-und-wettbewerb.md](theorie/04-markt-und-wettbewerb.md) |
| R6 | Wie lernen Mitarbeitende auf der Fläche (Gerät, Format)? | A10 | [01-onboarding-im-detailhandel.md](theorie/01-onboarding-im-detailhandel.md#mobile-und-microlearning) |

## Die wichtigsten Erkenntnisse

1. **Die ersten 90 Tage entscheiden.** Im Frontline-Detailhandel verlässt ein grosser Teil der Neuen die Firma in den ersten drei Monaten, oft wegen schlechter oder fehlender Einarbeitung (E, Qualität B/C). Das stützt unser Problem, aber nicht direkt A1.
2. **Führung ist der Engpass.** Die meistgenannte Ursache für vernachlässigtes Onboarding ist, dass Führungskräften die Zeit fehlt (E, SHRM, B). Eine ältere ADP-Schätzung nennt rund 7 Arbeitstage Führungsaufwand pro Neueintritt (E, C, 2016). Das stützt A1, aber die Zahl ist alt.
3. **Neue fragen tatsächlich zuerst eine KI.** Mehrere Umfragen 2025/2026 zeigen, dass ein Drittel bis fast die Hälfte der Neuen bei Fragen zuerst eine KI nutzt (E, C). Gleichzeitig zeigt Forschung: KI und Kolleg:innen erfüllen **unterschiedliche** Funktionen, nämlich Information gegenüber sozialer Einbindung (E, A). → A6 gestützt, aber der Assistent soll den Buddy **ergänzen, nicht ersetzen**. Das passt zu unserem Konzept.
4. **Buddies wirken, wenn man sich oft trifft.** Im Microsoft-Pilot steigt die selbst eingeschätzte Produktivität mit der Zahl der Buddy-Treffen (E, B, Selbsteinschätzung). → Das Onboarding soll Buddy-Termine aktiv einplanen.
5. **Ein Assistent mit Quellenbezug halluziniert weniger, aber nicht null.** Studien finden je nach Domäne 8 bis über 20 % fehlerhafte Antworten, vor allem wegen schlechter Suche und veralteter Dokumente (E, A). → Unsere Gegenmassnahmen (Quellenpflicht, Freigabe, Owner und Review-Datum in Notion) sind richtig. A8 bleibt ein echtes Risiko.
6. **KI-Kompetenz wird zur Pflicht, aber weicher als gedacht.** Art. 4 EU AI Act gilt seit 02.02.2025. Mit der Revision 2026 (VO (EU) 2026/1744) wurde die Pflicht zu «Massnahmen fördern» abgeschwächt (E, B, Primärtext ungeprüft). In der Schweiz gibt es kein KI-Gesetz, es gilt das Datenschutzgesetz. Die Vernehmlassung zur Umsetzung der Europarats-Konvention ist für Frühling 2027 geplant (E, A). → «KI-Richtlinie fix im Onboarding» ist ein gutes Verkaufsargument, aber kein rechtlicher Zwang für eine rein Schweizer Firma.
7. **Claude for Work trainiert nicht mit Firmendaten.** Bei Team und Enterprise ist Anthropic Auftragsbearbeiter, Daten werden standardmässig nicht fürs Training genutzt (E, A, Anbieterdokumentation). → A9 wird leichter, es braucht aber trotzdem einen Entscheid von Datenschutz und IT sowie eine Lizenz pro Person (A4).
8. **Der Markt hat Frontline-Plattformen mit KI-Assistent** (z. B. Axonify «Max», YOOBIC). Diese sind aber grosse Plattformen mit hohem Einführungsaufwand (E, C). Unser Unterschied: Onboarding **pro Person** im Dialog erstellt und von der Führung freigegeben, ohne neues LMS.
9. **KI-Küchenplanung ist im Möbelhandel real.** Grosse Händler und Software-Anbieter bringen 2026 KI-Küchenplaner für Kundschaft und Verkauf (E, C). → Unser Szenario (Nordvik führt einen KI-Planungsassistenten ein) ist plausibel.

## Was das für unsere Annahmen heisst

| # | Annahme | Ergebnis Desk Research | Nächster Schritt |
|---|---|---|---|
| A1 | Mehr als 3 h pro Onboarding | **gestützt (schwach):** Zeitmangel der Führung ist Hauptproblem; Zahl alt | Interviews bleiben nötig |
| A2 | Wissen existiert schriftlich | **offen:** Mitarbeitende suchen ca. 3 h pro Woche nach Infos, das deutet auf verstreutes Wissen hin | Wissensquellen sichten |
| A3 | Führung arbeitet im Chat mit Agent | **offen:** keine Evidenz gefunden | Demo mit Führungskräften |
| A4 | Neue haben Zugang zu Claude | **offen:** Lizenzfrage, technisch über Team-Plan lösbar | mit IT klären |
| A5 | Top 20 Fragen decken über 60 % ab | **offen:** Wiederholungsfragen gut belegt, keine Verteilung gefunden | Teams-Chats auszählen |
| A6 | Neue fragen lieber einen Assistenten | **gestützt:** 32 bis 44 % fragen zuerst eine KI | Interviews mit Neuen |
| A7 | Rollenspezifisch ist schneller | **indirekt gestützt:** strukturiertes Onboarding senkt Abgänge | später Kohortenvergleich |
| A8 | Freigabe reicht als QS | **Risiko bestätigt:** 8 bis 20 % Fehler auch mit Quellen | Fehler in 5 Entwürfen zählen (wie geplant) |
| A9 | Firmenwissen darf zu externer KI | **erleichtert:** kein Training, Auftragsbearbeitung, DSG gilt | Datenschutz-Check, evtl. DSFA |
| A10 | Zeit und Gerät auf der Fläche | **teilweise gestützt:** Mehrheit würde eigenes Smartphone nutzen, kurze Einheiten bevorzugt | Mobile-first bestätigen |

## Offene Punkte für Runde 2

- Primärquellen öffnen: Fountain Frontline Report 2025, BambooHR Onboarding Benchmark 2025, NKU-Studie, Microsoft-Buddy-Pilot, EUR-Lex-Text der VO (EU) 2026/1744
- Fluktuation im **Schweizer** Detailhandel: keine Zahl gefunden (BFS, Swiss Retail Federation, Unia prüfen)
- Evidenz zu A3 (Führungskräfte und Chat-Agenten) und A5 (Verteilung der Fragen)
- Wettbewerb vertiefen: Beekeeper, Microsoft Copilot in Teams, Notion AI, HR-Suiten mit KI
