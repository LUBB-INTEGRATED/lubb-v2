import { ServicesHubView } from '@/components/pages/views';
import { enterMarket } from '@/lib/site/market-context';
import { marketParams } from '@/lib/site/markets';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

type Props = { params: Promise<{ market: string }> };

export const generateStaticParams = marketParams;

export async function generateMetadata({ params }: Props) {
  const s = await enterMarket(params, 'services');
  return pageMeta(ROUTES.services, s.servicesHub.meta);
}

export default async function Page({ params }: Props) {
  const s = await enterMarket(params, 'services');
  return <ServicesHubView lang={s.market.lang} />;
}
