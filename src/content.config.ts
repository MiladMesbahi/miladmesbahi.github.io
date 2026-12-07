// The contract for every research and project entry. A missing or misspelled
// field fails the build with a message naming the file and the field.
//
// Each entry is a folder, `<slug>/index.md`; the slug becomes the URL
// (/projects/<slug>/) and the entry's images live in the same folder.
import { defineCollection, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entry = ({ image }: SchemaContext) =>
  z.object({
    title: z.string(),
    summary: z.string(), // one sentence, shown on cards and in lists
    date: z.coerce.date(), // when the work ended; for ongoing work, when it started
    ongoing: z.boolean().default(false),
    org: z.string().optional(), // lab or company, e.g. "Personal Robotics Lab"
    tags: z.array(z.string()).default([]),
    // A link without href renders as plain text, e.g. "Code available on request".
    links: z.array(z.object({ label: z.string(), href: z.string().optional() })).default([]),
    // The card's picture: a file in the entry's folder, e.g. ./photo.jpg. Without one, the card shows a blank box.
    cover: image().optional(),
    featured: z.number().int().positive().optional(), // position in the homepage's Selected work
    draft: z.boolean().default(false), // true: left out of the built site
  });

const research = defineCollection({
  loader: glob({ base: './src/content/research', pattern: '*/index.md' }),
  schema: (context) =>
    entry(context).extend({
      // Present once the work is published; listed under Publications.
      paper: z.object({ title: z.string(), authors: z.string(), venue: z.string() }).optional(),
    }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*/index.md' }),
  schema: (context) =>
    entry(context).extend({
      group: z.enum(['robotics', 'industry']), // section on the Projects page: Selected projects or Industry
    }),
});

export const collections = { research, projects };
