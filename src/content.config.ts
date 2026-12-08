import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.date(),
    topics: z.array(z.string()),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    disclosureLevel: z.enum(['A', 'B', 'C']),
  }),
});

const writingFiles = glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/writing' });

const writing = defineCollection({
  loader: {
    ...writingFiles,
    async load(context) {
      await writingFiles.load(context);
      if (context.watcher) return;

      // 排除草稿，避免正式构建打包草稿引用的图片。
      for (const article of context.store.values()) {
        if (article.data.draft) context.store.delete(article.id);
      }
    },
  },
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.date(),
    updatedAt: z.date().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    tags: z.array(z.string()),
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
  }),
});

const vibeCoding = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/vibe-coding' }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string().optional(),
    description: z.string(),
    summary: z.string().optional(),
    publishedAt: z.date(),
    topics: z.array(z.string()),
    cover: z.string().optional(),
    logo: z.string().optional(),
    order: z.number().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, writing, 'vibe-coding': vibeCoding };
