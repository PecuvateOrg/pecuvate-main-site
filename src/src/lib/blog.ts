import { getCollection } from 'astro:content';

// The blog is served at blog.pecuvate.com (Netlify host rules in netlify.toml map it
// onto /blog/ in this build). Links on blog pages are absolute so they work on both hosts.
// Overridable so ops/lan-preview.sh keeps visitors on the preview instead of the live site.
export const SITE_URL = import.meta.env.PUBLIC_SITE_URL || 'https://www.pecuvate.com';
export const BLOG_URL = import.meta.env.PUBLIC_BLOG_URL || 'https://blog.pecuvate.com';

export const blogUrl = (path = '') => `${BLOG_URL}/${path}`;
export const postUrl = (id: string) => blogUrl(`${id}/`);
export const categoryUrl = (slug: string) => blogUrl(`category/${slug}/`);

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Reading time at ~220 words a minute, never under 1.
export function readingMinutes(body = '') {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220));
}
