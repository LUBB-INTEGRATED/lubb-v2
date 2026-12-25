// The admin calls this after publishing, so the change is on the site at once.
import { revalidateTag } from 'next/cache';
import { CMS_TAG } from '@/lib/cms/load';
import { isBearer } from '@/lib/cms/signature';

export async function POST(req: Request) {
  if (!isBearer(process.env.CMS_SECRET, req.headers.get('authorization'))) return Response.json({ ok: false }, { status: 401 });
  revalidateTag(CMS_TAG);
  return Response.json({ ok: true });
}
