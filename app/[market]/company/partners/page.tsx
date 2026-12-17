import { PartnersView } from '@/components/pages/views';
import { PARTNERS } from '@/lib/site/content';
import { enterMarket } from '@/lib/site/market-context';
import { marketParams } from '@/lib/site/markets';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

type Props = { params: Promise<{ market: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => marketParams('partners');

export async function generateMetadata({ params }: Props) {
  const m = await enterMarket(params);
  return pageMeta(m, 'partners', ROUTES.partners, PARTNERS[m.lang].meta);
}

export default async function Page({ params }: Props) {
  const m = await enterMarket(params);
  return <PartnersView lang={m.lang} />;
}
