import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts } from '../lib/posts';
import { SITE_DESCRIPTION, SITE_TITLE, withBase } from '../lib/urls';

export async function GET(context: APIContext) {
  const entries = await getPublishedPosts();
  const origin = context.site ?? new URL('https://bradleyjoejoseph.github.io');
  const feedSite = new URL(import.meta.env.BASE_URL, origin).toString();

  return rss({
    title: `${SITE_TITLE} — Learning Log`,
    description: SITE_DESCRIPTION,
    site: feedSite,
    items: entries.map(({ post, formattedNumber }) => ({
      title: `${formattedNumber} · ${post.data.title}`,
      pubDate: post.data.date,
      description: post.data.summary,
      categories: post.data.tags,
      link: withBase(`/blog/${post.id}/`),
    })),
    customData: '<language>en-gb</language>',
  });
}
