// The site being rendered: one market's content, for server components deep in the tree. Each route under app/[market]
// calls enterMarket(params) at the top of its page and metadata, and the root layout calls enterLayout: they render
// independently, so each sets it. React's cache() scopes the value to one request.
// Client components cannot read this; they get what they need as props (see lib/site/links.ts, headerProps).
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { buildSite, type Site } from '@/lib/cms/build';
import { loadCms } from '@/lib/cms/load';
import { DEFAULT_MARKET, isMarketId, type MarketId, type PageKey } from './markets';

type Slot = { site?: Site; preview?: boolean };
const slot = cache((): Slot => ({}));
const build = cache(async (id: MarketId, preview: boolean) => buildSite((await loadCms(preview)).docs, id));

async function enter(id: MarketId): Promise<Slot & { site: Site }> {
  const preview = (await draftMode()).isEnabled;
  return Object.assign(slot(), { site: await build(id, preview), preview });
}

/** Resolves the route's market and makes its content current. A market that is not live, or does not have this page,
 *  answers 404; the admin's preview can open a market before it is live. */
export async function enterMarket(params: Promise<{ market: string }>, page: PageKey): Promise<Site> {
  const { market } = await params;
  if (!isMarketId(market)) notFound();
  const { site, preview } = await enter(market);
  if (!(site.market.published || preview) || !site.market.pages.includes(page)) notFound();
  return site;
}

/** For the root layout, where Next.js does not allow notFound(): an unknown market gets the main one's shell, and the
 *  page inside it answers 404. */
export async function enterLayout(params: Promise<{ market: string }>) {
  const { market } = await params;
  return enter(isMarketId(market) ? market : DEFAULT_MARKET);
}

/** For a page's metadata. A preview is only for the person who opened it, so it also says to stay out of search. */
export const robots = () => ({ index: !slot().preview, follow: !slot().preview });

export function site(): Site {
  const s = slot().site;
  if (!s) throw new Error('No market set: call enterMarket(params, page) in the route before rendering.');
  return s;
}
