import { AboutView } from '@/components/pages/views';
import { ABOUT } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('ar', ROUTES.about, ABOUT.ar.meta);

export default function Page() {
  return <AboutView lang="ar" />;
}
