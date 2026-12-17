import { notFound } from 'next/navigation';
import { CaseView } from '@/components/pages/views';
import { CASES } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { casePath } from '@/lib/site/routes';

type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => CASES.ar.find((c) => c.slug === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return CASES.ar.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const cs = find((await params).slug);
  return cs ? pageMeta('ar', casePath(cs.slug), cs.meta) : {};
}

export default async function Page({ params }: Props) {
  const cs = find((await params).slug);
  if (!cs) notFound();
  return <CaseView lang="ar" slug={cs.slug} />;
}
