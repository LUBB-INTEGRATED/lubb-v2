import { notFound } from 'next/navigation';
import { SolutionView } from '@/components/pages/views';
import { enterMarket } from '@/lib/site/market-context';
import { MARKET_IDS } from '@/lib/site/markets';
import { pageMeta } from '@/lib/site/meta';
import { SOLUTION_IDS, solutionPath } from '@/lib/site/routes';

type Props = { params: Promise<{ market: string; slug: string }> };
const idFor = (slug: string) => SOLUTION_IDS.find((id) => id === slug);

export const generateStaticParams = () => MARKET_IDS.flatMap((market) => SOLUTION_IDS.map((slug) => ({ market, slug })));

export async function generateMetadata({ params }: Props) {
  const s = await enterMarket(params, 'solution');
  const id = idFor((await params).slug);
  return id ? pageMeta(solutionPath(id), s.solution(id).meta) : {};
}

export default async function Page({ params }: Props) {
  const s = await enterMarket(params, 'solution');
  const id = idFor((await params).slug);
  if (!id) notFound();
  return <SolutionView lang={s.market.lang} id={id} />;
}
