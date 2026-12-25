import type { Site } from '@/lib/cms/build';
import { SITE_CONFIG } from './config';
import { DEFAULT_MARKET, publishedMarkets } from './markets';
import { pathIn } from './routes';

const base = SITE_CONFIG.url;

/** hreflang for one page: every live market that has it, plus x-default → the same page in the main market (where
 *  '/' goes), or in the first market that has it. Absolute URLs. */
export function languageAlternates({ markets, has }: Pick<Site, 'markets' | 'has'>, path: string): Record<string, string> {
  const live = publishedMarkets(markets).filter((m) => has(m.id, path));
  const main = live.find((m) => m.id === DEFAULT_MARKET) ?? live[0];
  return {
    ...Object.fromEntries(live.map((m) => [m.hreflang, `${base}${pathIn(m.id, path)}`])),
    ...(main ? { 'x-default': `${base}${pathIn(main.id, path)}` } : {}),
  };
}
