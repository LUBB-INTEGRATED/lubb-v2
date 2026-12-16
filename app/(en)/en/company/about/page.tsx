import { AboutView } from '@/components/pages/views';
import { ABOUT } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('en', ROUTES.about, ABOUT.en.meta);

export default function Page() {
  return <AboutView lang="en" />;
}
