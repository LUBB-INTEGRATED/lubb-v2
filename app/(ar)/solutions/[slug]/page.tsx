import { notFound } from 'next/navigation';
import { SolutionView } from '@/components/pages/views';
import { SOLUTIONS } from '@/lib/site/content';
import { pageMeta } from '@/lib/site/meta';
import { SOLUTION_IDS, solutionPath } from '@/lib/site/routes';
import type { SolutionId } from '@/lib/site/types';

type Props = { params: Promise<{ slug: string }> };
const idFor = (slug: string) => SOLUTION_IDS.find((id) => id === slug) as SolutionId | undefined;

export const dynamicParams = false;
export function generateStaticParams() {
  return SOLUTION_IDS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const id = idFor((await params).slug);
  return id ? pageMeta('ar', solutionPath(id), SOLUTIONS[id].ar.meta) : {};
}

export default async function Page({ params }: Props) {
  const id = idFor((await params).slug);
  if (!id) notFound();
  return <SolutionView lang="ar" id={id} />;
}
