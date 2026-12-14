import {defineArrayMember, defineField, defineType} from 'sanity'

const isYouTubeUrl = (url?: string) => !!url && /(^|\.)(youtube\.com|youtu\.be)\//.test(url.replace(/^https?:\/\//, ''))

export const mediaPageType = defineType({
  name: 'mediaPage',
  title: 'Media Page',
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
    defineField({
      name: 'videos',
      title: 'Videos',
      type: 'array',
      description: 'The first video is shown large. Drag to reorder.',
      of: [
        defineArrayMember({
          name: 'video',
          title: 'Video',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'subtitle',
              title: 'Subtitle',
              type: 'string',
              description: 'Venue, date or other details, e.g. "Alte Oper Frankfurt, 2018"',
            }),
            defineField({
              name: 'url',
              title: 'Video URL',
              type: 'url',
              description: 'Paste the link from YouTube (embedded on the page) or another site such as Facebook (opens in a new tab).',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'thumbnail',
              title: 'Custom Thumbnail',
              type: 'image',
              options: {hotspot: true},
              description: "Optional for YouTube videos, which use YouTube's own thumbnail. Required for other sites.",
              validation: (Rule) =>
                Rule.custom((value, context) => {
                  const url = (context.parent as {url?: string} | undefined)?.url
                  if (!value && url && !isYouTubeUrl(url)) {
                    return 'Add a thumbnail for videos that are not on YouTube'
                  }
                  return true
                }),
            }),
          ],
          preview: {
            select: {title: 'title', subtitle: 'subtitle', media: 'thumbnail'},
          },
        }),
      ],
    }),
    defineField({
      name: 'moreVideosUrl',
      title: '"More on YouTube" Link',
      type: 'url',
    }),
    defineField({
      name: 'pressPhotosIntro',
      title: 'Press Photos Intro',
      type: 'text',
    }),
    defineField({
      name: 'photos',
      title: 'Press Photos',
      type: 'array',
      description: 'Upload the full-resolution originals. Drag to reorder.',
      of: [
        defineArrayMember({
          name: 'pressPhoto',
          title: 'Press Photo',
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'credit',
              title: 'Photographer',
              type: 'string',
              description: 'Name only, e.g. "Jane Smith". The site adds "Photo:" in front.',
            }),
          ],
          preview: {
            select: {title: 'alt', subtitle: 'credit', media: 'asset'},
          },
        }),
      ],
    }),
  ],
})
