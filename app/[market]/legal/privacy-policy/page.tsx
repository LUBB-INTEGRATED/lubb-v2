import { LegalView } from '@/components/pages/views';
import { PRIVACY } from '@/lib/site/content';
import { enterMarket } from '@/lib/site/market-context';
import { marketParams } from '@/lib/site/markets';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

type Props = { params: Promise<{ market: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => marketParams('privacy');

export async function generateMetadata({ params }: Props) {
  const m = await enterMarket(params);
  return pageMeta(m, 'privacy', ROUTES.privacy, PRIVACY[m.lang].meta);
}

export default async function Page({ params }: Props) {
  const m = await enterMarket(params);
  return <LegalView lang={m.lang} page={PRIVACY[m.lang]} path={ROUTES.privacy} />;
}
