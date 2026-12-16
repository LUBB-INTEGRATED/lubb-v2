// Site-wide settings. The live site answers on www.lubbintegrated.com (Vercel); the bare domain still points
// elsewhere, so canonicals, the sitemap and structured data use the www host. NEXT_PUBLIC_SITE_URL overrides it.
export const SITE_CONFIG = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.lubbintegrated.com').replace(/\/$/, ''),
};
