import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig } from 'v0-cms/config'

export default defineConfig({
  collections: {
    blog: defineCollection({
      label: 'Blog',
      schema: defaultSchema.extend({
        category: z.string().default('Reflection'),
        readingTime: z.string().default('4 min read'),
      }),
    }),
  },
})
