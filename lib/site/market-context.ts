// The market being rendered, for server components deep in the tree that build links (href) or read the market's
// sections and prices. Each route under app/[market] calls enterMarket(params) at the top of its layout and page:
// layouts and pages render independently, so both set it. React's cache() scopes the value to one request.
// Client components cannot read this; they get the market id as a prop (see Header).
import { cache } from 'react';
import { marketFrom, type Market } from './markets';

const slot = cache((): { m?: Market } => ({}));

/** Resolve the route's market param and make it the current market for this render. */
export async function enterMarket(params: Promise<{ market: string }>): Promise<Market> {
  const m = marketFrom((await params).market);
  slot().m = m;
  return m;
}

export function currentMarket(): Market {
  const m = slot().m;
  if (!m) throw new Error('No market set: call enterMarket(params) in the route before rendering.');
  return m;
}
