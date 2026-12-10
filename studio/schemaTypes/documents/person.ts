import {defineField, defineType} from 'sanity'
import {apiVersion} from '../../env'

export const person = defineType({
  name: 'person',
  title: 'Person',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'E-Mail',
      type: 'string',
      description: 'Ordnet die Person beim Login zu. Muss eindeutig sein. Nur fiktive Adressen verwenden.',
      validation: (rule) =>
        rule
          .required()
          .email()
          .custom(async (email, context) => {
            if (!email) return true
            const id = context.document?._id.replace(/^drafts\./, '')
            const client = context.getClient({apiVersion})
            // Andere Personen mit derselben Adresse zählen. Draft und Versionen
            // derselben Person werden ignoriert.
            const duplicates = await client.fetch<number>(
              `count(*[_type == "person" && lower(email) == lower($email)
                && !(_id in [$id, "drafts." + $id]) && !(_id in path("versions.**"))])`,
              {email, id: id ?? ''},
            )
            return duplicates === 0 || 'Diese E-Mail-Adresse ist bereits einer anderen Person zugeordnet.'
          }),
    }),
    defineField({
      name: 'role',
      title: 'Rolle',
      type: 'reference',
      to: [{type: 'role'}],
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'role.name'},
  },
})
