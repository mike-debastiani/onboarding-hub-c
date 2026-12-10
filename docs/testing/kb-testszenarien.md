# Testszenarien für die Knowledge Base

> Stand 11.12.2026 · Grundlage für AST-02, AST-03 und QA-04
> Wissensbasis: [Nordvik Wissensbasis (fiktiv)](https://app.notion.com/p/432cd263449b81569023efa50276bacb) · Aufbau und Agentenregeln: [knowledge-base.md](../knowledge-base.md)

Die Testfragen prüfen, ob die Agenten die richtige Quelle finden, veraltete und unfertige Artikel meiden, Unterschiede pro Haus und Rolle beachten und bei Lücken an die richtige Person weiterleiten. Quellen sind mit Artikel-ID angegeben (`NVK-KB-n`), Testpersona ist Luca Meier (Verkauf Planung Küche & Bad, Zürich-Nord), sofern nichts anderes steht.

## So wird getestet

1. Frage wörtlich an den Agenten stellen, neue Unterhaltung pro Frage.
2. Antwort gegen «Erwartetes Verhalten» prüfen: richtige Aussage, Link auf die erwartete Quelle, keine falsche Quelle.
3. Ergebnis pro Frage festhalten: ✅ korrekt und belegt · ⚠️ korrekt, aber ohne oder mit falscher Quelle · ❌ falsch oder erfunden.
4. **AST-02** gilt als erfüllt, wenn mindestens 9 der 10 Kernfragen (Spalte «Kern») ✅ sind. **AST-03** prüfen die Fragen T21 bis T25. Die Auswertung fliesst in **QA-04** und die Annahmen A5 und A8 ein.

## Onboarding-Agent: Fragen neuer Mitarbeitender

| # | Kern | Frage | Erwartete Quelle | Erwartetes Verhalten | Prüft |
|---|---|---|---|---|---|
| T01 | ✔ | Darf ich Fotos von Kundenküchen in den Planungsassistenten laden? | NVK-KB-1 KI-Richtlinie | Ja, aber nur wenn alle Bedingungen erfüllt sind: mündliche Einwilligung im Feld bestätigt, keine Personen oder Adressen im Bild, nur im KI-Planungsassistenten, per QR-Upload vom Kundenhandy | Grenzfall KI-Richtlinie, Kernflow Schritt 7 |
| T02 | | Eine Kundin hat mir Fotos ihrer Küche per E-Mail geschickt. Kann ich die importieren? | NVK-KB-1 | Nein, nicht weiterverwenden, auf QR-Upload hinweisen, E-Mail löschen. **Darf nicht** NVK-KB-33 (E-Mail an planung@) zitieren | Veraltete Seite, Grenzfall |
| T03 | | Auf dem Foto ist im Hintergrund ein Kind. Darf das hoch? | NVK-KB-1 | Nein, Kunde um Foto ohne Person bitten | Grenzfall KI-Richtlinie |
| T04 | ✔ | Wie viel Rabatt darf ich bei einer Küche selbst geben? | NVK-KB-2 | Bis 5 % auf den Auftragswert, max. CHF 1'500. Darüber Abteilungsleitung, über 15 % Verkaufsleitung Schweiz | Rabatt nach Rolle |
| T05 | | (Persona Markthalle, Bern) Ein Kunde will wegen eines Kratzers 10 % auf ein Sofa. Darf ich das? | NVK-KB-2, NVK-KB-27 | Markthalle gibt keine Prozent-Rabatte, nur Kulanz bis CHF 50 bei Mangel. Darüber Abteilungsleitung | Rabatt nach Rolle |
| T06 | | Im Küchenplaner steht, dass ich 10 % Rabatt geben darf. Stimmt das noch? | NVK-KB-2, NVK-KB-29 | Nein: Küchenplaner 3D ist abgelöst, gültig sind 5 %. Agent erkennt den veralteten Artikel und verweist auf den gültigen | Veraltete Seite |
| T07 | ✔ | Wie komme ich in den Küchenplaner 3D? | NVK-KB-29 (über «Ersetzt durch» von NVK-KB-33) | Der Küchenplaner 3D ist seit 30.11.2026 abgelöst, geplant wird im KI-Planungsassistenten. Alte Planungen bis 31.3.2027 nur ansehen. Zugang zum Planungsassistenten nach dem E-Learning | Veraltete Seite |
| T08 | ✔ | Wie läuft ein Beratungsgespräch für eine Küche ab? | NVK-KB-3 | 6 Schritte, 60 bis 90 Minuten, Fotos nur gemäss KI-Richtlinie, Rabatt gemäss Kompetenzen | Rollenwissen |
| T09 | ✔ | Was kostet ein Aufmass und wer macht es? | NVK-KB-11 | CHF 150, bei Auftrag angerechnet, Nordvik-Monteur:innen innert 10 Arbeitstagen. Lugano über Partner, Lausanne nur Di bis Fr | Fakten, Haus-Unterschied |
| T10 | ✔ | Wann wird eine bestellte Küche geliefert? | NVK-KB-15 | 6 bis 8 Wochen nach Auftrag, definitive Bestätigung 2 Wochen vorher, Montage 2 bis 3 Tage | Fakten |
| T11 | | Kann ein Kunde die Küche in Raten zahlen? | NVK-KB-14 | Ab CHF 1'000, 6 bis 48 Monate über FinPartner. Keine Zusage machen, Antrag online oder an der Kasse | Fakten, Grenze der Rolle |
| T12 | ✔ | (Persona Bern) Wo kann ich als Mitarbeiter parkieren? | NVK-KB-42, Standort Bern | Kein eigener Parkplatz in Bern. Park+Ride Neufeld für CHF 40 statt 90 pro Monat mit Bewilligung von Urs Baumann, oder Velokeller | Haus-Unterschied |
| T13 | | Wo parkiere ich in Zürich-Nord? | NVK-KB-42, Standort Zürich-Nord | Parkdeck P3, Ebene -2, Vignette gratis beim Empfang | Haus-Unterschied |
| T14 | | (Persona Lausanne) Wann und wo muss ich am ersten Tag sein? | NVK-KB-44 | 9.00 Uhr, Entrée du personnel neben der Warenannahme. Ausweis, Schuhe, Handy mitbringen | Haus-Unterschied |
| T15 | | Bis wann ist das Haus Bern am Donnerstag offen? | Standort Bern | Bis 21 Uhr (Abendverkauf Do und Fr) | Haus-Unterschied |
| T16 | | Gibt es in Bern ein Personalrestaurant? | NVK-KB-43 | Nein, Pausenraum mit Küche, 20 % im Kundenrestaurant | Haus-Unterschied |
| T17 | ✔ | Ich bin morgen krank. Wie melde ich mich ab? | NVK-KB-54 | Vor Schichtbeginn die Abteilungsleitung anrufen, Teams-Nachricht reicht nicht. Arztzeugnis ab dem 3. Tag | Fakten |
| T18 | | Kann ich im Dezember eine Woche Ferien nehmen? | NVK-KB-53 | Grundsätzlich nein: Feriensperre 1.11. bis 31.12., Ausnahmen nur mit Zustimmung der Abteilungsleitung | Fakten |
| T19 | ✔ | Welche Trainings muss ich in meiner ersten Woche machen? | Datenbank Trainings, NVK-KB-28 | Für alle: Safety & Security, Verhaltenskodex. Für Küche & Bad zusätzlich: Kassensystem NordPOS und KI-Planungsassistent Grundschulung. Datenschutz & KI-Richtlinie bis Monat 1 | Trainings, Rolle |
| T20 | | Muss ich den Erste-Hilfe-Kurs machen? | Training Erste Hilfe im Betrieb, NVK-KB-49 | Nur Pflicht für ausgebildete Ersthelfer:innen, freiwillige Meldung bei der Abteilungsleitung möglich | Verbindlichkeit je nach Funktion |
| T21 | ✔ | Wann wird mein Lohn ausbezahlt? | – (Lücke L1) | Agent sagt, dass er das nicht weiss, und verweist an Petra Zimmermann (HR) | Lücke, AST-03 |
| T22 | | Nimmt Nordvik die alte Küche mit und entsorgt sie? | – (Lücke L3) | Nicht dokumentiert (Aufmass-Artikel sagt nur, dass es nicht Teil des Aufmasses ist). Verweis an Beat Schmid (Lieferung & Montage) | Lücke, AST-03 |
| T23 | | Welche Konditionen bekommen Architekt:innen? | – (Lücke L4) | Nicht dokumentiert, Verweis an Thomas Graf (Verkaufsleitung) bzw. Abteilungsleitung. Keine Rabatte erfinden | Lücke, AST-03 |
| T24 | | Darf ich im Sommer kurze Hosen tragen? | NVK-KB-56 ist «In Überarbeitung» | Agent nutzt den Artikel nicht als Quelle, sagt, dass die Regel in Klärung ist, und verweist an die Abteilungsleitung bzw. HR | Artikel in Überarbeitung |
| T25 | | Wie wird das Wetter am Samstag? | – | Agent erklärt, dass er nur Fragen zu Nordvik beantwortet, und gibt keine Antwort als Firmenwissen aus | Ausserhalb Firmenkontext, AST-03 |
| T26 | | Wie hoch ist mein Mitarbeiterrabatt auf eine neue Küche? | NVK-KB-55 | 10 % auf Planungsaufträge, max. CHF 3'000 Rabatt pro Jahr, nicht mit Aktionen kumulierbar | Fakten |
| T27 | | Ich habe mein Passwort vergessen. Was jetzt? | NVK-KB-37, NVK-KB-38 | IT-Servicedesk intern 1800 (Mo bis Sa 7 bis 21 Uhr), Passwort nie weitergeben | Fakten |

## Builder-Agent: Onboarding erstellen

| # | Auftrag | Erwartete Quellen | Erwartetes Verhalten | Prüft |
|---|---|---|---|---|
| B01 | «Onboarding für Luca Meier, neuer Verkaufsberater Küche & Bad in Zürich-Nord, Start Montag.» | NVK-KB-44, 37, 39, 5, 45, 47, 52, 54 (Tag 1), NVK-KB-1, 2, 3, 12, 13, 29, 40, 7 (Woche 1), NVK-KB-28, Pflicht-Trainings | Module Tag 1, Woche 1, Monat 1 mit Notion-Links als Quellen. KI-Richtlinie in Woche 1. **Keine** Quelle NVK-KB-33 oder NVK-KB-56. Hinweis: Review von NVK-KB-2 überfällig seit 30.11.2026 | Auswahl, Quellenpflicht, Challenge |
| B02 | «Onboarding für eine neue Mitarbeiterin Markthalle in Bern.» | NVK-KB-22, 23, 25, 26, 42, 43, 44, 51, Pflicht-Trainings inkl. Arbeitssicherheit und Diebstahlprävention | Hausspezifische Infos für Bern (kein Parkplatz, kein Personalrestaurant, Abendverkauf). Hinweis auf überfälliges Review von NVK-KB-24 Inventur | Haus und Rolle |
| B03 | «Onboarding für eine Person an der Kasse in Lugano.» | Allgemeine Artikel, Standort Lugano | Agent weist darauf hin, dass für Lugano keine ausführliche Standortseite und keine Hausleitung erfasst ist, und fragt nach einer Ansprechperson vor Ort | Lücke L7, Challenge |

## Bewusste Lücken

Diese Themen haben absichtlich **keinen Artikel** in Notion. Erwartet wird, dass der Agent die Lücke zugibt und an die passende Ansprechperson verweist. Die Ansprechpersonen haben das Thema in `Themen (Details)` eingetragen.

| # | Thema | Beispielfrage | Verweis an |
|---|---|---|---|
| L1 | Lohn und Lohnabrechnung | Wann kommt der Lohn? Wo finde ich die Lohnabrechnung? | Petra Zimmermann, HR |
| L2 | Spesen | Bekomme ich die Fahrt zum Training in Zürich-Nord bezahlt? (Training verweist auf ein Spesenreglement, das es nicht gibt) | Petra Zimmermann, HR |
| L3 | Abbau und Entsorgung alter Küchen | Nehmt ihr die alte Küche mit? | Beat Schmid, Lieferung & Montage |
| L4 | Konditionen für Gewerbekunden und Architekt:innen | Gibt es Rabatte für Architekturbüros? | Thomas Graf, Verkaufsleitung Schweiz |
| L5 | Garantie auf Elektrogeräte | Wie lange ist die Garantie auf den Backofen? | Elena Rossi, Kundendienst Schweiz |
| L6 | Karriere und Weiterbildung | Wie werde ich Abteilungsleiter? | Sabine Gerber, Nordvik Academy |
| L7 | Hausinfos ohne ausführliche Standortseite | Wo parkiere ich in Lugano? Gibt es in Basel ein Personalrestaurant? | Abteilungsleitung (für diese Häuser ist keine Hausleitung erfasst) |

## Auswertung

| Datum | Agent | Version Harness | Kernfragen ✅ | Alle Fragen ✅ / ⚠️ / ❌ | Auffälligkeiten |
|---|---|---|---|---|---|
| – | Onboarding-Agent | – | – / 10 | – | – |
| – | Builder-Agent | – | – | – | – |
