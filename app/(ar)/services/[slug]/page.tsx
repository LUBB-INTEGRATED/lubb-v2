import { notFound } from 'next/navigation';
import { ServiceView } from '@/components/pages/views';
import { SERVICE_PAGES } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { SERVICE_SLUG, servicePath } from '@/lib/site/routes';
import type { ServiceId } from '@/lib/site/types';

type Props = { params: Promise<{ slug: string }> };
const idFor = (slug: string) => (Object.keys(SERVICE_SLUG) as ServiceId[]).find((id) => SERVICE_SLUG[id] === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.values(SERVICE_SLUG).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const id = idFor((await params).slug);
  return id ? pageMeta('ar', servicePath(id), SERVICE_PAGES[id].ar.meta) : {};
}

export default async function Page({ params }: Props) {
  const id = idFor((await params).slug);
  if (!id) notFound();
  return <ServiceView lang="ar" id={id} />;
}
