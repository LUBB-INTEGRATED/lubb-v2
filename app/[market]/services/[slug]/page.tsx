import { notFound } from 'next/navigation';
import { ServiceView } from '@/components/pages/views';
import { enterMarket } from '@/lib/site/market-context';
import { MARKET_IDS } from '@/lib/site/markets';
import { pageMeta } from '@/lib/site/meta';
import { SERVICE_SLUG, servicePath } from '@/lib/site/routes';
import type { ServiceId } from '@/lib/site/types';

type Props = { params: Promise<{ market: string; slug: string }> };
const idFor = (slug: string) => (Object.keys(SERVICE_SLUG) as ServiceId[]).find((id) => SERVICE_SLUG[id] === slug);

export const generateStaticParams = () => MARKET_IDS.flatMap((market) => Object.values(SERVICE_SLUG).map((slug) => ({ market, slug })));

export async function generateMetadata({ params }: Props) {
  const s = await enterMarket(params, 'service');
  const id = idFor((await params).slug);
  return id ? pageMeta(servicePath(id), s.service(id).meta) : {};
}

export default async function Page({ params }: Props) {
  const s = await enterMarket(params, 'service');
  const id = idFor((await params).slug);
  if (!id) notFound();
  return <ServiceView lang={s.market.lang} id={id} />;
}
