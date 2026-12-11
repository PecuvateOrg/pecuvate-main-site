import type { APIRoute } from 'astro';
import { DESCRIPTION } from '@/lib/identity';
import { PALS, PALS_LIVE, engines } from '@/lib/pals';
import { blogUrl } from '@/lib/blog';

// llms.txt for AI answer engines, built from the same data as the pages so it cannot drift.
export const GET: APIRoute = ({ site }) => {
  const url = (p: string): string => new URL(p, site).toString();
  const lines = [
    '# Pecuvate',
    '',
    `> ${DESCRIPTION}`,
    '',
    '## Pages',
    '',
    `- [About](${url('/about')}): how Pecuvate works and what it values`,
    `- [Contact](${url('/contact')}): get in touch`,
    `- [Thinking](${blogUrl('')}): articles from Pecuvate`,
  ];
  if (PALS_LIVE) {
    lines.push('', `## ${PALS.plural}`, '');
    for (const e of engines) lines.push(`- [${e.name} ${PALS.singular}](${url(`/${PALS.path}/${e.slug}`)}): ${e.summary}`);
  }
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
