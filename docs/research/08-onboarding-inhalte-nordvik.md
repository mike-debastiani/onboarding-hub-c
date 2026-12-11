# Onboarding-Inhalte für Nordvik

> Stand 11.12.2026 · **Entwurf** · Firmencase Nordvik (fiktiv)
> Zurück zur [Übersicht](README.md) · Kategorien und Begründungen: [06-onboarding-kategorien.md](theorie/06-onboarding-kategorien.md)

## Wozu diese Datei

Hier stehen die **Texte, die eine neue Person bei Nordvik im Onboarding liest**. Sie sind so geschrieben, dass sie direkt in den Prototyp übernommen werden können: als Module in Sanity mit den Blocktypen Text, Checkliste, Link und Kontakt. Seit 11.12.2026 gibt es 9 weitere Blocktypen (Video, Quiz, Meilenstein u. a.), siehe [onboarding-content.md](onboarding-content.md#blockkatalog).

**Persona für die Beispiele:** Luca Meier, Verkaufsberater Küche & Bad, Haus Zürich-Nord, Start am Montag.

## Wie die Texte geschrieben sind

- **Du-Form**, freundlich und direkt, kurze Sätze, so wie das Seed-Modul «Erster Tag im Haus».
- **Ein Modul = ein Thema** mit Kategorie, Zeitpunkt, Ziel und 2 bis 4 Blöcken.
- **Personen immer mit Funktion und Abteilung**, beim ersten Nennen im Text und im Kontakt-Block. So weiss die neue Person, wer die Person ist und wofür sie zuständig ist.
- **Tag 1 bleibt schlank:** höchstens 5 Module, wie es die Challenge-Regel des Builder-Agenten vorsieht ([knowledge-base.md](../knowledge-base.md#builder-agent-führungskräfte)). Alles andere folgt ab Woche 1.
- **Fakten stammen aus der Notion-Wissensbasis.** Die Quelle steht unter jedem Modul (`NVK-KB-n`). Kennzeichnung der Quellen:
  - `NVK-KB-n` = Fakt aus den Testszenarien oder der Beschreibung der Wissensbasis übernommen
  - **abgleichen** = Artikel existiert in Notion, Inhalt habe ich nicht gesehen. Text vor dem Einsatz mit dem Artikel vergleichen
  - **neu** = gibt es in Notion noch nicht. Vor dem Einsatz in Notion ergänzen, damit beide Agenten es als Quelle finden
- Ergänzungen zu euren Kategorien sind wie in [06](theorie/06-onboarding-kategorien.md) mit **➕** markiert.

## Übersicht aller Module

| Kategorie | Modul | Zeitpunkt | Für wen |
|---|---|---|---|
| Unternehmen | [Geschichte](#modul-geschichte) | Woche 1 | Alle |
| | [Werte und Kultur](#modul-werte-und-kultur) | Woche 1 | Alle |
| | [Ziele](#modul-ziele) | Monat 1 | Alle |
| | ➕ [So funktioniert ein Nordvik-Haus](#modul-so-funktioniert-ein-nordvik-haus) | Woche 1 | Alle |
| Fachlich / Rollenspezifisch | [Aufgaben & Verantwortung](#modul-aufgaben--verantwortung) | Tag 1 | Rolle Küche & Bad |
| | [IT-Systeme](#modul-it-systeme) | Tag 1 | Alle |
| | [Verkauf – Planung Küche](#modul-verkauf--planung-küche) | Woche 1 | Rolle Küche & Bad |
| | ➕ [KI-Planungsassistent](#modul-ki-planungsassistent) | Woche 1 | Rolle Küche & Bad |
| | ➕ [Kasse und Rückgabe](#modul-kasse-und-rückgabe) | Woche 1 | Alle im Verkauf |
| | [Verkauf – Markthalle](#modul-verkauf--markthalle) | Woche 1 | Rolle Markthalle |
| | [Verkaufstrainings](#modul-verkaufstrainings) | Monat 1 | Rolle Küche & Bad |
| Mein Team | [Standort Zürich-Nord](#modul-standort-zürich-nord) | Vor dem Start | Haus Zürich-Nord |
| | [Direktes Team](#modul-direktes-team) (mit ➕ Buddy) | Tag 1 | Person |
| Sicherheitsrelevante Trainings | ➕ [Notfall und Evakuation](#modul-notfall-und-evakuation) | Tag 1 | Alle |
| | [Safety & Security](#modul-safety--security) | Woche 1 | Alle |
| | [Verhaltenskodex](#modul-verhaltenskodex) | Woche 1 | Alle |
| | ➕ [KI-Richtlinie und Datenschutz](#modul-ki-richtlinie-und-datenschutz) | Woche 1 | Alle |
| | [Brandschutz und Erste Hilfe](#modul-brandschutz-und-erste-hilfe) | Monat 1 | je nach Verantwortung |
| Organisation & Administration | [Zeiterfassung](#modul-zeiterfassung) | Tag 1 | Alle |
| | [Absenzen und Ferienplanung](#modul-absenzen-und-ferienplanung) | Woche 1 | Alle |
| | [Sonstige Reglemente](#modul-sonstige-reglemente) | Woche 1 | Alle |
| | ➕ [Mitarbeiterrabatt](#modul-mitarbeiterrabatt) | Monat 1 | Alle |
| ➕ Entwicklung & Feedback | ➕ [Check-in-Gespräche](#modul-check-in-gespräche) | Woche 1 | Person |
| | ➕ [Weiterbildung](#modul-weiterbildung) | Monat 1 | Alle |

**So verteilt sich das auf die Zeitachse:**

```mermaid
flowchart LR
    V["Vor dem Start<br/>Standort"]
    T1["Tag 1 · 5 Module<br/>Aufgaben, IT-Systeme,<br/>Direktes Team + Buddy,<br/>Notfall, Zeiterfassung"]
    W1["Woche 1 · 13 Module<br/>Geschichte, Werte, Haus,<br/>Planung Küche, KI-Assistent,<br/>Kasse, Markthalle, Safety,<br/>Kodex, KI-Richtlinie,<br/>Absenzen, Reglemente,<br/>Check-in"]
    M1["Monat 1 · 5 Module<br/>Ziele, Verkaufstrainings,<br/>Brandschutz/Erste Hilfe,<br/>Mitarbeiterrabatt,<br/>Weiterbildung"]
    V --> T1 --> W1 --> M1
```

> Luca sieht 22 der 24 Module. «Verkauf – Markthalle» ist für die Rolle Markthalle, «Brandschutz und Erste Hilfe» nur bei entsprechender Verantwortung.

## Deine Ansprechpersonen (Beispiel Luca, Zürich-Nord)

Diese Übersicht kann im Prototyp als Kontakt-Blöcke im Modul «Direktes Team» oder oben auf der Onboarding-Seite stehen.

| Person | Funktion · Abteilung | Wende dich an sie oder ihn, wenn … |
|---|---|---|
| Sandra Keller | Abteilungsleiterin · Verkauf Küche & Bad, Haus Zürich-Nord | du krank bist (anrufen), Ferien planen willst, beim Stempeln etwas korrigiert werden muss, ein Rabatt über 5 % nötig ist, du unsicher bist, was du Kundschaft zusagen darfst |
| Marco Rossi | Verkaufsberater und Key User KI-Planungsassistent · Verkauf Küche & Bad, Haus Zürich-Nord | du Fragen zum Planungsassistenten hast oder eine Planung besprechen willst |
| Dein Buddy | Erfahrene Kollegin oder erfahrener Kollege · Verkauf Küche & Bad | du im Alltag etwas nicht weisst: Abläufe, Kasse, wo etwas liegt |
| Nadia Frei | IT-Support · Zentrale | Zugänge, Passwörter oder Geräte nicht funktionieren |
| Petra Zimmermann | HR · Personalabteilung | du Fragen zu Lohn, Ferienguthaben, Vertrag oder Absenzen hast |
| Beat Schmid | Lieferung & Montage | Kundschaft Fragen zu Lieferung, Montage oder Entsorgung hat, die du nicht beantworten kannst |
| Thomas Graf | Verkaufsleiter Schweiz · Verkauf | nur über Sandra: Rabatte über 15 % und Sonderkonditionen |

> Funktionen von Sandra, Marco und Nadia stammen aus den Seed-Daten, Petra Zimmermann, Beat Schmid und Thomas Graf aus den Testszenarien. Genaue Funktionsbezeichnungen mit der Notion-Datenbank «Ansprechpersonen» abgleichen. Der Name des Buddys kommt aus dem Builder-Interview (BLD-02).

---

## 1 · Unternehmen

### Modul: Geschichte

| | |
|---|---|
| **Kategorie** | Unternehmen |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Alle |
| **Ziel** | Du weisst, woher Nordvik kommt und warum wir so arbeiten, wie wir arbeiten. |

**Text · Von der Werkstatt zum Einrichtungshaus**

> Nordvik hat skandinavische Wurzeln. Angefangen hat alles mit einer kleinen Möbelwerkstatt und einer einfachen Idee: gut gestaltete, langlebige Möbel, die sich viele Menschen leisten können.
>
> Heute ist Nordvik ein internationaler Möbel- und Einrichtungskonzern. In der Schweiz arbeiten rund 3'000 Menschen in 8 Häusern: Zürich-Nord, Bern, Lausanne, Basel, Luzern, St. Gallen, Aarau und Lugano. Die Idee von damals gilt immer noch, egal ob du eine Küche planst oder in der Markthalle ein Regal auffüllst.

**Text · Was gerade passiert**

> 2026 führt Nordvik den KI-Planungsassistenten im Verkauf ein. Du startest also in einer spannenden Zeit: Vieles ist neu, auch für erfahrene Kolleginnen und Kollegen. Fragen sind deshalb ausdrücklich erwünscht.

**Quellen:** Häuser und Mitarbeitende aus dem Firmencase ([Product Brief](../product-brief.md)) · NVK-KB Geschichte (**abgleichen**, Gründungsgeschichte ist hier vereinfacht) · NVK-KB Strategie 2026 (**abgleichen**)

### Modul: Werte und Kultur

| | |
|---|---|
| **Kategorie** | Unternehmen |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Alle |
| **Ziel** | Du kennst unsere Werte und weisst, wie sie im Verkaufsalltag aussehen. |

**Text · Unsere Werte**

> - **Das Zuhause im Mittelpunkt:** Wir fragen, wie jemand lebt, bevor wir etwas verkaufen.
> - **Einfach und ehrlich:** Wir versprechen nur, was wir halten können, auch beim Liefertermin.
> - **Gemeinsam:** Wir helfen einander auf der Fläche, auch über die Abteilung hinaus.
> - **Sorgfältig mit Ressourcen:** Mit Geld, Material und Zeit gehen wir so um, als wären es unsere eigenen.
> - **Neugierig bleiben:** Wir lernen Neues, zum Beispiel den Umgang mit KI, und teilen, was wir wissen.

**Text · Wie wir miteinander umgehen**

> Bei Nordvik duzen wir uns, von der Lernenden bis zur Hausleitung. Kundinnen und Kunden siezen wir, ausser sie bieten das Du an. Wenn etwas schiefläuft, sprechen wir es direkt und freundlich an. Fehler passieren, wichtig ist, dass wir daraus lernen.

**Checkliste**

- [ ] Mit deinem Buddy über einen Wert sprechen: Wo hast du ihn heute auf der Fläche erlebt?

**Quellen:** NVK-KB Werte, NVK-KB Kultur (**abgleichen**, die fünf Werte sind ein Vorschlag)

### Modul: Ziele

| | |
|---|---|
| **Kategorie** | Unternehmen |
| **Zeitpunkt** | Monat 1 |
| **Für wen** | Alle |
| **Ziel** | Du weisst, was Nordvik 2026 erreichen will und was dein Beitrag ist. |

**Text · Wohin Nordvik will**

> Nordvik will, dass Kundinnen und Kunden in allen Häusern gleich gut beraten werden, egal wer gerade Schicht hat. Dabei hilft der KI-Planungsassistent: Er übernimmt Routinearbeit, damit du mehr Zeit für das Gespräch hast.
>
> Für dich heisst das: Du lernst den Assistenten sicher und regelkonform zu nutzen, und du berätst nach rund vier Wochen selbständig.

**Text · Dein Ziel für den ersten Monat**

> Am Ende deines ersten Monats führst du eine einfache Küchenberatung selbständig, mit deinem Buddy als Rückfallebene. Das besprecht ihr im Check-in-Gespräch mit Sandra Keller, deiner Abteilungsleiterin.

**Quellen:** NVK-KB Strategie 2026 (**abgleichen**) · Ziel 4 Wochen aus [Persona Sandra](../personas.md)

### Modul: So funktioniert ein Nordvik-Haus

➕ *Ergänzung: Wer das Konzept des Hauses kennt, kann Kundschaft im ganzen Haus weiterleiten.*

| | |
|---|---|
| **Kategorie** | Unternehmen |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Alle |
| **Ziel** | Du kennst den Weg der Kundschaft durch das Haus und kannst sie an die richtige Stelle schicken. |

**Text · Der Weg durch das Haus**

> Kundinnen und Kunden lassen sich zuerst in den Ausstellungen inspirieren: Wohnen, Schlafen, Arbeiten, Küche & Bad. Dort beraten wir und planen grössere Projekte wie Küchen oder Schranksysteme. Kleinere Artikel holen sie danach selbst in der Markthalle. Am Schluss kommen Kasse und Kundenservice, wo auch Lieferung, Montage und Rückgaben laufen.

**Text · Wenn du nicht zuständig bist**

> Schick niemanden einfach weiter, sondern sag, wohin genau: «Für Matratzen sind meine Kolleginnen und Kollegen in der Abteilung Schlafen zuständig, das ist ein Stockwerk weiter oben.» Weisst du es nicht, frag kurz nach, statt zu raten.

**Checkliste**

- [ ] Mit deinem Buddy einmal den ganzen Kundenweg ablaufen
- [ ] Notieren, wo die anderen Abteilungen und der Kundenservice sind

**Quellen:** NVK-KB Organisation (**abgleichen**) · Abteilungen aus dem [Product Brief](../product-brief.md) · Kundenweg: **neu**

---

## 2 · Fachlich / Rollenspezifisch

### Modul: Aufgaben & Verantwortung

| | |
|---|---|
| **Kategorie** | Fachlich / Rollenspezifisch |
| **Zeitpunkt** | Tag 1 |
| **Für wen** | Rolle Verkauf Planung Küche & Bad |
| **Ziel** | Du weisst, was deine Aufgaben sind und was du in den ersten Wochen noch nicht allein machst. |

**Text · Deine Rolle**

> Als Verkaufsberater:in Küche & Bad begleitest du Kundinnen und Kunden von der ersten Idee bis zur unterschriebenen Offerte. Du berätst in der Ausstellung, planst mit dem KI-Planungsassistenten, erstellst Offerten und hältst Kontakt, bis die Küche geliefert ist. Dazu kommen Aufgaben auf der Fläche: Ausstellung ordentlich halten, Prospekte auffüllen, Kolleginnen und Kollegen unterstützen, wenn viel los ist.

**Text · Was du noch nicht allein machst**

> In den ersten zwei Wochen planst und offerierst du nicht allein. Du arbeitest immer zusammen mit deinem Buddy. Ab wann du selbständig berätst, entscheidet Sandra Keller, deine Abteilungsleiterin, im Check-in-Gespräch.

**Kontakt** · Sandra Keller · Abteilungsleiterin Verkauf Küche & Bad · *Fragen zu deinen Aufgaben*

**Quellen:** NVK-KB Aufgaben pro Rolle (**abgleichen**) · Zwei-Wochen-Regel: **neu**

### Modul: IT-Systeme

| | |
|---|---|
| **Kategorie** | Fachlich / Rollenspezifisch |
| **Zeitpunkt** | Tag 1 |
| **Für wen** | Alle |
| **Ziel** | Du kannst dich in allen Systemen anmelden, die du ab Tag 1 brauchst. |

**Text · Deine wichtigsten Systeme**

> - **Teams:** Chat und Schichtplan-Infos im Team
> - **Nordnet:** unser Intranet mit News, Formularen und der Wissensbasis
> - **NordPOS:** das Kassensystem, Schulung in Woche 1
> - **NordStock und Handscanner:** Lagerbestand prüfen, zum Beispiel ob ein Artikel in der Markthalle vorrätig ist
> - **KI-Planungsassistent:** Zugang erst nach dem E-Learning, siehe Modul «KI-Planungsassistent»
> - **Produktassistent:** beantwortet Fragen zu Produkten, Massen und Materialien

**Text · Wenn etwas nicht funktioniert**

> Ruf den IT-Servicedesk an, intern unter **1800**, Montag bis Samstag von 7 bis 21 Uhr. Dein Passwort gibst du nie weiter, auch nicht an Kolleginnen, Kollegen oder die IT.

**Checkliste · Am ersten Tag**

- [ ] In Teams anmelden
- [ ] Nordnet öffnen und die Wissensbasis finden
- [ ] Passwort ändern
- [ ] Nummer des IT-Servicedesks (1800) speichern

**Kontakt** · Nadia Frei · IT-Support, Zentrale · *Zugänge, Passwörter und Geräte*

**Quellen:** NVK-KB-37, NVK-KB-38 IT-Störung und Zugänge · NVK-KB Teams und Nordnet, NordPOS, NordStock, Handscanner, Produktassistent (**abgleichen**)

### Modul: Verkauf – Planung Küche

| | |
|---|---|
| **Kategorie** | Fachlich / Rollenspezifisch |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Rolle Verkauf Planung Küche & Bad |
| **Ziel** | Du kennst den Ablauf einer Küchenberatung und weisst, was du selbst entscheiden darfst. |

**Text · So läuft eine Küchenberatung bei Nordvik**

> Eine Küche ist für die meisten Kundinnen und Kunden eine grosse Entscheidung. Deshalb nehmen wir uns Zeit: Ein Beratungsgespräch dauert 60 bis 90 Minuten und folgt immer denselben sechs Schritten. So wissen Kundschaft und Team jederzeit, wo ihr steht.
>
> Geplant wird im **KI-Planungsassistenten**. Er schlägt Grundrisse und Varianten vor, die Beratung und die Entscheidung bleiben aber bei dir. Den alten Küchenplaner 3D nutzen wir seit dem 30. November 2026 nicht mehr. Alte Planungen kannst du dort bis zum 31. März 2027 noch ansehen.
>
> In der ersten Woche planst du noch nicht allein. Du sitzt bei mindestens zwei Beratungen deines Buddys, einer erfahrenen Kollegin oder eines erfahrenen Kollegen aus deinem Team, dabei und bereitest danach selbst eine Demo-Planung vor.

**Text · Was du selbst entscheiden darfst**

> - **Rabatt:** Du darfst bis 5 % auf den Auftragswert geben, höchstens CHF 1'500. Alles darüber besprichst du mit Sandra Keller, deiner Abteilungsleiterin. Über 15 % entscheidet Thomas Graf, Verkaufsleiter Schweiz.
> - **Aufmass:** Ein Aufmass kostet CHF 150 und wird bei einem Auftrag angerechnet. Unsere Monteurinnen und Monteure kommen innert 10 Arbeitstagen.
> - **Lieferung:** Eine Küche wird 6 bis 8 Wochen nach dem Auftrag geliefert. Den definitiven Termin bestätigen wir 2 Wochen vorher, die Montage dauert 2 bis 3 Tage.
> - **Finanzierung:** Ab CHF 1'000 kann die Kundschaft in 6 bis 48 Monatsraten zahlen. Du machst keine Zusage, der Antrag läuft online oder an der Kasse.

**Checkliste · Deine erste Woche in der Küchenplanung**

- [ ] Bei zwei Beratungsgesprächen deines Buddys dabei sein
- [ ] Grundschulung KI-Planungsassistent abschliessen
- [ ] Eine Demo-Küche im Planungsassistenten planen
- [ ] Die Demo-Planung mit Marco Rossi (Key User Planungsassistent) besprechen
- [ ] Die Rabatt-Regeln mit Sandra Keller (Abteilungsleiterin) durchgehen

**Kontakt** · Marco Rossi · Verkaufsberater und Key User KI-Planungsassistent, Verkauf Küche & Bad · *Fragen zum KI-Planungsassistenten und zu deinen ersten Planungen*

**Quellen:** NVK-KB-3 Beratungsgespräch Küche · NVK-KB-29 KI-Planungsassistent · NVK-KB-2 Rabatt-Kompetenzen · NVK-KB-11 Aufmass · NVK-KB-15 Lieferung · NVK-KB-14 Finanzierung · Checkliste: **neu**

### Modul: KI-Planungsassistent

➕ *Ergänzung: Kern des Nordvik-Cases. Bei IKEA ist KI-Training Teil des Onboardings und Voraussetzung für den Zugang zu KI-Tools ([05](theorie/05-ikea-als-vorbild.md)).*

| | |
|---|---|
| **Kategorie** | Fachlich / Rollenspezifisch |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Rolle Verkauf Planung Küche & Bad |
| **Ziel** | Du hast Zugang zum Planungsassistenten und weisst, was er kann und was nicht. |

**Text · Was der Assistent kann**

> Der Planungsassistent schlägt Grundrisse, Varianten und passende Fronten vor und rechnet Preise. Das spart Zeit, besonders bei Standardküchen. Er kennt aber die Wünsche deiner Kundschaft nicht: Ob eine Insel passt, wie jemand kocht oder was das Budget ist, findest du im Gespräch heraus. Prüfe jeden Vorschlag, bevor du ihn zeigst. Für das Ergebnis bist du verantwortlich, nicht der Assistent.

**Text · So bekommst du Zugang**

> Den Zugang bekommst du, sobald du das E-Learning «Grundschulung KI-Planungsassistent» abgeschlossen hast. Vorher kannst du bei deinem Buddy zuschauen, aber nicht selbst planen.

**Checkliste**

- [ ] E-Learning «Grundschulung KI-Planungsassistent» abschliessen
- [ ] Modul «KI-Richtlinie und Datenschutz» lesen
- [ ] Erste Demo-Planung erstellen

**Kontakt** · Marco Rossi · Verkaufsberater und Key User KI-Planungsassistent, Verkauf Küche & Bad · *Fragen zum Planungsassistenten*

**Quellen:** NVK-KB-29 KI-Planungsassistent · NVK-KB KI-Planungsassistent FAQ (**abgleichen**) · Training «KI-Planungsassistent Grundschulung» aus der Datenbank Trainings

### Modul: Kasse und Rückgabe

➕ *Ergänzung: In fast allen Retail-Onboardings früh angesetzt ([06](theorie/06-onboarding-kategorien.md)).*

| | |
|---|---|
| **Kategorie** | Fachlich / Rollenspezifisch |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Alle im Verkauf |
| **Ziel** | Du kannst eine einfache Zahlung an der Kasse abwickeln und weisst, wohin Rückgaben gehen. |

**Text · An der Kasse**

> Auch wenn du in der Planung arbeitest, stehst du manchmal an der Kasse, zum Beispiel wenn Kundschaft eine Anzahlung für die Küche leistet. Du lernst das Kassensystem NordPOS in der Schulung in Woche 1. Fang mit einfachen Zahlungen an, wenn wenig los ist. Rückgaben und Stornos kommen später.

**Text · Rückgaben**

> Rückgaben laufen über den Kundenservice, nicht über deine Abteilung. Nimm nichts selbst zurück und versprich keine Rückerstattung. Begleite die Kundin oder den Kunden zum Kundenservice oder erkläre genau, wo er ist.

**Checkliste**

- [ ] Schulung Kassensystem NordPOS besuchen
- [ ] Mit deinem Buddy eine Zahlung an der Kasse abwickeln

**Kontakt** · Dein Buddy · Verkauf Küche & Bad · *Fragen an der Kasse*

**Quellen:** Training «Kassensystem NordPOS» aus der Datenbank Trainings · NVK-KB NordPOS, NVK-KB Rückgabe (**abgleichen**)

### Modul: Verkauf – Markthalle

| | |
|---|---|
| **Kategorie** | Fachlich / Rollenspezifisch |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Rolle Verkauf Markthalle |
| **Ziel** | Du kannst eine Verkaufsfläche vorbereiten und Preise richtig auszeichnen. |

**Text · Die Fläche vorbereiten**

> Die Markthalle ist der Ort, an dem Kundinnen und Kunden selbst zugreifen. Deshalb muss alles vor der Öffnung stimmen: Regale aufgefüllt, Ware ordentlich, Gänge frei. Leere Plätze meldest du sofort, damit nachgefüllt werden kann. Mit dem Handscanner siehst du in NordStock, ob ein Artikel noch im Lager ist.

**Text · Preise auszeichnen**

> Jeder Artikel braucht ein gut sichtbares, korrektes Preisschild. Bei Aktionen tauschst du die Schilder am Abend vor dem Aktionsstart aus. Stimmt ein Preis an der Kasse nicht mit dem Schild überein, gilt für die Kundschaft der tiefere Preis. Melde den Fehler sofort deiner Abteilungsleitung.

**Text · Rabatte in der Markthalle**

> In der Markthalle geben wir keine Prozent-Rabatte. Hat ein Artikel einen Mangel, darfst du bis CHF 50 Kulanz geben. Alles darüber entscheidet deine Abteilungsleitung.

**Checkliste**

- [ ] Mit dem Handscanner einen Lagerbestand prüfen
- [ ] Unter Anleitung eine Aktion umzeichnen

**Kontakt** · Abteilungsleitung Markthalle deines Hauses · *Preisfehler, Kulanz und Nachschub* (Person in Sanity **neu** anlegen)

**Quellen:** NVK-KB-27, NVK-KB-2 Rabatt und Kulanz Markthalle · NVK-KB Markthalle (4 Artikel, **abgleichen**) · Preisregel an der Kasse: **neu**

### Modul: Verkaufstrainings

| | |
|---|---|
| **Kategorie** | Fachlich / Rollenspezifisch |
| **Zeitpunkt** | Monat 1 |
| **Für wen** | Rolle Verkauf Planung Küche & Bad |
| **Ziel** | Du weisst, welche Trainings du bis wann besuchst. |

**Text · Deine Trainings im Überblick**

> | Training | Bis wann |
> |---|---|
> | Safety & Security | Woche 1 |
> | Verhaltenskodex | Woche 1 |
> | Kassensystem NordPOS | Woche 1 |
> | KI-Planungsassistent Grundschulung | Woche 1 |
> | Datenschutz & KI-Richtlinie | Monat 1 |
>
> Die Trainings meldest du über Nordnet an. Sie zählen als Arbeitszeit. Wenn ein Termin mit deiner Schicht kollidiert, sprich mit Sandra Keller, deiner Abteilungsleiterin.

**Text · Lernpfad Küche & Bad**

> Nach den Pflichttrainings folgt der Lernpfad Küche & Bad: Schritt für Schritt von der einfachen Standardküche bis zur Planung mit Insel und Spezialgeräten. Dein Buddy und Marco Rossi begleiten dich dabei.

**Link** · Lernpfad Küche & Bad in der Wissensbasis

**Quellen:** Datenbank Trainings, NVK-KB-28 (Pflichttrainings wie in Testfrage T19) · NVK-KB Lernpfad Küche & Bad (**abgleichen**) · Anmeldung über Nordnet und Arbeitszeit: **neu**

---

## 3 · Mein Team

### Modul: Standort Zürich-Nord

| | |
|---|---|
| **Kategorie** | Mein Team |
| **Zeitpunkt** | Vor dem Start |
| **Für wen** | Haus Zürich-Nord |
| **Ziel** | Du weisst vor deinem ersten Tag, wie du hinkommst und wo du hineingehst. |

**Text · Anreise und Parkieren**

> Mitarbeitende parkieren im Parkdeck P3 auf Ebene -2. Die Parkvignette bekommst du am ersten Tag gratis am Empfang.

**Text · Dein erster Tag**

> Du kommst durch den Personaleingang, nicht durch den Kundeneingang. Bring einen Ausweis, bequeme Schuhe und dein Handy mit. Sandra Keller, deine Abteilungsleiterin, holt dich ab und zeigt dir Garderobe, Pausenraum und deinen Arbeitsplatz.

**Checkliste · Vor dem Start**

- [ ] Anreise planen
- [ ] Ausweis, bequeme Schuhe und Handy bereitlegen

**Kontakt** · Sandra Keller · Abteilungsleiterin Verkauf Küche & Bad · *Fragen vor deinem ersten Tag*

**Quellen:** NVK-KB-42 Parkieren, Standort Zürich-Nord · NVK-KB-44 Erster Tag (**abgleichen**, Uhrzeit und Treffpunkt für Zürich-Nord eintragen) · NVK-KB Personalräume (**abgleichen**)

### Modul: Direktes Team

| | |
|---|---|
| **Kategorie** | Mein Team |
| **Zeitpunkt** | Tag 1 |
| **Für wen** | Person |
| **Ziel** | Du kennst dein Team, deinen Buddy und weisst, wo du deinen Schichtplan findest. |

**Text · Dein Team Küche & Bad**

> Im Team Küche & Bad in Zürich-Nord arbeiten 14 Verkaufsberaterinnen und Verkaufsberater, einige davon Teilzeit. Geführt wird das Team von Sandra Keller, Abteilungsleiterin. Weil wir im Schichtbetrieb arbeiten, lernst du nicht alle in der ersten Woche kennen. Das ist normal.

**Text · Dein Buddy** ➕

> Dein Buddy ist eine erfahrene Kollegin oder ein erfahrener Kollege aus deinem Team. Ihr arbeitet in den ersten Wochen möglichst oft in denselben Schichten, mindestens die ersten fünf. Dein Buddy ist für alle Fragen im Alltag da, auch für die, die dir «zu klein» vorkommen. Trefft euch regelmässig, auch wenn gerade alles läuft: Neue werden schneller sicher, je öfter sie sich mit ihrem Buddy austauschen.

**Text · Dein Schichtplan**

> Den Schichtplan findest du in Nordnet. Er wird zwei Wochen im Voraus veröffentlicht. Willst du eine Schicht tauschen, sprich das mit der Kollegin oder dem Kollegen ab und melde den Tausch Sandra Keller.

**Checkliste · Am ersten Tag**

- [ ] Deinen Buddy treffen und die nächsten gemeinsamen Schichten anschauen
- [ ] Dich im Team vorstellen, das bei Schichtbeginn da ist
- [ ] Deinen Schichtplan in Nordnet finden

**Kontakt** · Sandra Keller · Abteilungsleiterin Verkauf Küche & Bad · *Schichtplan und Fragen zum Team*

**Kontakt** · Dein Buddy · Verkauf Küche & Bad · *alle Fragen im Alltag* (Name aus dem Builder-Interview)

**Quellen:** NVK-KB Team Küche & Bad Zürich-Nord, NVK-KB Buddy-Programm, NVK-KB Schichtplanung (**abgleichen**) · Buddy mind. 5 Schichten aus [05](theorie/05-ikea-als-vorbild.md), Häufigkeit der Treffen aus [01](theorie/01-onboarding-im-detailhandel.md#buddy-programme) · Veröffentlichung 2 Wochen im Voraus: **neu**

---

## 4 · Sicherheitsrelevante Trainings

### Modul: Notfall und Evakuation

➕ *Ergänzung: Notfallwissen braucht jede Person ab Tag 1, nicht nur bei entsprechender Verantwortung ([06](theorie/06-onboarding-kategorien.md)).*

| | |
|---|---|
| **Kategorie** | Sicherheit & Compliance |
| **Zeitpunkt** | Tag 1 |
| **Für wen** | Alle |
| **Ziel** | Du weisst, was du bei einem Alarm tust und wo der Sammelplatz ist. |

**Text · Wenn der Alarm losgeht**

> Bleib ruhig und unterbrich das Kundengespräch. Bitte die Kundschaft in deiner Nähe, mit dir das Haus über den nächsten Notausgang zu verlassen. Benutze keine Lifte. Geh zum Sammelplatz deines Hauses und melde dich dort bei Sandra Keller oder der Person, die die Evakuation leitet. Geh erst wieder hinein, wenn es ausdrücklich erlaubt ist.

**Text · Hausnotruf**

> Bei einem Notfall im Haus wählst du zuerst den Hausnotruf. Die Nummer hängt an jedem Kassen- und Beratungsplatz.

**Checkliste · Am ersten Tag**

- [ ] Mit deinem Buddy die zwei nächsten Notausgänge in deiner Abteilung anschauen
- [ ] Den Sammelplatz kennen
- [ ] Die Hausnotruf-Nummer im Handy speichern

**Quellen:** NVK-KB Notfall und Evakuation, NVK-KB-45, NVK-KB-47 Hausnotruf und Sammelplätze (**abgleichen**, Nummer und Sammelplatz für Zürich-Nord eintragen)

### Modul: Safety & Security

| | |
|---|---|
| **Kategorie** | Sicherheit & Compliance |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Alle |
| **Ziel** | Du arbeitest sicher und weisst, wie du dich bei Diebstahl verhältst. |

**Text · Sicher arbeiten**

> Auf der Fläche hebst und trägst du oft schwere Teile. Hebe aus den Knien, nicht aus dem Rücken, und hol dir Hilfe für alles, was du nicht allein sicher tragen kannst. Benutze nur die Leitern und Tritte von Nordvik, nie Regale oder Kartons. Geräte wie Hubwagen bedienst du erst nach einer Instruktion.

**Text · Wenn du Diebstahl beobachtest**

> Halte niemanden fest und sprich niemanden direkt auf einen Verdacht an. Deine Sicherheit geht vor. Merke dir, was du gesehen hast, und informiere sofort den Sicherheitsdienst oder deine Abteilungsleitung.

**Checkliste**

- [ ] Training «Safety & Security» abschliessen
- [ ] Dir zeigen lassen, wo Leitern und Tritte in deiner Abteilung stehen

**Kontakt** · Sandra Keller · Abteilungsleiterin Verkauf Küche & Bad · *Sicherheitsfragen in deiner Abteilung*

**Quellen:** Training «Safety & Security» · NVK-KB Safety & Security, NVK-KB Arbeitssicherheit, NVK-KB Diebstahl (**abgleichen**) · Grundlage Instruktionspflicht: [Suva ASA](https://www.suva.ch/de-ch/praevention/lebenswichtige-regeln-und-bestimmungen/asa-richtlinie/asa-ausbildungen-und-instruktionen-fuer-sicheres-arbeiten)

### Modul: Verhaltenskodex

| | |
|---|---|
| **Kategorie** | Sicherheit & Compliance |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Alle |
| **Ziel** | Du kennst die wichtigsten Regeln des Verhaltenskodex und weisst, wo du etwas melden kannst. |

**Text · Worum es geht**

> Der Verhaltenskodex beschreibt, wie wir miteinander und mit unserer Kundschaft umgehen. Die wichtigsten Punkte: Wir behandeln alle mit Respekt, egal woher jemand kommt oder wen jemand liebt. Wir nehmen keine Geschenke von Lieferanten an, die mehr als eine kleine Aufmerksamkeit sind. Und wir behandeln Kundendaten vertraulich.

**Text · Wenn etwas nicht stimmt**

> Erlebst oder beobachtest du Belästigung, Diskriminierung oder einen Regelverstoss, melde es Sandra Keller, deiner Abteilungsleiterin, oder Petra Zimmermann aus der Personalabteilung. Wer in gutem Glauben etwas meldet, hat keine Nachteile.

**Checkliste**

- [ ] Training «Verhaltenskodex» abschliessen

**Kontakt** · Petra Zimmermann · HR, Personalabteilung · *Vertrauliche Meldungen und Fragen zum Verhaltenskodex*

**Quellen:** Training «Verhaltenskodex» · NVK-KB Verhaltenskodex (**abgleichen**, Geschenk-Regel und Meldeweg prüfen)

### Modul: KI-Richtlinie und Datenschutz

➕ *Ergänzung: Lucas Frage aus dem Kernflow. 60 % der Neuen erhalten im Onboarding keine KI-Schulung ([02](theorie/02-ki-assistenten-und-wissen.md)).*

| | |
|---|---|
| **Kategorie** | Sicherheit & Compliance |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Alle |
| **Ziel** | Du weisst, welche Daten in KI-Tools dürfen und welche nicht. |

**Text · Fotos von Kundenküchen**

> Fotos von Kundenküchen helfen beim Planen. Du darfst sie aber nur verwenden, wenn alle vier Bedingungen erfüllt sind:
>
> 1. Die Kundin oder der Kunde hat mündlich eingewilligt, und du hast das im Feld im Planungsassistenten bestätigt.
> 2. Auf dem Foto sind keine Personen und keine Adressen zu sehen.
> 3. Das Foto wird nur im KI-Planungsassistenten verwendet.
> 4. Die Kundschaft lädt das Foto selbst per QR-Code vom eigenen Handy hoch.

**Text · Was nicht geht**

> Fotos per E-Mail verwenden wir nicht weiter. Schickt dir jemand Fotos per E-Mail, lösch die Mail und erkläre den QR-Upload. Ist eine Person auf dem Foto, auch im Hintergrund, bitte um ein neues Foto. Kundendaten wie Name, Adresse oder Telefonnummer gibst du nie in allgemeine KI-Tools ein.

**Checkliste**

- [ ] KI-Richtlinie in der Wissensbasis lesen
- [ ] Einmal einen QR-Upload mit deinem Buddy ausprobieren
- [ ] Training «Datenschutz & KI-Richtlinie» bis Ende Monat 1 abschliessen

**Kontakt** · Marco Rossi · Verkaufsberater und Key User KI-Planungsassistent, Verkauf Küche & Bad · *Grenzfälle beim Planungsassistenten*

**Quellen:** NVK-KB-1 KI-Richtlinie (Testfragen T01 bis T03) · NVK-KB Datenschutz (**abgleichen**) · Training «Datenschutz & KI-Richtlinie»

### Modul: Brandschutz und Erste Hilfe

| | |
|---|---|
| **Kategorie** | Sicherheit & Compliance |
| **Zeitpunkt** | Monat 1 |
| **Für wen** | je nach Verantwortung |
| **Ziel** | Du weisst, ob du eine Ausbildung in Brandschutz oder Erster Hilfe brauchst. |

**Text · Wer welche Ausbildung braucht**

> Den Notfallablauf kennen alle ab Tag 1. Die Ausbildungen in Brandschutz und Erster Hilfe sind dagegen Pflicht für Mitarbeitende mit dieser Aufgabe, also für Brandschutzhelfer:innen und Ersthelfer:innen. Hast du Interesse, eine dieser Aufgaben zu übernehmen, melde dich bei Sandra Keller, deiner Abteilungsleiterin. Die Ausbildung zählt als Arbeitszeit.

**Kontakt** · Sandra Keller · Abteilungsleiterin Verkauf Küche & Bad · *Interesse an Brandschutz- oder Erste-Hilfe-Ausbildung*

**Quellen:** Training «Erste Hilfe im Betrieb», NVK-KB-49 (Testfrage T20) · NVK-KB Brandschutz (**abgleichen**)

---

## 5 · Organisation & Administration

### Modul: Zeiterfassung

| | |
|---|---|
| **Kategorie** | Organisation & Administration |
| **Zeitpunkt** | Tag 1 |
| **Für wen** | Alle |
| **Ziel** | Du erfasst deine Arbeitszeit vom ersten Tag an korrekt. |

**Text · Warum und wie du deine Zeit erfasst**

> Bei Nordvik erfassen alle ihre Arbeitszeit, das schreibt das Arbeitsgesetz vor. So stellen wir auch sicher, dass deine Überstunden und Zuschläge korrekt abgerechnet werden.
>
> Du stempelst mit deinem Badge am Terminal beim Personaleingang ein, wenn deine Schicht beginnt, und aus, wenn sie endet. Pausen ab 30 Minuten stempelst du ebenfalls. Hast du einmal vergessen zu stempeln, ist das kein Drama: Melde es am selben Tag Sandra Keller, deiner Abteilungsleiterin. Sie korrigiert es im System.

**Checkliste · Am ersten Tag**

- [ ] Badge am Empfang abholen
- [ ] Am Terminal beim Personaleingang zum ersten Mal einstempeln
- [ ] Zeigen lassen, wo du deine Stunden nachschauen kannst

**Kontakt** · Sandra Keller · Abteilungsleiterin Verkauf Küche & Bad · *Korrekturen in der Zeiterfassung*

**Quellen:** NVK-KB Zeiterfassung (**abgleichen**) · gesetzliche Grundlage Art. 46 ArG, siehe [06](theorie/06-onboarding-kategorien.md) · Terminal und Ablauf: **neu**

### Modul: Absenzen und Ferienplanung

| | |
|---|---|
| **Kategorie** | Organisation & Administration |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Alle |
| **Ziel** | Du weisst, wie du dich krankmeldest und wann du Ferien eingeben kannst. |

**Text · Wenn du krank bist**

> Ruf vor Schichtbeginn Sandra Keller an, deine Abteilungsleiterin. Eine Nachricht in Teams reicht nicht, weil wir die Schicht sonst nicht rechtzeitig umplanen können. Ab dem dritten Krankheitstag brauchen wir ein Arztzeugnis.

**Text · Ferien planen**

> Im Detailhandel sind November und Dezember die wichtigsten Monate. Deshalb gilt vom 1. November bis 31. Dezember eine Feriensperre. Ausnahmen sind nur mit Zustimmung von Sandra Keller möglich. Deine Ferienwünsche für das nächste Jahr gibst du bis Ende Januar ein, damit das Team gemeinsam planen kann.

**Checkliste · In deiner ersten Woche**

- [ ] Telefonnummer von Sandra Keller (Abteilungsleiterin) im Handy speichern
- [ ] Ferienwünsche für die nächsten Monate mit Sandra Keller besprechen

**Kontakt** · Petra Zimmermann · HR, Personalabteilung · *Fragen zu Lohn, Ferienguthaben und Absenzen*

**Quellen:** NVK-KB-54 Krankheit · NVK-KB-53 Ferien · NVK-KB Weitere Absenzen (**abgleichen**) · Eingabefrist Ende Januar: **neu**

### Modul: Sonstige Reglemente

| | |
|---|---|
| **Kategorie** | Organisation & Administration |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Alle |
| **Ziel** | Du kennst die Regeln, die im Alltag am häufigsten Fragen auslösen. |

**Text · Handy auf der Fläche**

> Dein privates Handy bleibt während der Arbeit auf der Fläche in der Tasche. Ausnahmen sind dienstliche Zwecke, zum Beispiel die Zwei-Faktor-Anmeldung. In der Pause darfst du es natürlich nutzen.

**Text · Kleidung**

> Du bekommst am ersten Tag dein Nordvik-Shirt. Dazu trägst du eine dunkle Hose und bequeme, geschlossene Schuhe. Die Regeln zur Kleidung werden gerade überarbeitet. Bei Fragen, zum Beispiel zu kurzen Hosen im Sommer, frag Sandra Keller, deine Abteilungsleiterin.

**Text · Probezeit und Vertrag**

> Wie lange deine Probezeit dauert, steht in deinem Arbeitsvertrag. In dieser Zeit gelten kürzere Kündigungsfristen. Fragen zum Vertrag beantwortet Petra Zimmermann aus der Personalabteilung.

**Link** · Alle Reglemente in Nordnet

**Kontakt** · Petra Zimmermann · HR, Personalabteilung · *Fragen zu Vertrag und Reglementen*

**Quellen:** NVK-KB Handynutzung, NVK-KB Probezeit (**abgleichen**) · NVK-KB-56 Dresscode ist «In Überarbeitung» (Testfrage T24): Text verweist deshalb bewusst an Sandra · Shirt und Hose: **neu**, nach der Überarbeitung des Artikels prüfen

### Modul: Mitarbeiterrabatt

➕ *Ergänzung: typische Wiederholungsfrage ([06](theorie/06-onboarding-kategorien.md)).*

| | |
|---|---|
| **Kategorie** | Organisation & Administration |
| **Zeitpunkt** | Monat 1 |
| **Für wen** | Alle |
| **Ziel** | Du weisst, welchen Rabatt du als Mitarbeiter:in bekommst. |

**Text · Dein Rabatt**

> Auf Planungsaufträge wie Küchen oder Schranksysteme bekommst du 10 % Rabatt, höchstens CHF 3'000 pro Jahr. Der Rabatt lässt sich nicht mit Aktionen kombinieren. Du zeigst dafür an der Kasse deinen Badge.

**Kontakt** · Petra Zimmermann · HR, Personalabteilung · *Fragen zum Mitarbeiterrabatt*

**Quellen:** NVK-KB-55 Mitarbeiterrabatt (Testfrage T26) · Badge an der Kasse: **neu**

---

## 6 · ➕ Entwicklung & Feedback

### Modul: Check-in-Gespräche

➕ *Ergänzung: IKEA arbeitet mit 30/60/90-Gesprächen, 70 % der Neuen entscheiden im ersten Monat, ob die Stelle passt ([05](theorie/05-ikea-als-vorbild.md), [01](theorie/01-onboarding-im-detailhandel.md)).*

| | |
|---|---|
| **Kategorie** | Entwicklung & Feedback |
| **Zeitpunkt** | Woche 1 |
| **Für wen** | Person |
| **Ziel** | Du weisst, wann du mit Sandra über deinen Start sprichst, und kannst dich darauf vorbereiten. |

**Text · Drei feste Gespräche**

> Sandra Keller, deine Abteilungsleiterin, nimmt sich in deinen ersten Monaten dreimal je 30 Minuten Zeit für dich: am Ende der ersten Woche, nach dem ersten Monat und vor dem Ende deiner Probezeit. Es geht darum, wie es dir geht, was gut läuft und wo du noch Unterstützung brauchst. Es ist keine Prüfung.

**Text · So bereitest du dich vor**

> Überleg dir vor jedem Gespräch drei Fragen: Was hat mir geholfen? Wo war ich unsicher? Was möchte ich als Nächstes lernen? Sag auch, wenn dir etwas am Onboarding gefehlt hat. So wird es für die nächste neue Person besser.

**Checkliste**

- [ ] Termin für das Gespräch Ende Woche 1 mit Sandra Keller abmachen
- [ ] Deine drei Fragen notieren

**Kontakt** · Sandra Keller · Abteilungsleiterin Verkauf Küche & Bad · *Check-in-Gespräche*

**Quellen:** **neu** (Muster aus der Research, in Notion ergänzen)

### Modul: Weiterbildung

➕ *Ergänzung: Fehlende Entwicklungsperspektive ist ein häufiger Kündigungsgrund im Detailhandel ([06](theorie/06-onboarding-kategorien.md)).*

| | |
|---|---|
| **Kategorie** | Entwicklung & Feedback |
| **Zeitpunkt** | Monat 1 |
| **Für wen** | Alle |
| **Ziel** | Du weisst, wie es nach dem Onboarding für dich weitergehen kann. |

**Text · Nach dem Onboarding**

> Wenn du sicher berätst, hört das Lernen nicht auf. In der Küchenplanung kannst du dich zum Beispiel auf Bäder oder auf komplexe Planungen mit Spezialgeräten vertiefen, oder später selbst Key User oder Buddy werden. Wer Freude an Führung hat, kann sich für die Weiterbildung zur Teamleitung melden.

**Text · Wie du dich meldest**

> Sprich deine Wünsche im Check-in-Gespräch nach dem ersten Monat an. Sandra Keller, deine Abteilungsleiterin, schaut mit dir, was passt und wann.

**Kontakt** · Sandra Keller · Abteilungsleiterin Verkauf Küche & Bad · *Weiterbildung und nächste Schritte*

**Quellen:** **neu** (Weiterbildungswege in Notion ergänzen) · Muster interne Fachakademie aus [05](theorie/05-ikea-als-vorbild.md)

---

## Offene Punkte

- **Inhalte mit «abgleichen»** mit den Notion-Artikeln vergleichen. Die Notion-Wissensbasis habe ich nicht direkt gelesen, nur die Fakten aus [knowledge-base.md](../knowledge-base.md) und [kb-testszenarien.md](../testing/kb-testszenarien.md).
- **Inhalte mit «neu»** in Notion ergänzen, sonst kennen die Agenten sie nicht. Das betrifft vor allem Check-in-Gespräche, Weiterbildung, Kundenweg im Haus, Ablauf Zeiterfassung, Schichtplan und Kleidung.
- **Platzhalter für Zürich-Nord** eintragen: Uhrzeit und Treffpunkt am ersten Tag, Sammelplatz, Hausnotruf-Nummer.
- **Fehlende Personen in Sanity:** Abteilungsleitung Markthalle, ein Buddy für Luca, eventuell Beat Schmid und Thomas Graf.
- **Werte:** Die fünf Werte im Modul «Werte und Kultur» sind ein Vorschlag. Falls Notion andere Werte nennt, gelten diese.
