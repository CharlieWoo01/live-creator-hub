import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        /** Show this article under "Popular guides" on the homepage. */
        featured: z.boolean().optional(),
        /** IDs of related pages, such as `battles/battle-etiquette`. */
        related: z.array(z.string()).optional(),
      }),
    }),
  }),
};
