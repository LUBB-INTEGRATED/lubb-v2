import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/components.css';
import '../styles/home.css';
import '../styles/pages.css';
import { HomeDocument, homeMetadata, homeViewport } from '@/components/home/HomeDocument';
import { enterLayout } from '@/lib/site/market-context';
import { marketParams } from '@/lib/site/markets';

type Props = { params: Promise<{ market: string }> };

// Never set dynamicParams = false on a page here. Publishing in the admin clears the cached pages, and Next.js then
// answers 404 on every page that has it, because it only remembers the address from the cache. enterMarket() and the
// pages themselves answer 404 for what does not exist.
export const generateStaticParams = marketParams;

export async function generateMetadata({ params }: Props) {
  await enterLayout(params);
  return homeMetadata();
}

export const viewport = homeViewport;

/** The root layout for every market: <html lang dir> come from the market. */
export default async function MarketLayout({ params, children }: Props & { children: React.ReactNode }) {
  const { preview } = await enterLayout(params);
  return <HomeDocument preview={preview}>{children}</HomeDocument>;
}
