import {defineQuery} from 'next-sanity'

/**
 * Zuordnung Login → Person (APP-01). Vergleich ohne Gross-/Kleinschreibung.
 * Bei doppelten Adressen (verhindert die Studio-Validierung) gewinnt die älteste Person.
 */
export const PERSON_BY_EMAIL_QUERY = defineQuery(`
  *[_type == "person" && lower(email) == $email] | order(_createdAt asc)[0] {
    _id,
    name,
    "roleId": role._ref,
    "roleName": role->name
  }
`)

/*
 * Sichtbarkeitsfilter (SEC-02, docs/konzept/04). $personId und $roleId stammen
 * immer aus der Session (src/lib/auth/viewer.ts), nie aus URL oder Client.
 * Drafts sind ausgeschlossen, weil der Client die Perspektive «published» nutzt.
 */
const VISIBLE = `_type == "onboarding" && status == "aktiv" && (
    audience == "all" ||
    (audience == "roles" && $roleId in roles[]._ref) ||
    (audience == "persons" && $personId in persons[]._ref)
  )`

/** «Meine Onboardings» (APP-03) */
export const VISIBLE_ONBOARDINGS_QUERY = defineQuery(`
  *[${VISIBLE}] | order(coalesce(startDate, "9999-12-31") asc, title asc) {
    _id,
    title,
    "slug": slug.current,
    summary,
    startDate,
    "moduleCount": count(modules)
  }
`)

/** Detail (APP-04, APP-05). Prüft die Berechtigung mit demselben Filter erneut. */
export const VISIBLE_ONBOARDING_BY_SLUG_QUERY = defineQuery(`
  *[${VISIBLE} && slug.current == $slug][0] {
    _id,
    title,
    summary,
    startDate,
    "contactPerson": contactPerson->{name, email, "roleName": role->name},
    modules[] {
      _key,
      title,
      timing,
      category,
      goal,
      blocks[] {
        _key,
        _type,
        _type == "textBlock" => {heading, body},
        _type == "checklistBlock" => {title, items},
        _type == "linkBlock" => {title, url, description},
        _type == "contactBlock" => {reason, "person": person->{name, email, "roleName": role->name}}
      }
    }
  }
`)
