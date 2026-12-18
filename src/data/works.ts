import { getCollection } from "astro:content";

export async function getFeaturedWorks() {
  const works = await getCollection("vibe-coding", ({ data }) => !data.draft && data.featured);
  return works.sort(
    (a, b) =>
      (a.data.order ?? Number.MAX_SAFE_INTEGER) - (b.data.order ?? Number.MAX_SAFE_INTEGER)
      || b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf(),
  );
}
