# Entscheidungslog

> Stand 11.12.2026 · Getroffene Entscheidungen mit Begründung. Offene Entscheidungen stehen in [05-roadmap-und-offene-punkte.md](05-roadmap-und-offene-punkte.md#offene-entscheidungen).

Jede Entscheidung hat eine feste ID (`ENT-xx`), die nie wiederverwendet wird. Ändert sich eine Entscheidung, bekommt sie eine neue ID, und die alte wird auf «Ersetzt durch ENT-yy» gesetzt. Hypothesen sind mit (H) markiert, Belege mit (E).

## Übersicht

| ID | Entscheidung | Bereich | Datum | Status | Bezug |
|---|---|---|---|---|---|
| ENT-01 | Monorepo mit npm workspaces `frontend/` und `studio/` | Repo | 10.12.2026 | gilt | CMS-01, CMS-02 |
| ENT-02 | Sanity Studio eingebettet unter `/studio` | CMS | 10.12.2026 | gilt | CMS-02, offene Entscheidung 3 |
| ENT-03 | `sanity@6.28` statt Version 7 | CMS | 10.12.2026 | gilt, überprüfen | – |
| ENT-04 | Eigene Sanity-Organisation und eigenes Projekt | CMS | 10.12.2026 | gilt | SEC-09 |
| ENT-05 | Dataset `production` privat, Lesen nur serverseitig mit Viewer-Token | Security | 10.12.2026 | gilt | SEC-05, SEC-09 |
| ENT-06 | CORS nur für eigene Domains, keine Wildcard für Previews | Security | 10.12.2026 | gilt | SEC-09 |
| ENT-07 | Schema-Namen und feste Werte weichen vom Entwurf ab | Datenmodell | 10.12.2026 | gilt | CMS-01 |
| ENT-08 | Vorlagen werden kopiert, nicht referenziert | Datenmodell | 10.12.2026 | gilt (H) | BLD-08 |
| ENT-09 | Caching mit `'use cache'` und Tag `onboarding` | Webapp | 10.12.2026 | gilt | CMS-05 |
| ENT-10 | Webhook mit Signaturprüfung und Rate-Limit | Security | 10.12.2026 | gilt | CMS-05, SEC-07 |
| ENT-11 | Nur ein Webhook für Production, keiner für Previews | Betrieb | 11.12.2026 | gilt | CMS-05 |
| ENT-12 | Keine Onboardings in Production ohne Login | Security | 10.12.2026 | erledigt mit ENT-18, `/sanity-test` entfernt | SEC-02, SEC-09 |
| ENT-13 | Fiktive Seed-Daten im Repo, Import durch einen Menschen | Daten | 10.12.2026 | gilt | PRI-02, KB-01 |
| ENT-14 | Sanity MCP projektweit in `.mcp.json` | Agent | 10.12.2026 | gilt | BLD-01, BLD-07 |
| ENT-15 | Der Agent legt Onboardings nur als Draft an, ein Mensch publiziert | Agent | 10.12.2026 | gilt, bestätigt | CMS-05, BLD-07 |
| ENT-16 | Umgang mit Secrets: nur Variablennamen teilen, Werte als «Sensitive» | Security | 10.12.2026 | gilt | SEC-05 |
| ENT-17 | Git-Workflow: Feature-Branch, Commits mit Requirement-IDs, Merge-Commit | Prozess | 10.12.2026 | gilt | VER-01 |
| ENT-18 | Auth-Provider Clerk, Login mit E-Mail und Passwort, keine Registrierung | Security | 11.12.2026 | gilt | APP-01, SEC-01, SEC-03, Entscheidung 1 |
| ENT-19 | Zuordnung Login → Person über verifizierte Haupt-E-Mail | Security | 11.12.2026 | gilt | APP-01, SEC-02 |
| ENT-20 | Sichtbarkeit in der Query, Cache pro Person und Rolle | Security | 11.12.2026 | gilt | SEC-02, CMS-05 |
| ENT-21 | Knowledge Base: vier Notion-Datenbanken, Wiki-Seiten mit gefilterten Ansichten | Wissensbasis | 11.12.2026 | gilt | KB-01, KB-02, KB-04 bis KB-06, Entscheidung 7 |
| ENT-22 | Knowledge Base als private Seite bis zur Freigabe | Wissensbasis | 11.12.2026 | gilt, vorläufig | AST-04, Sicherheitsregeln 5 und 6 |
| ENT-23 | Login per E-Mail-Code statt Passwort, Testdomain `nordvik.example.com` | Security | 11.12.2026 | gilt, ändert ENT-18 und ENT-13 | APP-01, PRI-02 |
| ENT-24 | Echter HTTP-404 über Vorprüfung im Proxy, E-Mail als Session-Claim | Security | 11.12.2026 | gilt | SEC-02 |
| ENT-25 | Neun neue Blocktypen, Zeitbezug als relativer Tag | Datenmodell | 11.12.2026 | gilt | CMS-09, CMS-08 |
| ENT-26 | Fortschritt in Clerk `privateMetadata`, nur serverseitig, nur Item-IDs | Security | 11.12.2026 | gilt, erledigt Entscheidung 4 | APP-13, PRI-01, FUT-01 |
| ENT-27 | Gestaltung angelehnt an eine Framer-Vorlage, eigene Tokens | Webapp | 11.12.2026 | gilt | UX-04, A11Y-01 bis A11Y-03 |
| ENT-28 | Lokale Draft-Vorschau nur mit `SANITY_LOCAL_DRAFTS=1` in `next dev` | Webapp | 11.12.2026 | gilt | CMS-05, SEC-02 |
| ENT-29 | Videos werden verlinkt, nicht eingebettet, mit Transkript | Webapp | 11.12.2026 | gilt | CMS-09, PRI-01, A11Y-01 |
| ENT-30 | Logo von Pia in Webapp und Studio, Wortmarke als Text in Nunito Sans | Webapp | 11.12.2026 | gilt | UX-05, A11Y-03 |
| ENT-31 | Design-System als verbindliche Styling-Guidelines, Abweichungen nur mit Hinweis | Webapp | 11.12.2026 | gilt | UX-01, A11Y-03, ENT-27 |
| ENT-32 | Hell und Dunkel mit Umschalter, Farben als CSS-Variablen | Webapp | 11.12.2026 | gilt, ändert ENT-27 und ENT-31 | UX-06, A11Y-03 |
| ENT-33 | Abschnittsnavigation im Onboarding vertikal links mit Scrollspy | Webapp | 11.12.2026 | gilt, ergänzt ENT-31 | UX-07, APP-04, A11Y-02 |

## Repo und Werkzeuge

### ENT-01 · Monorepo mit `frontend/` und `studio/`

- **Kontext:** Die Next.js-App lag im Root. Das Sanity-Schema und die Studio-Konfiguration brauchen einen eigenen, klar erkennbaren Ort.
- **Entscheid:** npm workspaces mit zwei Paketen. `frontend/` enthält die Webapp (`@onboarding-hub/frontend`), `studio/` Konfiguration, Schema, Studio-Komponenten und Seed-Daten (`@onboarding-hub/studio`). Die Webapp importiert die Studio-Konfiguration als Paket und führt es als Abhängigkeit.
- **Begründung:** So trennt auch die offizielle Next.js-Vorlage von Sanity. Das Schema liegt an einer Stelle, die der Builder-Agent später findet. Aus `studio/` laufen Schema-Deploy, TypeGen und Seed-Import.
- **Konsequenzen:**
  - Vercel: Root Directory `frontend`, «Include files outside the root directory» aktiv
  - `npm install` und `npm run dev` im Root, weitere Skripte: `studio`, `schema:deploy`, `typegen`, `seed:import`
  - `next.config.ts` kompiliert das Studio-Paket mit (`transpilePackages`)
  - `.gitignore`-Regeln gelten auch in Unterordnern

### ENT-03 · `sanity@6.28` statt Version 7

- **Kontext:** Sanity 7.0.0 erschien am 08.12.2026 und verlangt Node ab 22.21. Lokal läuft Node 22.14.
- **Entscheid:** `sanity@6.28` und `@sanity/vision@6.28`, dazu `next-sanity@13.5` und `@sanity/client@8`. Mindestversion für das Team ist Node 22.12.
- **Begründung:** Version 6 wird weiter gepflegt und passt zu Next.js 16. Ein Major-Release zwei Tage nach Erscheinen ist für ein MVP in 4 Tagen ein unnötiges Risiko.
- **Konsequenzen:** Den Hinweis «Update available 6.x → 7.0.0» in der CLI ignorieren. Überprüfen, sobald alle im Team Node ab 22.21 haben.

### ENT-14 · Sanity MCP projektweit in `.mcp.json`

- **Entscheid:** Die Datei `.mcp.json` im Root bindet das Sanity MCP (`https://mcp.sanity.io`, HTTP mit OAuth) für alle ein, die das Repo in Claude Code öffnen.
- **Begründung:** Alle im Team haben denselben Zugang zum Prüfen von Schema und Inhalten. Das ist die Grundlage für den Builder-Agenten (BLD-01).
- **Konsequenzen:**
  - Jede Person meldet sich selbst per OAuth an und gibt dabei die Organisation «Onboarding Hub» frei. Ohne diese Freigabe meldet das MCP «outside this connection's organization scope» (E, 10.12.2026).
  - Für den Builder-Harness unter `agents/builder/` wird die Konfiguration später übernommen und eingeschränkt.

### ENT-17 · Git-Workflow

- Arbeit auf einem Feature-Branch, nie direkt auf `main`.
- Commit-Messages und Pull Requests nennen die Requirement-IDs.
- Grössere Umbauten bekommen einen eigenen Commit, damit sie nachvollziehbar bleiben, zum Beispiel ENT-01 in `f5854d8`.
- Gemergt wird per Merge-Commit. Danach wird der Branch gelöscht.
- Commit, Push und Merge nur nach ausdrücklichem OK der verantwortlichen Person.

## CMS und Datenmodell

### ENT-02 · Studio eingebettet unter `/studio`

- **Entscheid:** Das Studio läuft in der Webapp unter `/studio`. Eine Konfiguration (`studio/config.ts`) dient für beide Einsatzorte, eingebettet und eigenständig mit `npm run studio`.
- **Begründung:** eine Codebasis, ein Deployment, keine zweite Domain. Damit ist die offene Entscheidung 3 erledigt.
- **Konsequenzen:**
  - Zugriff nur mit Sanity-Login und Projektrechten.
  - Die Seite wird nicht indexiert (`noindex`).
  - Die Studio-Domain muss als CORS-Origin eingetragen sein (ENT-06).

### ENT-04 · Eigene Sanity-Organisation und eigenes Projekt

- **Entscheid:**
  - Organisation «Onboarding Hub» mit Projekt «Onboarding Hub» (Projekt-ID `cl7p6sq8`, nicht geheim) und Dataset `production`
  - Getrennt von privaten Sanity-Projekten
- **Begründung:** Das Team kann eingeladen werden, ohne Zugriff auf fremde Projekte zu bekommen.
- **Konsequenzen:**
  - Die neue Organisation startete mit einer 30-tägigen Testphase eines bezahlten Plans (bis etwa 09.01.2027). Danach gilt der Free-Plan.
  - Nach Ende der Testphase prüfen, ob das Dataset privat bleibt und die Limits reichen. Während der Testphase zeigt die Projektansicht 2 Datasets und 2 Webhooks als im Plan enthalten. Die Limits des Free-Plans sind noch nicht geprüft.

### ENT-07 · Schema-Namen und feste Werte

- **Entscheid:**
  - Blocktypen heissen `textBlock`, `checklistBlock`, `linkBlock` und `contactBlock`.
  - `timing` hat die festen Werte `vor-start`, `tag-1`, `woche-1`, `monat-1` und `monat-2-3`.
  - `person.role` ist Pflicht.
- **Begründung:** `text` ist ein reservierter Sanity-Typ. Feste Zeitpunkte lassen sich sortieren und verhindern, dass der Agent eigene Werte erfindet. Ohne Rolle funktioniert `audience=roles` nicht.
- **Details:** [04-datenmodell-und-zugriff.md](04-datenmodell-und-zugriff.md#sanity-schema-umgesetzt-cms-01)

### ENT-08 · Vorlagen werden kopiert, nicht referenziert

- **Kontext:** Führungskräfte wollen vordefinierte Module und Blöcke wiederverwenden (BLD-08).
- **Entscheid:**
  - Zwei Dokumenttypen, `moduleTemplate` und `blockTemplate`.
  - Beim Einfügen wird der Inhalt ins Onboarding kopiert. `basedOn` hält die Herkunft fest, `adapted` markiert Anpassungen.
  - Im Studio dient dazu der Button «Aus Vorlage einfügen». Der Agent kopiert per MCP.
- **Begründung:** BLD-08 verlangt, dass die Vorlage unverändert bleibt und Anpassungen pro Person markiert sind. Mit einer Referenz würde jede Änderung an der Vorlage still in alle Onboardings durchschlagen.
- **Hypothese (H):** Kopieren passt zu Sandras Arbeitsweise, weil jedes Onboarding auf die Person zugeschnitten wird. Das prüfen wir im ersten Test mit dem Builder-Agenten.
- **Konsequenzen:** Eine Änderung an einer Vorlage wirkt nur auf neue Onboardings. Nur publizierte Vorlagen stehen zur Auswahl.

### ENT-13 · Fiktive Seed-Daten im Repo

- **Entscheid:**
  - `studio/seed/nordvik.ndjson` enthält fiktive Rollen, Personen (`@nordvik.example.com`) sowie Modul- und Blockvorlagen.
  - Erzeugt wird die Datei durch `studio/seed/build-seed.py`.
  - Importiert wird sie mit `npm run seed:import`, und zwar nur fehlende Dokumente.
- **Begründung:** Alle im Team haben denselben Testinhalt, und ein Dataset lässt sich jederzeit neu aufsetzen. `.example` ist eine reservierte Domain, echte Adressen sind damit ausgeschlossen (PRI-02).
- **Konsequenzen:** Den Import führt ein Mensch mit eigenem Sanity-Login aus (`npx sanity login`). Ein Agent schreibt keine Stammdaten über die CLI.

## Security und Zugriff

### ENT-05 · Privates Dataset, Lesen nur serverseitig

- **Entscheid:**
  - Das Dataset `production` ist privat.
  - Die Webapp liest nur über `frontend/src/sanity/lib/server-client.ts`. Die Datei ist mit `server-only` geschützt, nutzt die Perspektive `published` und kein CDN.
  - Der Token hat die Rolle **Viewer** und läuft nicht ab.
- **Begründung:** Ohne Token gibt Sanity nichts heraus. Ein Viewer-Token kann nichts ändern oder publizieren, selbst wenn er bekannt wird.
- **Belege (E):** Eine Abfrage ohne Token liefert 0 Dokumente. Im Client-Bundle (239 Dateien) stehen weder Token noch Secret (10.12.2026).
- **Konsequenzen:** Den Token nach dem Bootcamp löschen. Wechseln lässt er sich ohne Codeänderung über die Umgebungsvariable.

### ENT-06 · CORS nur für eigene Domains

- **Entscheid:** Erlaubt sind nur `http://localhost:3000` und `https://onboarding-hub-c.vercel.app`, jeweils mit Credentials.
- **Begründung:** Eine Wildcard wie `https://onboarding-hub-c-*.vercel.app` würde auch fremde Vercel-Projekte mit passendem Namen zulassen, und das mit dem Sanity-Login der Person, die das Studio öffnet.
- **Konsequenzen:** Für einen Test des Studios auf einer Preview die konkrete Preview-URL vorübergehend eintragen und danach wieder löschen.

### ENT-10 · Webhook mit Signaturprüfung und Rate-Limit

- **Entscheid:** `POST /api/revalidate` läuft in dieser Reihenfolge ab:
  1. Rate-Limit: höchstens 10 Anfragen pro Minute und Absender, sonst 429
  2. Secret gesetzt? Sonst 500, damit nie ungeprüft revalidiert wird
  3. Signaturprüfung mit `parseBody` aus `next-sanity/webhook`, sonst 401
  4. `revalidateTag("onboarding", { expire: 0 })`
- **Einstellungen im Sanity-Webhook:**

  | Einstellung | Wert |
  |---|---|
  | Trigger | Create, Update, Delete |
  | Filter | `_type in ["onboarding", "role", "person"]` |
  | Projection | `{_type}` |
  | Drafts und Versions | aus |
  | API-Version | neueste |
  | Secret | gleich wie `SANITY_REVALIDATE_SECRET` |

- **Begründung:**
  - Die Signatur prüft auch den Inhalt der Anfrage, das ist stärker als ein Secret in der URL.
  - Nur Publizieren soll auslösen, nicht jeder Zwischenstand des Agenten.
- **Belege (E):** lokal und in Production 401 ohne Signatur und 429 ab der 11. Anfrage. Der Production-Webhook lieferte nach einem Publish 200 (10.12.2026).
- **Grenze:** Das Rate-Limit zählt im Speicher pro Server-Instanz, nicht global. Für ein globales Limit bräuchte es einen gemeinsamen Speicher oder die Vercel Firewall.

### ENT-12 · Keine Onboardings in Production ohne Login

- **Entscheid:** Die Testseite `/sanity-test` gibt in Production (`VERCEL_ENV=production`) 404 zurück. Lokal und auf Vercel-Previews, die mit dem Vercel-Login geschützt sind, ist sie sichtbar. Eine Freigabe für eine Demo-Rolle vor dem Login gibt es nicht.
- **Begründung:** Ohne Login wäre jedes Onboarding öffentlich, auch solche für eine bestimmte Person (SEC-02).
- **Konsequenzen:** Onboardings erscheinen in Production erst mit APP-01 und SEC-02. Dann wird `/sanity-test` entfernt.

### ENT-16 · Umgang mit Secrets

- In Chats, Issues und Logs werden nur **Variablennamen** genannt, nie Werte. Screenshots zeigen Secrets verdeckt.
- In Vercel sind Token und Secret für Production und Preview als **«Sensitive»** gespeichert. Development ist nicht nötig, weil lokal `frontend/.env.local` gilt.
- Lokale Werte stehen nur in `frontend/.env.local` und `studio/.env`, beide von Git ignoriert. Die Vorlagen `.env.example` enthalten keine Werte.
- Das Webhook-Secret ist ein Zufallswert (`openssl rand -base64 32` oder `-hex 32`) und an allen Stellen identisch.
- Ein Secret, das sichtbar geworden ist, wird sofort ersetzt (E: Das Vercel-Bypass-Secret wurde am 10.12.2026 ersetzt).
- Vor jedem Commit läuft ein Secret-Scan über die betroffenen Dateien.

## Betrieb und Aktualisierung

### ENT-09 · Caching mit Tag `onboarding`

- **Entscheid:** Die Ladefunktionen nutzen `'use cache'` mit `cacheTag("onboarding")` und als Absicherung `cacheLife("hours")`. `cacheComponents` ist in `next.config.ts` aktiv.
- **Begründung:**
  - Seiten bleiben schnell, und der Webhook macht nach einem Publish gezielt nur diesen Tag ungültig.
  - Geht ein Webhook verloren, lädt die Seite spätestens nach einer Stunde neu.
- **Konsequenzen:** `revalidateTag` braucht in Next.js 16 ein zweites Argument. Wir nutzen `{ expire: 0 }`, damit der nächste Aufruf garantiert frisch lädt.

### ENT-11 · Nur ein Webhook für Production

- **Entscheid:** Es gibt einen einzigen Webhook «Revalidate Webapp (Production)» auf `https://onboarding-hub-c.vercel.app/api/revalidate`. Für Previews gibt es keinen.
- **Begründung:**
  - Preview-URLs wechseln pro Branch und sind mit dem Vercel-Login geschützt. Ein Preview-Webhook bräuchte den Header `x-vercel-protection-bypass` mit einem weiteren Secret.
  - Seit dem Merge von PR 3 wird er nicht mehr gebraucht.
- **Konsequenzen:**
  - Previews aktualisieren sich nach einem Publish erst über `cacheLife`, also spätestens nach einer Stunde.
  - Den Ablauf «Publish bis Seite» testen wir lokal oder über das Zustellprotokoll des Production-Webhooks.

### ENT-15 · Der Agent schreibt nur Drafts

- **Entscheid:** Der Agent legt Inhalte per Sanity MCP nur als Draft an (`drafts.*`). Publizieren tut immer ein Mensch im Studio.
- **Beleg (E):** Das Beispiel-Onboarding wurde am 10.12.2026 per MCP als Draft angelegt, im Studio geprüft und von Hand publiziert. Die Validierung per MCP prüft nur eingebaute Regeln. Eigene Regeln wie die Pflicht-Rolle oder die eindeutige E-Mail greifen nur im Studio.
- **Konsequenzen:** Der Builder-Harness muss das technisch durchsetzen, ein Hinweis im Prompt reicht nicht (CMS-05, SEC-08).

## Login und Sichtbarkeit

### ENT-18 · Auth-Provider Clerk

- **Kontext:** Offene Entscheidung 1 blockierte APP-01, SEC-01 und SEC-03. Zur Wahl standen Clerk, Auth.js mit Magic Link und Supabase Auth.
- **Entscheid:** Clerk (`@clerk/nextjs` 7) mit E-Mail (Anmeldeart siehe ENT-23). Registrierung ist gesperrt (Sign-up mode «Restricted»), Konten legt ein Mensch im Clerk-Dashboard an. Login-Seite `/sign-in` mit der Clerk-Komponente auf Deutsch, Logout im Header.
- **Begründung:**
  - Schnellste Integration in Next.js, Gratis-Tier, kein eigener Mail-Versand nötig.
  - Fiktive Adressen `@nordvik.example.com` können keine Mails empfangen. Magic Link fällt damit für die Demo weg, Passwort funktioniert.
  - Throttling, Lockout, generische Fehlermeldungen und Session-Ablauf liefert der Provider (SEC-01, SEC-03).
- **Umsetzung:**
  - `src/proxy.ts` (Next.js 16, früher Middleware) leitet ohne Session auf `/sign-in` um. Ausgenommen: `/sign-in`, `/studio` (eigener Sanity-Login), `/api/revalidate` (Signaturprüfung).
  - Logout beendet die Clerk-Session und lädt `/sign-in` komplett neu, damit keine geschützte Ansicht im Client-Cache bleibt.
- **Konsequenzen:**
  - Variablen: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` (öffentlich), `CLERK_SECRET_KEY` (geheim, «Sensitive»), `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`.
  - Für das Bootcamp läuft eine Clerk-**Development-Instanz** auch in Production (Banner «Development mode»). Eine Production-Instanz braucht eine eigene Domain, das lohnt sich erst nach dem MVP (H).
  - Inaktivitäts-Timeout und Lockout werden im Clerk-Dashboard gesetzt und hier nachgetragen.
- **Verworfen:** Demo-Modus mit Rollenauswahl (APP-02) bleibt Fallback und wird nicht gebaut.

### ENT-19 · Zuordnung Login → Person über E-Mail

- **Entscheid:** `src/lib/auth/viewer.ts` liest die **verifizierte Haupt-E-Mail** aus Clerk und sucht `person.email` in Sanity (ohne Gross-/Kleinschreibung). Gefunden: Person-ID und Rollen-ID für die Filter. Nicht gefunden oder nicht verifiziert: Hinweis «Für dein Konto ist noch kein Onboarding hinterlegt», keine Inhalte.
- **Clerk-Testadressen:** In der Development-Instanz (`pk_test_`) wird der Zusatz `+clerk_test` vor dem `@` ignoriert. So können Testkonten wie `luca.meier+clerk_test@nordvik.example.com` den festen Code 424242 nutzen, falls Clerk eine Bestätigung verlangt. In einer Production-Instanz wird nichts entfernt.
- **Begründung:** `person.email` ist in Sanity eindeutig validiert (CMS-01). Die E-Mail wird nicht geloggt und nicht als Cache-Schlüssel verwendet.

### ENT-20 · Sichtbarkeit in der Query, Cache pro Person

- **Entscheid:**
  - Der GROQ-Filter aus [04](04-datenmodell-und-zugriff.md#sichtbarkeit) läuft serverseitig, `$personId` und `$roleId` kommen nur aus ENT-19.
  - Die Detailseite fragt mit demselben Filter plus Slug ab. Fremd oder unbekannt ergibt 404 mit identischer Meldung.
  - Die gecachten Funktionen (`'use cache'`, Tag `onboarding`) sind nicht exportiert und haben Person-ID und Rollen-ID im Cache-Schlüssel. Zwei Personen teilen sich nie einen Eintrag. Der Webhook macht alle Einträge mit einem Publish ungültig (ENT-09).
  - Die Personensuche selbst ist nicht gecacht, damit keine E-Mail im Cache-Schlüssel steht.
  - Den HTTP-Status 404 setzt der Proxy, siehe ENT-24.
- **Begründung:** Next.js empfiehlt für Cache Components genau dieses Muster (Session ausserhalb lesen, ID in `use cache` übergeben). Ein Cache nur pro Rolle wäre bei `audience=persons` falsch.

### ENT-23 · E-Mail-Code statt Passwort, Testdomain `nordvik.example.com`

- **Kontext:** Clerk lehnt Adressen mit der Endung `.example` als ungültig ab (E, 11.12.2026). Der Agent darf zudem keine Passwörter setzen.
- **Entscheid:**
  - Fiktive Adressen laufen neu auf `@nordvik.example.com`. `example.com` ist ebenfalls reserviert (RFC 2606), echte Postfächer bleiben ausgeschlossen (PRI-02). Seed, Docs und Personen in Sanity (als Draft) sind angepasst.
  - Login per E-Mail-Code, Passwort ist optional. Testkonten haben die Adresse `vorname.nachname+clerk_test@nordvik.example.com` und melden sich in der Development-Instanz mit dem festen Code **424242** an. Es wird kein Mail verschickt.
- **Clerk-Einstellungen (per Clerk MCP gesetzt, 11.12.2026):** Sign-up mode «restricted», Passwort nicht Pflicht, User Lockout nach 10 Fehlversuchen für 60 Minuten (Standard), Inaktivitäts-Timeout 8 Stunden, maximale Session-Dauer 7 Tage. Organisationen und GitHub-Login sind ausgeschaltet. Die Clerk-Vorlage hatte nach dem Login eine Organisation verlangt (E, 11.12.2026).
- **Testkonten in Clerk:** Luca Meier, Lea Brunner und «Test Unbekannt» (ohne Person in Sanity, für den Hinweis aus ENT-19).
- **Enumeration-Schutz «strict»** (11.12.2026): Mit der Standardeinstellung meldete Clerk bei einer unbekannten Adresse «kein Konto gefunden» (E). Seit «strict» läuft eine unbekannte Adresse durch denselben Ablauf wie eine bekannte und endet mit «Code falsch» (E, SEC-01).
- **Throttling:** Nach 5 schnellen Fehlversuchen meldet Clerk «Too many requests» (E, 11.12.2026). Zusätzlich sperrt User Lockout das Konto nach 10 Fehlversuchen für 60 Minuten.
- **Inaktivitäts-Timeout ist eine Pro-Funktion:** In der Development-Instanz ist er gratis, darum greift er auch in Production, solange dort die Development-Instanz läuft. Beim Wechsel auf eine Production-Instanz: Pro-Plan oder Timeout weglassen und SEC-03 neu bewerten.
### ENT-24 · Echter HTTP-404 über Vorprüfung im Proxy

- **Kontext:** Mit Cache Components schickt Next.js die vorgerenderte Seitenhülle sofort mit Status 200. Ein `notFound()` in der Seite zeigt zwar die 404-Ansicht ohne Inhalt, der Status bleibt aber 200, auch mit `instant = false` (E, Production 11.12.2026, und Next.js-Doku zu «Status codes»). SEC-02 verlangt 404.
- **Entscheid:**
  - `src/proxy.ts` prüft für `/onboardings/[slug]` vor dem Rendern mit einer GROQ-Abfrage (`CAN_VIEW_ONBOARDING_QUERY`), ob die Person das Onboarding sehen darf. Sonst: Rewrite auf `/nicht-gefunden` mit Status 404.
  - Die E-Mail kommt als Claim `email` aus dem Clerk-Session-Token (Clerk-Einstellung `session.claims`, per MCP gesetzt). So braucht der Proxy keinen Aufruf der Clerk-API.
  - Die Seite prüft danach weiterhin selbst (ENT-20). Fällt die Vorprüfung weg, bleibt der Inhalt geschützt, nur der Status wäre 200.
- **Kosten:** eine zusätzliche, ungecachte Sanity-Abfrage pro Aufruf einer Detailseite.

## Wissensbasis

### ENT-21 · Knowledge Base mit vier Notion-Datenbanken

- **Kontext:** Offene Entscheidung 7 (Teamspace oder Datenbank mit Tags). Die Wissensbasis soll für Menschen navigierbar und für zwei Agenten per Notion MCP filterbar sein.
- **Entscheid:** Vier Datenbanken (Wissensartikel, Ansprechpersonen, Standorte, Trainings) mit Relationen. Startseite, «Neu hier?», 6 Bereichsseiten und «Für Abteilungsleitende» zeigen nur gefilterte Ansichten, Inhalte liegen einmal in der Datenbank. Aufbau und Werte in [knowledge-base.md](../knowledge-base.md).
- **Begründung:**
  - Eigenschaften wie Rollen, Haus, Status und «Für Agenten geeignet» lassen sich per MCP abfragen. Der Agent findet rollenpassende Artikel, ohne jede Seite zu lesen.
  - Zusätzliche Felder für Agenten: Artikel-ID zum Zitieren, Kurzantwort, Stichworte (die Notion-Suche arbeitet mit Schlüsselwörtern) und «Ersetzt durch» für veraltete Artikel.
  - Ansprechpersonen als eigene Datenbank, damit der Agent bei Lücken weiterleiten kann (AST-03).
  - Der Notion MCP kann Datenbanken, Relationen, Ansichten und eingebettete Ansichten anlegen (E, 11.12.2026). Eingebettete Ansichten landen immer am Seitenende, darum steht der Text oben.
- **Konsequenzen:** Umfang der ersten Version 60 Artikel statt rund 10 (KB-01 angepasst). Pflegeregeln und Agentenregeln stehen in [knowledge-base.md](../knowledge-base.md).

### ENT-22 · Knowledge Base als private Seite bis zur Freigabe

- **Kontext:** Das verbundene Notion-Konto enthält viele private Seiten. Der Agent soll nichts ausserhalb der Wissensbasis anlegen oder verändern.
- **Entscheid:** Genau eine private Seite auf oberster Ebene, «Nordvik Wissensbasis (fiktiv)», alles Weitere darunter. Der Agent hat sie angelegt, die Freigabe macht ein Mensch.
- **Konsequenzen:**
  - Konzept 02 nennt einen freigegebenen Teamspace «Onboarding-Wissen». Bis zur Freigabe sehen nur die Kontoinhaberin bzw. der Kontoinhaber und deren MCP-Verbindungen die Seite.
  - Vor dem Test der Agenten (AST-04, QA-04) Seite teilen oder in einen Teamspace verschieben, der Onboarding-Agent nur mit Leserechten.

## Inhalte, Fortschritt und Gestaltung

### ENT-25 · Neun neue Blocktypen, Zeitbezug als relativer Tag

- **Kontext:** Bisher gab es vier Blocktypen (CMS-01). CMS-08 nannte toolIntro, video, quiz und task als «Could». Die Recherche in [onboarding-content.md](../research/onboarding-content.md) zeigt, welche Bausteine Plattformen nutzen und was die Forschung stützt.
- **Entscheid:**
  - Neu: `videoBlock`, `toolIntroBlock`, `quizBlock`, `taskBlock`, `milestoneBlock`, `eventBlock`, `faqBlock`, `quoteBlock`, `resourceListBlock`. Alle mit `basedOn`/`adapted` (ENT-08), Validierung und Studio-Preview. Die vier bestehenden Typen bleiben kompatibel, `contactBlock` bekommt das optionale Feld `relation`.
  - Termine, Tasks und Meilensteine haben einen **relativen Tag** (`day`, `dueDay`): Tag 1 = `startDate`, Kalendertage, gerechnet in Europe/Zurich. Ohne Startdatum zeigt die Webapp «Tag n».
  - Nicht umgesetzt: Umfrage, Formular, Gamification, SCORM (Begründung im Research-Dokument).
- **Begründung:** Relative Tage machen Vorlagen wiederverwendbar. Ein festes Datum müsste in jedem kopierten Onboarding angepasst werden. (H) Sandra plant in Wochen ab Start, nicht in Kalenderdaten.
- **Konsequenzen:** Schema deployt, Typen neu generiert. Der Builder-Agent muss die neuen Typen kennen (BLD-08).

### ENT-26 · Fortschritt in Clerk `privateMetadata`

- **Kontext:** Offene Entscheidung 4 («Fortschritt speichern»). Das Dashboard (APP-09) zeigt Fortschritt, und Abhaken soll auf allen Geräten gelten. PRI-01 verlangt: keine Personendaten ausserhalb des Nötigen.
- **Optionen:**
  1. Nur im Browser (`localStorage`): keine Daten auf dem Server, aber nicht geräteübergreifend und beim Löschen des Browsers weg.
  2. Eigenes Sanity-Dokument pro Person mit Write-Token auf dem Server: mischt Personendaten mit redaktionellem Inhalt, braucht einen Schreib-Token in der Webapp und Regeln, damit das Studio diese Dokumente nicht anzeigt.
  3. Supabase o. ä.: zusätzlicher Dienst, zusätzlicher Vertrag, zusätzliche Secrets.
  4. **Clerk `privateMetadata`** am Benutzerkonto.
- **Entscheid:** Option 4.
  - Gespeichert werden nur IDs abgehakter Einheiten pro Onboarding: `{ onboardingProgress: { <onboardingId>: ["<modulKey>.<blockKey>[.<hash>]", …] } }`. Keine Texte, keine Zeitstempel, keine Quiz-Antworten.
  - `privateMetadata` ist nur serverseitig lesbar und schreibbar (E, Clerk-Doku). Schreiben nur über die Server Action `setItemDone`: Session prüfen, Rate-Limit 60/min, Person zugeordnet, Onboarding in der sichtbaren Liste (ENT-20), Item-ID existiert im Onboarding. Max. 200 Einträge pro Onboarding.
  - Die Person sieht unter `/profil`, was gespeichert ist, und kann es löschen. Mit dem Clerk-Konto wird der Fortschritt mitgelöscht.
- **Begründung:** Keine neue Infrastruktur, kein neues Secret (`CLERK_SECRET_KEY` existiert), geräteübergreifend, Löschkonzept gratis. Daten bleiben beim Dienst, der die Person ohnehin kennt.
- **Grenzen:**
  - Limit 8 KB Metadaten pro Konto (E, Clerk). Reicht für mehrere hundert IDs.
  - Führungskräfte sehen den Fortschritt nicht. Das ist gewollt (Vertrauen, PRI-01). Eine Team-Übersicht wäre eine neue Entscheidung.
  - Checklisten-IDs enthalten einen Hash des Textes. Ändert jemand den Text, ist der Haken für diesen Punkt weg (H, selten und unkritisch).
  - Read-Modify-Write ohne Sperre: Zwei gleichzeitige Klicks auf zwei Geräten können sich überschreiben (H, selten).

### ENT-27 · Gestaltung angelehnt an eine Framer-Vorlage

- **Kontext:** Die Webapp soll professionell wirken. Vorgabe: Stil der Vorlage «Aveno» (Framer) übernehmen, aber keine Logos, Texte oder Bilder.
- **Entscheid:** Eigene Tokens nach der Analyse der Vorlage, festgehalten in [design-system.md](../design/design-system.md): Serif-Headlines (Hedvig Letters Serif), Geist als Fliesstext, Zinc-Grautöne, grosse Radien, Pillenbuttons, weiche Verläufe. Eigenes Akzentgrün `#2f6b4f` für Nordvik. Eigene Icons und eigenes Logo-Zeichen. Clerk-Login per `appearance`.
- **Begründung:** Alle Farbpaare erfüllen WCAG 2.2 AA (Kontraste im Design-System-Dokument). Keine Bilder nötig, die Verläufe sind CSS.

### ENT-28 · Lokale Draft-Vorschau nur mit Schalter

- **Kontext:** Die Beispiel-Onboardings liegen als Draft vor (ENT-15). Um sie lokal anzusehen, ohne sie zu publizieren, braucht die Webapp die Perspektive `drafts`.
- **Entscheid:** `SANITY_LOCAL_DRAFTS=1` schaltet die Perspektive `drafts` ein, aber nur wenn `NODE_ENV=development` und `VERCEL` nicht gesetzt ist. In Production und auf Vercel gilt immer `published`.
- **Begründung:** Ein Schalter allein wäre gefährlich (ein falsch gesetztes Env in Vercel würde Drafts zeigen). Die doppelte Bedingung schliesst das aus. Sichtbarkeit (ENT-20) gilt auch für Drafts.

### ENT-29 · Videos verlinken statt einbetten

- **Kontext:** Der `videoBlock` könnte YouTube oder Vimeo einbetten.
- **Entscheid:** Das Video wird als Karte verlinkt (öffnet in neuem Tab), die Webapp lädt keinen Drittanbieter-Player. Das Feld Transkript ist empfohlen (Warnung im Studio, wenn es fehlt), die Webapp zeigt es aufklappbar.
- **Begründung:** Kein Tracking und keine Cookies Dritter ohne Einwilligung (PRI-01). Transkript für Barrierefreiheit (WCAG 1.2.1) und zum Lesen in der Pause ohne Ton.

### ENT-30 · Logo von Pia in Webapp und Studio

- **Kontext:** Pia hat entschieden, dass Nordvik ein eigenes Logo bekommt, und einen Entwurf abgelegt ([layout-ideen.md](../layout-ideen.md#6--logo), `docs/design/logo/`). Bisher zeigte die Webapp ein Platzhalter-Zeichen.
- **Entscheid:**
  - Signet als Inline-SVG (`BrandMark`, `NordvikSignet` in `frontend/src/components/ui/brand.tsx`) im Header und auf der Login-Seite. Favicon `icon.svg`, `apple-icon.png`, Studio-Workspace-Icon.
  - Die Wortmarke «nordvik» ist echter Text in Nunito Sans 600 (next/font, OFL), nicht SVG-Text. Damit ist der offene Punkt aus dem Entwurf («Schrift festlegen, in Pfade umwandeln») für die Webapp gelöst: Die Schrift wird mitgeliefert, Screenreader lesen den Namen.
  - Logo-Farben sind eigene Tokens (`brand-*`) und nur im Logo erlaubt.
- **Begründung:** Inline-SVG lädt ohne Anfrage und bleibt scharf. Text statt Pfade ist barrierefrei und lässt sich leicht anpassen.
- **Offen:** Für Druck oder Präsentation braucht es weiterhin eine SVG-Version mit Pfaden (H).

### ENT-31 · Design-System als verbindliche Styling-Guidelines

- **Kontext:** Das Frontend-Design (ENT-27, ENT-30) ist abgenommen. Mehrere Personen und Agenten arbeiten parallel am Frontend, und [layout-ideen.md](../layout-ideen.md) sammelt weitere Vorschläge (z. B. Farbrichtung, Bilder). Ohne feste Regeln driftet das Erscheinungsbild auseinander.
- **Entscheid:** [design-system.md](../design/design-system.md) ist verbindlich. Änderungen sind erlaubt, aber nie stillschweigend: Vor der Umsetzung wird auf die Abweichung hingewiesen (betroffene Regel oder Token, Änderung, Grund), danach werden Dokument, `globals.css` und dieses Log nachgeführt. Die Regel steht auch in `CLAUDE.md`, damit Claude in jeder Session darauf achtet.
- **Konsequenzen:** Vorschläge aus layout-ideen.md, die vom Design-System abweichen (z. B. Off-White statt Weiss, neue Akzentfarben, Fotos), brauchen einen Entscheid und ein Update des Design-Systems, bevor sie umgesetzt werden.

### ENT-32 · Hell und Dunkel mit Umschalter

- **Kontext:** Mike möchte einen Dark Mode mit Icon-Button. Das verbindliche Design-System (ENT-31) kannte nur hell, und [layout-ideen.md](../layout-ideen.md) empfahl «immer hell». Der Hinweis auf die Abweichung erfolgte vor der Umsetzung (11.12.2026).
- **Entscheid:**
  - Alle Farb-Tokens werden CSS-Variablen (`--nv-*`) mit Werten für hell (`:root`) und dunkel (`.dark`). Tailwind liest sie über `@theme inline`, Komponenten nutzen nur Tokens. Neue Tokens: `card` (Kartenfläche), `night` und `on-night` (dunkle Akzentflächen in beiden Modi).
  - Farbkonzept dunkel: neutrale Zinc-Töne, drei Ebenen (Hintergrund `#111113`, Sektion `#18181b`, Karte `#1e1e22`), aufgehellte Akzente. Alle Textpaare ≥ 4.5:1, UI-Ränder ≥ 3:1 (Tabelle im [Design-System](../design/design-system.md#dark-mode-ent-32)).
  - Umschalter `ThemeToggle` im Header und auf der Login-Seite. Ohne Wahl gilt die Systemeinstellung. Die Wahl liegt nur im `localStorage`, ein Skript (`next/script`, `beforeInteractive`) setzt die Klasse vor dem ersten Zeichnen.
- **Begründung:**
  - `localStorage` statt Cookie oder Clerk: keine Personendaten auf dem Server (PRI-01), keine Auswirkung auf Cache oder Sichtbarkeit (ENT-20), funktioniert auch auf der Login-Seite.
  - Systemeinstellung als Standard respektiert die Wahl der Person (WCAG-Empfehlung, Lesbarkeit bei wenig Licht in der Filiale) (H).
- **Konsequenzen:** Jede Frontend-Änderung wird in beiden Modi geprüft (Regel 6 im Design-System). `bg-white`, `text-white` und `zinc-*` sind im App-Code nicht mehr erlaubt.

### ENT-33 · Abschnittsnavigation im Onboarding vertikal links

- **Kontext:** Auf der Onboarding-Detailseite lag die Navigation der Zeitabschnitte (Vor dem Start bis Quellen) als waagrechte Leiste unter dem Hero. Bei langen Onboardings war nicht erkennbar, wo man gerade ist, und Sprünge wirkten abrupt (Feedback Nithusha, 11.12.2026). Das Design-System regelte nur die Hauptnavigation oben.
- **Entscheid:**
  - Ab 1024 px steht die Abschnittsnavigation als vertikale, mitlaufende Liste links neben dem Inhalt (`SectionNav` in `frontend/src/components/section-nav.tsx`). Darunter bleibt sie eine waagrechte, mitlaufende Leiste oben, die den aktiven Eintrag ins Bild holt.
  - Der Abschnitt im Viewport ist hervorgehoben: `bg-surface-strong`, `font-medium`, `text-ink` wie in der Hauptnavigation, auf Desktop zusätzlich eine 2-px-Linie in `accent`. Semantik über `aria-current="location"`.
  - Ein Klick scrollt weich zum Abschnitt (bei `prefers-reduced-motion` ohne Animation). Bis das Scrollen endet, bleibt das Ziel markiert, damit die Markierung nicht über die Zwischenabschnitte springt. Fokus und URL-Hash folgen dem Ziel.
  - Desktop zeigt den Fortschritt pro Abschnitt als Text («2/3», Häkchen wenn fertig).
- **Begründung:** Eine Seitenleiste ist das gängige Muster für lange, gegliederte Inhalte und nutzt die Breite am Desktop (H). Nur bestehende Tokens und Muster, darum keine Abweichung vom Design-System, sondern eine Ergänzung.
- **Konsequenzen:** Inhaltsspalte am Desktop rund 270 px schmaler. Abschnitte haben `scroll-mt-24` (Desktop) bzw. `scroll-mt-32` (mobil).
