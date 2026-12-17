// /llms.txt: a plain map of the site for language models (IA v2 §8.2), built from the same content as the pages.
import { HOME_COPY } from '@/components/home/copy';
import { HOME_STORY } from '@/components/home/story';
import { SITE_CONFIG } from '@/lib/site/config';
import { waHref } from '@/lib/site/contact';
import { CASES, SOLUTIONS } from '@/lib/site/content';
import { SOLUTION_NAMES } from '@/lib/site/names';
import { MARKETS, publishedMarkets, type MarketId } from '@/lib/site/markets';
import { ROUTES, SOLUTION_IDS, casePath, pathIn, servicePath, solutionPath } from '@/lib/site/routes';

export const dynamic = 'force-static';

export function GET() {
  const u = (path: string, market: MarketId = 'en-sa') => `${SITE_CONFIG.url}${pathIn(market, path)}`;
  const live = publishedMarkets().map((m) => `${MARKETS[m.id].label} at ${u('/', m.id)}`).join('; ');
  const en = HOME_COPY.en;
  const story = HOME_STORY.en;
  const lines = [
    '# LUBB Integrated (لُبّ المتكاملة)',
    '',
    `> ${story.about.answer[0]}`,
    '',
    story.about.answer[1],
    '',
    `The site is organised by market (country and language): ${live}. The links below are the Saudi English pages.`,
    '',
    '## Services',
    ...en.services.items.map((s) => `- [${s.title}](${u(servicePath(s.id))}): ${s.text}`),
    '',
    `- [All packages: what each includes and how pricing works](${u(ROUTES.packages)})`,
    '',
    '## Solutions by type of business',
    ...SOLUTION_IDS.map((id) => `- [${SOLUTION_NAMES.en[id]}](${u(solutionPath(id))}): ${SOLUTIONS[id].en.hero.lead}`),
    '',
    '## Case studies',
    ...CASES.en.map((c) => `- [${c.client}](${u(casePath(c.slug))}): ${c.meta.description}`),
    '',
    '## Company',
    `- [About](${u(ROUTES.about)})`,
    `- [Technologies we work with](${u(ROUTES.partners)})`,
    `- [Contact and booking](${u(ROUTES.contact)})`,
    '',
    '## How to reach LUBB',
    `- WhatsApp (main channel): ${waHref('en')}`,
    `- Booking form (backup): ${u(ROUTES.contact)}#booking`,
    '- Reply within 4 business hours; a planning session follows within 48 hours.',
    '',
    '## Frequently asked questions',
    ...story.faq.items.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
