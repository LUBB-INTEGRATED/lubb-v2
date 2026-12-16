import { ServicesHubView } from '@/components/pages/views';
import { SERVICES_HUB } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('en', ROUTES.services, SERVICES_HUB.en.meta);

export default function Page() {
  return <ServicesHubView lang="en" />;
}
