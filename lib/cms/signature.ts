// The site and the admin are separate projects. They share one secret (CMS_SECRET), used for two things: a preview link
// only the admin can make, and the call that refreshes the site after publishing.
import { createHmac, timingSafeEqual } from 'node:crypto';

const same = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};
const sign = (secret: string, path: string, until: number) => createHmac('sha256', secret).update(`preview\n${path}\n${until}`).digest('hex');

/** A page on this site, market first: /ar-sa, /en-sa/services/it-cloud. Nothing that could lead to another site. */
export const isSitePath = (path: string) => /^\/[a-z]{2}-[a-z]{2}(\/[a-z0-9-]+)*$/.test(path);

/** The link that opens a page with its unpublished changes. It works for ten minutes. */
export function previewUrl(site: string, secret: string, path: string, now = Date.now()): string {
  const until = now + 10 * 60_000;
  return `${site.replace(/\/$/, '')}/api/preview?${new URLSearchParams({ to: path, until: String(until), sig: sign(secret, path, until) })}`;
}

export function previewPath(secret: string | undefined, q: URLSearchParams, now = Date.now()): string | undefined {
  const path = q.get('to') ?? '';
  const until = Number(q.get('until'));
  if (!secret || secret.length < 32 || !isSitePath(path) || !(until > now)) return undefined;
  return same(sign(secret, path, until), q.get('sig') ?? '') ? path : undefined;
}

export const isBearer = (secret: string | undefined, header: string | null) => Boolean(secret && secret.length >= 32 && header && same(header, `Bearer ${secret}`));
