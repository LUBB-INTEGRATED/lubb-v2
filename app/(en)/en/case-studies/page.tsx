import { CaseHubView } from '@/components/pages/views';
import { CASE_HUB } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('en', ROUTES.cases, CASE_HUB.en.meta);

export default function Page() {
  return <CaseHubView lang="en" />;
}
