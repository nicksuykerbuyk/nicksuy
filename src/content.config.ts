/**
 * Realisaties (portfolio) van Nick Suy Webdesign, overgenomen van de oude site.
 * Elk item = één markdownbestand in src/content/realisaties/; de bestandsnaam is de slug
 * (zelfde adres als vroeger: /portfolio/<slug>/).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const realisaties = defineCollection({
  loader: glob({ base: './src/content/realisaties', pattern: '**/[^_]*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Publicatiedatum op de oude site: bepaalt de volgorde (nieuwste eerst) */
      date: z.coerce.date(),
      /** Paginatitel en omschrijving voor Google (overgenomen van de oude site) */
      seoTitle: z.string().optional(),
      description: z.string().optional(),
      cover: image(),
      coverAlt: z.string(),
      website: z.object({ label: z.string(), url: z.url() }).optional(),
      tags: z.string().optional(),
      /** Blokken op de detailpagina: tekst naast een schermafbeelding */
      rows: z
        .array(
          z.object({
            eyebrow: z.string().optional(),
            title: z.string().optional(),
            /** Tekst als HTML (alinea's, lijstjes, links) */
            html: z.string().default(''),
            image: image().optional(),
            imageAlt: z.string().optional(),
            imageFirst: z.boolean().default(false),
          }),
        )
        .default([]),
    }),
});

export const collections = { realisaties };
