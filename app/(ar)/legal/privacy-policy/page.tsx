import { LegalView } from '@/components/pages/views';
import { PRIVACY } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('ar', ROUTES.privacy, PRIVACY.ar.meta);

export default function Page() {
  return <LegalView lang="ar" page={PRIVACY.ar} path={ROUTES.privacy} />;
}
