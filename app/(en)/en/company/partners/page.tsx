import { PartnersView } from '@/components/pages/views';
import { PARTNERS } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('en', ROUTES.partners, PARTNERS.en.meta);

export default function Page() {
  return <PartnersView lang="en" />;
}
