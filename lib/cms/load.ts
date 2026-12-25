// Reads the CMS for the site. Published content is cached and refreshed the moment the admin publishes (the 'cms' tag,
// app/api/cms/refresh), with an hourly refresh behind it in case that call is missed. Previews read drafts, uncached.
//
// No SUPABASE_URL / SUPABASE_SECRET_KEY: the site runs on the text in the code. With them set, a database error throws,
// so an hourly refresh that fails keeps the last good page instead of falling back to old text.
import 'server-only';
import { cache } from 'react';
import type { DocData, Overrides } from './docs';

export const CMS_TAG = 'cms';

type Row = { id: string; published: DocData | null; draft?: DocData | null; published_at: string | null };
export type Cms = { docs: Overrides; /** when each document was last published */ at: Record<string, string> };

export const loadCms = cache(async (preview: boolean): Promise<Cms> => {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return { docs: {}, at: {} };

  const query = preview ? 'select=id,published,draft,published_at' : 'select=id,published,published_at&published=not.is.null';
  // The headers are part of the cache key. Hosts keep the fetch cache from one build to the next, where the admin's refresh
  // does not reach it: without a mark of its own, a new build could start from content that has since been replaced.
  const headers: Record<string, string> = { apikey: key, 'x-site-build': process.env.SITE_BUILD ?? '' };
  // Legacy service_role keys are JWTs and also go in Authorization; new sb_secret_ keys go in apikey only.
  if (key.startsWith('eyJ')) headers.Authorization = `Bearer ${key}`;
  const read = () =>
    fetch(`${url.replace(/\/$/, '')}/rest/v1/cms_documents?${query}&order=id`, {
      headers,
      signal: AbortSignal.timeout(10_000),
      ...(preview ? { cache: 'no-store' } : { cache: 'force-cache', next: { tags: [CMS_TAG], revalidate: 3600 } }),
    });
  // Once more if the first try fails: right after publishing there is no older page to fall back on.
  let res = await read().catch(() => undefined);
  if (!res || res.status >= 500) res = await read();
  if (!res.ok) throw new Error(`[cms] could not read the content: ${res.status}`);
  const rows = (await res.json()) as Row[];
  return {
    docs: Object.fromEntries(rows.flatMap((r) => ((r.draft ?? r.published) ? [[r.id, (r.draft ?? r.published)!]] : []))),
    at: Object.fromEntries(rows.flatMap((r) => (r.published_at ? [[r.id, r.published_at]] : []))),
  };
});
