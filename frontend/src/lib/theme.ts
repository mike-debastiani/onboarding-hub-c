/**
 * Hell/Dunkel (ENT-32). Die Wahl liegt nur im Browser (localStorage), nicht auf dem Server:
 * keine Personendaten, kein Cookie, kein Einfluss auf den Cache (PRI-01, ENT-20).
 * Ohne eigene Wahl folgt die Seite der Systemeinstellung.
 */
export const THEME_KEY = 'nv-theme'

/**
 * Läuft vor dem ersten Zeichnen im <head>, damit die Seite nicht hell aufblitzt.
 * Fehler (z. B. gesperrter Speicher) fallen still auf die Systemeinstellung zurück.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');var d=t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d)}catch(e){}})()`
