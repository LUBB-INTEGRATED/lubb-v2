import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  // Every page lives under its market (/ar-sa, /en-sa: lib/site/markets.ts). Old URLs move there permanently, each
  // straight to its final URL (no chains). Specific rules first: Next.js applies the first match.
  async redirects() {
    const map: [string, string][] = [
      // '/' is the main market, Saudi Arabic (DEFAULT_MARKET in lib/site/markets.ts). No picker, no redirect by IP
      // or browser language: every visitor and crawler gets the same answer.
      ['/', '/ar-sa'],
      // The old English-only pages (retired 2026-12).
      ['/about', '/en-sa/company/about'],
      ['/contact', '/en-sa/company/contact'],
      ['/request-a-quote', '/en-sa/company/contact'],
      ['/work', '/en-sa/case-studies'],
      ['/work/:slug', '/en-sa/case-studies'],
      ['/insights', '/en-sa'],
      ['/insights/:slug', '/en-sa'],
      ['/process', '/en-sa/services'],
      ['/industries', '/en-sa/solutions'],
      ['/privacy-policy', '/ar-sa/legal/privacy-policy'],
      ['/terms-and-conditions', '/ar-sa/legal/terms'],
      ['/cookie-policy', '/ar-sa/legal/privacy-policy'],
      ['/services/design-and-branding', '/ar-sa/services/brand-creative'],
      ['/services/website-design-and-development', '/ar-sa/services/web-platforms'],
      ['/services/custom-software-and-web-applications', '/ar-sa/services/web-platforms'],
      ['/services/ai-and-automation', '/ar-sa/services/operations-automation'],
      ['/services/digital-marketing-and-seo', '/ar-sa/services/marketing-content'],
      ['/services/creative-and-content', '/ar-sa/services/visual-production'],
      ['/services/digital-infrastructure', '/ar-sa/services/it-cloud'],
      // English lived under /en until the markets (2026-12).
      ['/en', '/en-sa'],
      ['/en/:path*', '/en-sa/:path*'],
      ['/ar', '/ar-sa'],
      ['/ar/:path*', '/ar-sa/:path*'],
      // Arabic lived at the root.
      ...['services', 'solutions', 'packages', 'case-studies', 'company', 'legal'].flatMap((s): [string, string][] => [
        [`/${s}`, `/ar-sa/${s}`],
        [`/${s}/:path*`, `/ar-sa/${s}/:path*`],
      ]),
    ];
    return map.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  // Public images and the motion kit have no content hash in their names, so they get a week of caching with
  // background revalidation rather than a year. Hashed /_next/static files are already immutable.
  async headers() {
    const week = 'public, max-age=604800, stale-while-revalidate=86400';
    return ['/clients/:path*', '/brand/:path*', '/assets/:path*'].map((source) => ({
      source,
      headers: [{ key: 'Cache-Control', value: week }],
    }));
  },
  // Written into the server code: marks the cached CMS content as this build's own (lib/cms/load.ts).
  env: { SITE_BUILD: String(Date.now()) },
  trailingSlash: false,
  output: 'standalone',
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
