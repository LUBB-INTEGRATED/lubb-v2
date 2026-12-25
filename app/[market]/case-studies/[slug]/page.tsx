import { notFound } from 'next/navigation';
import { CaseView } from '@/components/pages/views';
import { CODE_CASES } from '@/lib/cms/docs';
import { enterMarket } from '@/lib/site/market-context';
import { MARKET_IDS } from '@/lib/site/markets';
import { pageMeta } from '@/lib/site/meta';
import { casePath } from '@/lib/site/routes';

type Props = { params: Promise<{ market: string; slug: string }> };

export const generateStaticParams = () => MARKET_IDS.flatMap((market) => CODE_CASES.map((slug) => ({ market, slug })));

async function enter({ params }: Props) {
  const s = await enterMarket(params, 'case');
  const { slug } = await params;
  const study = s.cases.find((c) => c.slug === slug);
  if (!study) notFound();
  return { lang: s.market.lang, study };
}

export async function generateMetadata(props: Props) {
  const { study } = await enter(props);
  return pageMeta(casePath(study.slug), study.meta);
}

export default async function Page(props: Props) {
  const { lang, study } = await enter(props);
  return <CaseView lang={lang} slug={study.slug} />;
}
