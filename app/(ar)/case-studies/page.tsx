import { CaseHubView } from '@/components/pages/views';
import { CASE_HUB } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('ar', ROUTES.cases, CASE_HUB.ar.meta);

export default function Page() {
  return <CaseHubView lang="ar" />;
}
