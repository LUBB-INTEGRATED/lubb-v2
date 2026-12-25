// /llms.txt: a plain map of the site for language models (IA v2 §8.2), built from the same content as the pages.
import { buildSite } from '@/lib/cms/build';
import { loadCms } from '@/lib/cms/load';
import { SITE_CONFIG } from '@/lib/site/config';
import { waLink } from '@/lib/site/contact';
import { publishedMarkets, type MarketId } from '@/lib/site/markets';
import { ROUTES, SOLUTION_IDS, casePath, pathIn, servicePath, solutionPath } from '@/lib/site/routes';

export const dynamic = 'force-static';

const MARKET: MarketId = 'en-sa';

export async function GET() {
  const s = buildSite((await loadCms(false)).docs, MARKET);
  const { copy: en, story } = s;
  const u = (path: string, market: MarketId = MARKET) => `${SITE_CONFIG.url}${pathIn(market, path)}`;
  const page = (label: string, path: string) => (s.has(MARKET, path) ? [`- [${label}](${u(path)})`] : []);
  const live = publishedMarkets(s.markets).map((m) => `${m.label} at ${u('/', m.id)}`).join('; ');
  const lines = [
    '# LUBB Integrated (لُبّ المتكاملة)',
    '',
    `> ${story.about.answer[0]}`,
    '',
    ...story.about.answer.slice(1, 2).flatMap((p) => [p, '']),
    `The site is organised by market (country and language): ${live}. The links below are the Saudi English pages.`,
    '',
    '## Services',
    ...en.services.items.map((x) => `- [${x.title}](${u(servicePath(x.id))}): ${x.text}`),
    '',
    ...page('All packages: what each includes and how pricing works', ROUTES.packages),
    '',
    '## Solutions by type of business',
    ...SOLUTION_IDS.map((id) => `- [${s.solutionNames[id]}](${u(solutionPath(id))}): ${s.solution(id).hero.lead}`),
    '',
    ...(s.cases.length ? ['## Case studies', ...s.cases.map((c) => `- [${c.client}](${u(casePath(c.slug))}): ${c.meta.description}`), ''] : []),
    '## Company',
    ...page('About', ROUTES.about),
    ...page('Technologies we work with', ROUTES.partners),
    ...page('Contact and booking', ROUTES.contact),
    '',
    '## How to reach LUBB',
    `- WhatsApp (main channel): ${waLink(s.whatsapp, 'en')}`,
    `- Booking form (backup): ${u(ROUTES.contact)}#booking`,
    `- ${en.replyNote}; a planning session follows within 48 hours.`,
    '',
    '## Frequently asked questions',
    ...story.faq.items.flatMap((f) => [`### ${f.q}`, f.a, '']),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
