import { notFound } from 'next/navigation';
import { ServiceView } from '@/components/pages/views';
import { SERVICE_PAGES } from '@/lib/site/content';
import { enterMarket } from '@/lib/site/market-context';
import { marketsWith } from '@/lib/site/markets';
import { pageMeta } from '@/lib/site/meta';
import { SERVICE_SLUG, servicePath } from '@/lib/site/routes';
import type { ServiceId } from '@/lib/site/types';

type Props = { params: Promise<{ market: string; slug: string }> };
const idFor = (slug: string) => (Object.keys(SERVICE_SLUG) as ServiceId[]).find((id) => SERVICE_SLUG[id] === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return marketsWith('service').flatMap((m) => Object.values(SERVICE_SLUG).map((slug) => ({ market: m.id, slug })));
}

export async function generateMetadata({ params }: Props) {
  const m = await enterMarket(params);
  const id = idFor((await params).slug);
  return id ? pageMeta(m, 'service', servicePath(id), SERVICE_PAGES[id][m.lang].meta) : {};
}

export default async function Page({ params }: Props) {
  const m = await enterMarket(params);
  const id = idFor((await params).slug);
  if (!id) notFound();
  return <ServiceView lang={m.lang} id={id} />;
}
