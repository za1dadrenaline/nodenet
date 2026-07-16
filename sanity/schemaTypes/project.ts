import { defineField, defineType } from 'sanity'

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'thumbnail',
      title: 'Thumbnail',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Agency Website', value: 'agency-website' },
          { title: 'Landing Page', value: 'landing-page' },
          { title: 'Full-Stack App', value: 'full-stack-app' },
        ],
      },
    }),
    defineField({
      name: 'resultLine',
      title: 'Result Line',
      type: 'string',
      description: 'e.g. "40% conversion increase" or "Built end-to-end: Next.js, Supabase, Sanity"',
    }),
    defineField({
      name: 'link',
      title: 'Project Link',
      type: 'url',
    }),
  ],
})