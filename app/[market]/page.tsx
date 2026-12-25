import { HomePage } from '@/components/home/HomePage';
import { homeMetadata } from '@/components/home/HomeDocument';
import { enterMarket } from '@/lib/site/market-context';
import { marketParams } from '@/lib/site/markets';

type Props = { params: Promise<{ market: string }> };

export const generateStaticParams = marketParams;

export async function generateMetadata({ params }: Props) {
  await enterMarket(params, 'home');
  return homeMetadata();
}

export default async function Page({ params }: Props) {
  const s = await enterMarket(params, 'home');
  return <HomePage lang={s.market.lang} />;
}
