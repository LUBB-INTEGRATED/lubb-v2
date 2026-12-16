import { SolutionsHubView } from '@/components/pages/views';
import { SOLUTIONS_HUB } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('ar', ROUTES.solutions, SOLUTIONS_HUB.ar.meta);

export default function Page() {
  return <SolutionsHubView lang="ar" />;
}
