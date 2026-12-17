import { ServicesHubView } from '@/components/pages/views';
import { SERVICES_HUB } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { ROUTES } from '@/lib/site/routes';

export const metadata = pageMeta('ar', ROUTES.services, SERVICES_HUB.ar.meta);

export default function Page() {
  return <ServicesHubView lang="ar" />;
}
