import { HomePage } from '@/components/home/HomePage';
import { homeMetadata } from '@/components/home/HomeDocument';
import { enterMarket } from '@/lib/site/market-context';
import { marketParams } from '@/lib/site/markets';

type Props = { params: Promise<{ market: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => marketParams('home');

export async function generateMetadata({ params }: Props) {
  return homeMetadata(await enterMarket(params));
}

export default async function Page({ params }: Props) {
  const m = await enterMarket(params);
  return <HomePage lang={m.lang} />;
}
