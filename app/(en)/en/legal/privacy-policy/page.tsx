import { LegalView } from '@/components/pages/views';
import { PRIVACY } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('en', ROUTES.privacy, PRIVACY.en.meta);

export default function Page() {
  return <LegalView lang="en" page={PRIVACY.en} path={ROUTES.privacy} />;
}
