import { ContactView } from '@/components/pages/views';
import { CONTACT } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('ar', ROUTES.contact, CONTACT.ar.meta);

export default function Page() {
  return <ContactView lang="ar" />;
}
