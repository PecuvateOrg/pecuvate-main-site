import type { APIRoute } from 'astro';
import { DESCRIPTION } from '@/lib/identity';
import { PALS, PALS_LIVE, engines, enginesUrl } from '@/lib/pals';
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
    lines.push(
      `- [What is a ${PALS.singular}?](${url(enginesUrl())}): a ${PALS.singular}, short for Pecuvate Abstraction Layer, is a modular engine built for a particular business task. It brings together the tools an AI needs and the logic for using them`,
      `- [CNS ${PALS.singular}](${url(`${enginesUrl()}#cns-heading`)}): the foundation every other ${PALS.singular} reads from. It builds a CNS (Central Nervous System), an organisation’s knowledge organised in its own environment, from the sources it already has. In development. Works with more than one AI, including Claude and Codex`,
    );
    for (const e of engines) lines.push(`- [${e.name} ${PALS.singular}](${url(`/${PALS.path}/${e.slug}`)}): ${e.summary}`);
  }
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
