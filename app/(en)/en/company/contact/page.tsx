import { ContactView } from '@/components/pages/views';
import { CONTACT } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('en', ROUTES.contact, CONTACT.en.meta);

export default function Page() {
  return <ContactView lang="en" />;
}
