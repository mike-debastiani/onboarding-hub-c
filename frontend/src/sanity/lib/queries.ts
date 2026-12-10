import {defineQuery} from 'next-sanity'

/**
 * Alle aktiven, publizierten Onboardings.
 * Nur für die Testseite: Der Sichtbarkeitsfilter pro Person (SEC-02) kommt mit dem Login (APP-01).
 */
export const PUBLISHED_ONBOARDINGS_QUERY = defineQuery(`
  *[_type == "onboarding" && status == "aktiv"] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    summary,
    audience,
    "roles": roles[]->name,
    "persons": persons[]->name,
    "contactPerson": contactPerson->name,
    _updatedAt,
    modules[] {
      _key,
      title,
      timing,
      goal,
      "template": basedOn->title,
      blocks[] {
        _key,
        _type,
        "label": coalesce(heading, title, reason),
        "template": basedOn->title
      }
    }
  }
`)
