import type {StructureResolver} from 'sanity/structure'

/** Seitenleiste im Studio: Onboardings, Rollen und Personen als eigene Listen (CMS-02). */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Inhalte')
    .items([
      S.documentTypeListItem('onboarding').title('Onboardings'),
      S.documentTypeListItem('role').title('Rollen'),
      S.documentTypeListItem('person').title('Personen'),
      S.divider(),
      S.documentTypeListItem('moduleTemplate').title('Modulvorlagen'),
      S.documentTypeListItem('blockTemplate').title('Blockvorlagen'),
    ])
