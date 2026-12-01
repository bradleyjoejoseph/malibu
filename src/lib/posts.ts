import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export interface NumberedPost {
  post: BlogPost;
  postNumber: number;
  formattedNumber: string;
}

/**
 * Format a sequential post number as `#01`, `#02`, etc.
 */
export function formatPostNumber(num: number): string {
  return `#${String(num).padStart(2, '0')}`;
}

/**
 * Fetch all published blog posts with stable chronological numbers (`#01` for oldest)
 * and return them sorted newest first.
 */
export async function getPublishedPosts(): Promise<NumberedPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  const oldestFirst = [...posts].sort(
    (a, b) => a.data.date.getTime() - b.data.date.getTime() || a.id.localeCompare(b.id),
  );

  const usedNumbers = new Set<number>();
  for (const post of oldestFirst) {
    if (post.data.number !== undefined) {
      usedNumbers.add(post.data.number);
    }
  }

  let nextAuto = 1;
  const numberedOldestFirst: NumberedPost[] = oldestFirst.map((post) => {
    let postNumber = post.data.number;
    if (postNumber === undefined) {
      while (usedNumbers.has(nextAuto)) {
        nextAuto += 1;
      }
      postNumber = nextAuto;
      usedNumbers.add(postNumber);
      nextAuto += 1;
    }

    return {
      post,
      postNumber,
      formattedNumber: formatPostNumber(postNumber),
    };
  });

  return numberedOldestFirst.sort(
    (a, b) =>
      b.post.data.date.getTime() - a.post.data.date.getTime() ||
      b.postNumber - a.postNumber,
  );
}

/**
 * Normalize tag text into a URL-safe slug.
 */
export function slugifyTag(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface TagSummary {
  name: string;
  slug: string;
  count: number;
}

/**
 * Collect unique tags across published posts with post counts.
 */
export function collectTags(posts: NumberedPost[]): TagSummary[] {
  const counts = new Map<string, TagSummary>();

  for (const { post } of posts) {
    for (const rawTag of post.data.tags) {
      const slug = slugifyTag(rawTag);
      if (!slug) continue;
      const existing = counts.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(slug, { name: rawTag, slug, count: 1 });
      }
    }
  }

  return Array.from(counts.values()).sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name),
  );
}

/**
 * Format a UTC/calendar date consistently for display.
 */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Estimate reading time in minutes from raw Markdown body text.
 */
export function getReadingTimeMinutes(body: string | undefined): number {
  if (!body) return 1;
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
