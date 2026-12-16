import { PackagesView } from '@/components/pages/views';
import { PACKAGES } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('en', ROUTES.packages, PACKAGES.en.meta);

export default function Page() {
  return <PackagesView lang="en" />;
}
