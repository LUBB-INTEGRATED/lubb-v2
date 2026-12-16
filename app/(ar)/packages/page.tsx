import { PackagesView } from '@/components/pages/views';
import { PACKAGES } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('ar', ROUTES.packages, PACKAGES.ar.meta);

export default function Page() {
  return <PackagesView lang="ar" />;
}
