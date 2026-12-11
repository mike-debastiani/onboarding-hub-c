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

/** Person, wie sie in Blöcken erscheint. Nur Name, Funktion und geschäftliche E-Mail. */
const PERSON = `{_id, name, email, "roleName": role->name}`

/** Alle Blocktypen (ENT-25). Neue Typen hier und in components/blocks ergänzen. */
const MODULES = `modules[] {
    _key,
    title,
    timing,
    goal,
    blocks[] {
      _key,
      _type,
      _type == "textBlock" => {heading, body},
      _type == "checklistBlock" => {title, items},
      _type == "linkBlock" => {title, url, description},
      _type == "contactBlock" => {reason, relation, "person": person->${PERSON}},
      _type == "videoBlock" => {title, url, durationMinutes, description, transcript},
      _type == "toolIntroBlock" => {toolName, purpose, access, firstSteps, url, "contact": contact->${PERSON}},
      _type == "quizBlock" => {title, intro, questions[] {_key, question, explanation, options[] {_key, text, correct}}},
      _type == "taskBlock" => {title, goal, steps, deliverable, dueDay, "reviewer": reviewer->${PERSON}},
      _type == "milestoneBlock" => {title, day, description, criteria, "checkInWith": checkInWith->${PERSON}},
      _type == "eventBlock" => {title, day, startTime, durationMinutes, location, description, bring, "host": host->${PERSON}},
      _type == "faqBlock" => {title, items[] {_key, question, answer}},
      _type == "quoteBlock" => {value, quote, author, authorRole},
      _type == "resourceListBlock" => {title, items[] {_key, title, url, description, kind}}
    }
  }`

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

/**
 * Alle sichtbaren Onboardings mit Inhalt, für Dashboard, Team, Ressourcen und
 * die Prüfung in Server Actions (APP-09, APP-10). Gleicher Filter wie oben.
 */
export const VISIBLE_ONBOARDINGS_FULL_QUERY = defineQuery(`
  *[${VISIBLE}] | order(coalesce(startDate, "9999-12-31") asc, title asc) {
    _id,
    title,
    "slug": slug.current,
    summary,
    startDate,
    "contactPerson": contactPerson->${PERSON},
    sources[] {_key, title, url},
    ${MODULES}
  }
`)

/** Detail (APP-04, APP-05). Prüft die Berechtigung mit demselben Filter erneut. */
export const VISIBLE_ONBOARDING_BY_SLUG_QUERY = defineQuery(`
  *[${VISIBLE} && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    summary,
    startDate,
    "contactPerson": contactPerson->${PERSON},
    sources[] {_key, title, url},
    ${MODULES}
  }
`)

/**
 * Vorprüfung im Proxy (SEC-02): Darf die Person mit dieser E-Mail das Onboarding sehen?
 * Gleicher Filter wie oben, aber Person und Rolle werden in der Abfrage selbst aufgelöst.
 */
export const CAN_VIEW_ONBOARDING_QUERY = defineQuery(`
  *[_type == "person" && lower(email) == $email] | order(_createdAt asc)[0] {
    "allowed": count(*[_type == "onboarding" && slug.current == $slug && status == "aktiv" && (
      audience == "all" ||
      (audience == "roles" && ^.role._ref in roles[]._ref) ||
      (audience == "persons" && ^._id in persons[]._ref)
    )]) > 0
  }.allowed
`)
