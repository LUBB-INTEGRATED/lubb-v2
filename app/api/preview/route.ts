// Opens a page with its unpublished changes. Only the admin can make a link that works (lib/cms/signature.ts).
import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { previewPath } from '@/lib/cms/signature';

export async function GET(req: Request) {
  const path = previewPath(process.env.CMS_SECRET, new URL(req.url).searchParams);
  if (!path) return new Response('This preview link has expired. Open the preview again from the admin.', { status: 403, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  (await draftMode()).enable();
  redirect(path);
}
