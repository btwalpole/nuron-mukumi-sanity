import {defineField, defineType} from 'sanity'

export const discographyPageType = defineType({
  name: 'discographyPage',
  title: 'Discography Page',
  type: 'document',

  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Intro',
      type: 'text',
    }),
  ],
})
