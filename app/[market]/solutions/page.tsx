import { SolutionsHubView } from '@/components/pages/views';
import { SOLUTIONS_HUB } from '@/lib/site/content';
import { enterMarket } from '@/lib/site/market-context';
import { marketParams } from '@/lib/site/markets';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

type Props = { params: Promise<{ market: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => marketParams('solutions');

export async function generateMetadata({ params }: Props) {
  const m = await enterMarket(params);
  return pageMeta(m, 'solutions', ROUTES.solutions, SOLUTIONS_HUB[m.lang].meta);
}

export default async function Page({ params }: Props) {
  const m = await enterMarket(params);
  return <SolutionsHubView lang={m.lang} />;
}
