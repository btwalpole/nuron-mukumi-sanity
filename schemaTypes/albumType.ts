import {defineField, defineType} from 'sanity'

export const albumType = defineType({
  name: 'album',
  title: 'Album',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
    }),
    defineField({
      name: 'date',
      type: 'date',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'label',
      title: 'Record Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'isNewRelease',
      title: 'New Release',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'description',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'link',
      type: 'url',
    }),
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'quote',
    }),
    defineField({
      name: 'artwork',
      title: 'Artwork',
      type: 'image',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'awardNominations',
      title: 'Award Nominations',
      type: 'array',
      of: [{type: 'link'}],
    }),
  ],
})
