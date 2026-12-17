import { LegalView } from '@/components/pages/views';
import { TERMS } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('ar', ROUTES.terms, TERMS.ar.meta);

export default function Page() {
  return <LegalView lang="ar" page={TERMS.ar} path={ROUTES.terms} />;
}
