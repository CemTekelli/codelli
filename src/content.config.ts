import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Articles en Markdown, un dossier par langue. Leurs adresses sont dans src/i18n/routes.ts. */
const articles = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/articles', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    /** Titre de l'onglet et des moteurs de recherche, 60 caractères environ. */
    seo: z.string(),
    description: z.string(),
    published: z.date(),
    updated: z.date(),
    minutes: z.number(),
    /** Ordre dans la liste : le plus petit en premier. */
    order: z.number(),
    /** Faux : l'article garde son adresse, mais le site n'y renvoie plus. */
    listed: z.boolean().default(true),
  }),
});
export const collections = { articles };
