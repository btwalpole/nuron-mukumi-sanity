import {defineArrayMember, defineField, defineType} from 'sanity'

export const footerType = defineType({
  name: 'footer',
  title: 'Footer',
  type: 'document',

  fields: [
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.email(),
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      description: 'e.g. YouTube, Instagram, Spotify. Drag to reorder.',
      of: [
        defineArrayMember({
          type: 'link',
          validation: (Rule) =>
            Rule.custom((value?: {text?: string; url?: string}) =>
              value?.text && value?.url ? true : 'Add both the text and the URL',
            ),
        }),
      ],
    }),
  ],

  preview: {
    prepare: () => ({title: 'Footer'}),
  },
})
