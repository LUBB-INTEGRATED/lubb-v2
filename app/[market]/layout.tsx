import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/components.css';
import '../styles/home.css';
import '../styles/pages.css';
import { HomeDocument, homeMetadata, homeViewport } from '@/components/home/HomeDocument';
import { enterMarket } from '@/lib/site/market-context';
import { publishedMarkets } from '@/lib/site/markets';

type Props = { params: Promise<{ market: string }> };

// Only live markets are built; any other first segment is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => publishedMarkets().map((m) => ({ market: m.id }));

export async function generateMetadata({ params }: Props) {
  return homeMetadata(await enterMarket(params));
}

export const viewport = homeViewport;

/** The root layout for every market: <html lang dir> come from the market. */
export default async function MarketLayout({ params, children }: Props & { children: React.ReactNode }) {
  const market = await enterMarket(params);
  return <HomeDocument market={market}>{children}</HomeDocument>;
}
