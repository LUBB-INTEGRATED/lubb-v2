import { notFound } from 'next/navigation';
import { SolutionView } from '@/components/pages/views';
import { SOLUTIONS } from '@/lib/site/content';
import { enterMarket } from '@/lib/site/market-context';
import { marketsWith } from '@/lib/site/markets';
import { pageMeta } from '@/lib/site/meta';
import { SOLUTION_IDS, solutionPath } from '@/lib/site/routes';
import type { SolutionId } from '@/lib/site/types';

type Props = { params: Promise<{ market: string; slug: string }> };
const idFor = (slug: string) => SOLUTION_IDS.find((id) => id === slug) as SolutionId | undefined;

export const dynamicParams = false;
export function generateStaticParams() {
  return marketsWith('solution').flatMap((m) => SOLUTION_IDS.map((slug) => ({ market: m.id, slug })));
}

export async function generateMetadata({ params }: Props) {
  const m = await enterMarket(params);
  const id = idFor((await params).slug);
  return id ? pageMeta(m, 'solution', solutionPath(id), SOLUTIONS[id][m.lang].meta) : {};
}

export default async function Page({ params }: Props) {
  const m = await enterMarket(params);
  const id = idFor((await params).slug);
  if (!id) notFound();
  return <SolutionView lang={m.lang} id={id} />;
}
