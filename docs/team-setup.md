# Team-Setup: Onboarding Hub lokal einrichten

Diese Anleitung richtet sich an alle im Team, auch ohne Vorkenntnisse in Git, GitHub oder Terminal. Du brauchst nur die **Claude Desktop App** mit Claude Pro und deinen **GitHub-Account**. Alles Technische erledigt Claude Code für dich.

Dauer: ca. 10–15 Minuten.

---

## Schritt 1: Ordner anlegen

Lege auf deinem Gerät an einem Ort deiner Wahl einen **leeren Ordner** an, in dem du künftig arbeitest, zum Beispiel `Dokumente/AI-Bootcamp/Onboarding-Hub`.

> Wichtig: Der Ordner muss leer sein.

## Schritt 2: Neue Umgebung in Claude Code erstellen

1. Öffne die **Claude Desktop App** und wechsle in den Tab **Code**.
2. Erstelle eine **neue Sitzung** und wähle den Ordner aus Schritt 1 als Arbeitsordner.
3. Benenne die Sitzung **Onboarding Hub**.
4. Wenn Claude nach Berechtigungen fragt, erlaube den Zugriff auf diesen Ordner.

## Schritt 3: Repository holen (Startprompt)

Kopiere den folgenden Prompt und sende ihn in den Chat:

````text
Hallo Claude! Ich bin Teil eines Teams, das im Rahmen eines AI Bootcamps eine Webapp entwickelt. Ich kenne mich mit Git, GitHub und dem Terminal nicht aus. Bitte erkläre mir jeden Schritt kurz und in einfachem Deutsch.

Aufgabe: Hole das Projekt-Repository in den aktuellen, leeren Arbeitsordner.
Repository (HTTPS): https://github.com/mike-debastiani/onboarding-hub-c.git

Gehe so vor:
1. Prüfe, ob Git installiert ist (`git --version`). Falls nicht, erkläre mir kurz, was Git ist, und installiere es für mein Betriebssystem (Mac: Xcode Command Line Tools; Windows: Git for Windows, z. B. via winget). Sage mir Bescheid, falls ich etwas bestätigen muss (z. B. ein Installationsfenster).
2. Prüfe, dass der aktuelle Ordner leer ist. Wenn nicht, stoppe und frage mich.
3. Klone das Repository direkt in den aktuellen Ordner (`git clone <URL> .`), sodass die Projektdateien direkt hier liegen und nicht in einem Unterordner.
4. Prüfe, ob es geklappt hat: Zeige mir den Branch (`git branch --show-current`), den letzten Commit (`git log --oneline -3`) und die Dateiliste des Ordners.
5. Gib mir zum Schluss eine klare Erfolgsmeldung im Format:
   ✅ Git installiert (Version …)
   ✅ Repository geklont (Branch …, letzter Commit …)
   ✅ Dateien im Ordner vorhanden
   Falls etwas schiefging, erkläre mir verständlich, was das Problem ist und was wir tun können.

Ändere noch nichts am Projekt und mache keine Commits oder Pushes.
````

**So erkennst du den Erfolg:** Claude meldet ✅ bei allen drei Punkten und im Ordner liegen `package.json`, `frontend/`, `studio/` und `docs/`.

## Schritt 4: Programme prüfen und Projekt starten (Folgeprompt)

Kopiere den nächsten Prompt und sende ihn in **denselben Chat**:

````text
Super, das Repository ist da. Jetzt möchte ich die Webapp lokal auf meinem Rechner starten. Ich kenne mich technisch nicht aus, erkläre bitte jeden Schritt kurz und einfach.

1. Lies `package.json` und `CLAUDE.md`, um zu verstehen, was das Projekt braucht (Next.js, welche Node-Version, welcher Paketmanager).
2. Prüfe, ob folgendes installiert ist, und zeige mir die Versionen:
   - Git (`git --version`)
   - Node.js (`node --version`). Sanity Studio braucht mindestens Node 22.12, empfohlen ist die aktuelle LTS-Version.
   - npm (`npm --version`)
3. Fehlt etwas oder ist es zu alt, installiere es für mein Betriebssystem (Mac: Homebrew oder der offizielle Installer von nodejs.org; Windows: winget oder der offizielle Installer). Sage mir vorher kurz, was du installierst, und warne mich, falls ich ein Passwort eingeben oder ein Fenster bestätigen muss. Falls nach der Installation ein Neustart des Terminals oder der App nötig ist, sage es mir.
4. Installiere die Projekt-Abhängigkeiten mit `npm install` im Root-Ordner (das Repo ist ein Monorepo mit `frontend/` und `studio/`). Kopiere danach `frontend/.env.example` nach `frontend/.env.local` und `studio/.env.example` nach `studio/.env`. Die geheimen Werte gibt es bei Mike, nie per Chat. Nötig sind die Sanity-Werte und die drei Clerk-Variablen `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` und `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`.
5. Starte den Entwicklungsserver mit `npm run dev` (im Hintergrund) und prüfe, dass er läuft.
6. Öffne die App im Browser unter http://localhost:3000 bzw. sage mir genau, welche Adresse ich öffnen soll.
7. Gib mir zum Schluss eine Erfolgsmeldung im Format:
   ✅ Git (Version …)
   ✅ Node.js (Version …)
   ✅ npm (Version …)
   ✅ Abhängigkeiten installiert
   ✅ App läuft unter http://localhost:3000
   Falls etwas schiefging, erkläre mir verständlich, was das Problem ist, und löse es mit mir zusammen.

Ändere keinen Code im Projekt und mache keine Commits oder Pushes.
````

**So erkennst du den Erfolg:** Du siehst im Browser unter `http://localhost:3000` die Next.js-Startseite.

---

## Login in der Webapp testen

Die Webapp zeigt Onboardings nur nach dem Login (Clerk, siehe ENT-18 und ENT-23). Für Tests gibt es fiktive Konten in der Clerk-Testumgebung:

| Konto | Sieht |
|---|---|
| `luca.meier+clerk_test@nordvik.example.com` | «Verkaufsberater:in Küche & Bad», «Willkommen bei Nordvik» |
| `lea.brunner+clerk_test@nordvik.example.com` | «Verkaufsberater:in Wohnen», «Willkommen bei Nordvik», «Persönliche Einarbeitung Lea» |
| `unbekannt+clerk_test@nordvik.example.com` | nichts, Hinweis «kein Onboarding hinterlegt» |

1. `http://localhost:3000` öffnen, E-Mail eingeben, «Fortsetzen».
2. Als Code **424242** eingeben. Es wird kein Mail verschickt.
3. Abmelden oben rechts.

Neue Konten legt Mike in Clerk an, eine Registrierung gibt es nicht. Abgehakter Fortschritt hängt am Clerk-Konto und lässt sich unter `/profil` löschen.

**Drafts lokal ansehen (ENT-28):** Die Beispiel-Onboardings aus Sanity liegen oft erst als Draft vor. Mit `SANITY_LOCAL_DRAFTS=1 npm run dev --workspace frontend` zeigt die lokale App auch Drafts, sonst nur Publiziertes. Das wirkt nur lokal mit `next dev`, nie auf Vercel. Mit Drafts sieht Luca zusätzlich «Deine ersten 90 Tage: Verkauf Küche & Bad», «Luca: Dein Plan für den KI-Planungsassistenten», «Nordvik-Grundlagen» und den «Einführungstag für Neue im Dezember». Nach zu vielen falschen Codes sperrt Clerk das Konto für 60 Minuten.

## Hinweise

- **Server beenden/neu starten:** Sage Claude einfach „Stoppe den Server" bzw. „Starte die App neu".
- **Probleme?** Kopiere die Fehlermeldung in den Chat und frage Claude, was zu tun ist.
- **Änderungen teilen:** Das Hochladen deiner Änderungen zu GitHub besprechen wir gemeinsam im Team, bevor ihr damit startet.

---

## Schritt 5: Setup-Status eintragen

Wenn die App bei dir läuft, trägst du das auf der Seite `/setup-status` ein (nach dem Login, siehe oben). Ersetze im Prompt unten `DEINNAME` durch `pia` bzw. `nithusha` (kleingeschrieben, passend zu deiner Datei in `frontend/src/data/setup-status/`).

````text
Mein Setup hat geklappt. Bitte trage das für mich auf der Seite Setup-Status ein. Ich kenne mich mit Git nicht aus, erkläre bitte kurz jeden Schritt.

Meine Datei: `frontend/src/data/setup-status/DEINNAME.json`

1. Hole zuerst den neuesten Stand: `git pull --rebase`.
2. Setze in meiner Datei `"done": true` und `"completedAt"` auf das heutige Datum im Format JJJJ-MM-TT. Ändere ausschliesslich diese Datei, sonst nichts.
3. Erstelle einen Commit mit einer englischen Message nach Conventional Commits, z. B. `chore: mark setup as completed for <Name>`, mit kurzem Body.
4. Pushe auf `main` (`git push`). Falls der Push wegen fehlender Anmeldung scheitert: Installiere die GitHub CLI (`gh`), starte `gh auth login` (GitHub.com, HTTPS, Login über den Browser), führe mich durch die Anmeldung mit meinem GitHub-Account und versuche den Push erneut. Falls der Push abgelehnt wird, weil es neuere Änderungen gibt, mache `git pull --rebase` und pushe nochmals.
5. Bestätige mir am Ende:
   ✅ Datei angepasst
   ✅ Commit erstellt (Hash …)
   ✅ Push erfolgreich
   Und erkläre mir, dass mein Name nach dem Neuladen von http://localhost:3000/setup-status mit ✅ erscheint.
````
