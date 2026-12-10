/**
 * Gemeinsame, nicht geheime Sanity-Einstellungen.
 * Projekt-ID und Dataset kommen aus Umgebungsvariablen (siehe .env.example),
 * damit Preview und Produktion bei Bedarf auf ein anderes Dataset zeigen können.
 */

/** Fixe API-Version, damit sich das Verhalten von GROQ nicht unbemerkt ändert. */
export const apiVersion = '2026-12-01'
