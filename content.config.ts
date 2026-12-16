import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        writtenAt: z.string(),
        thumbnail: z.string(),
        thumbnailAlt: z.string(),
        head: z.object({
          image: z.object({
            src: z.string(),
            alt: z.string(),
            width: z.number(),
            height: z.number(),
          }),
        }),
      }),
    }),
  },
})
