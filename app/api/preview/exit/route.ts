// Leaves the preview and shows the same page as visitors see it.
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { isSitePath } from '@/lib/cms/signature';

export async function GET(req: Request) {
  (await draftMode()).disable();
  const to = new URL(req.url).searchParams.get('to') ?? '';
  redirect(isSitePath(to) ? to : '/');
}
