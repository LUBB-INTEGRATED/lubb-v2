import { notFound } from 'next/navigation';
import { CaseView } from '@/components/pages/views';
import { CASES } from '@/lib/site/content';
import { enterMarket } from '@/lib/site/market-context';
import { marketsWith } from '@/lib/site/markets';
import { pageMeta } from '@/lib/site/meta';
import { casePath } from '@/lib/site/routes';

type Props = { params: Promise<{ market: string; slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return marketsWith('case').flatMap((m) => CASES[m.lang].map((c) => ({ market: m.id, slug: c.slug })));
}

export async function generateMetadata({ params }: Props) {
  const m = await enterMarket(params);
  const slug = (await params).slug;
  const cs = CASES[m.lang].find((c) => c.slug === slug);
  return cs ? pageMeta(m, 'case', casePath(cs.slug), cs.meta) : {};
}

export default async function Page({ params }: Props) {
  const m = await enterMarket(params);
  const slug = (await params).slug;
  if (!CASES[m.lang].some((c) => c.slug === slug)) notFound();
  return <CaseView lang={m.lang} slug={slug} />;
}
