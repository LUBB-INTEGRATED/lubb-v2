import { LegalView } from '@/components/pages/views';
import { TERMS } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('en', ROUTES.terms, TERMS.en.meta);

export default function Page() {
  return <LegalView lang="en" page={TERMS.en} path={ROUTES.terms} />;
}
