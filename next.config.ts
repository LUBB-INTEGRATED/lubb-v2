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
  // The old English-only pages (retired 2026-12) move to their places in the new sitemap.
  async redirects() {
    const map: [string, string][] = [
      ['/about', '/en/company/about'],
      ['/contact', '/en/company/contact'],
      ['/request-a-quote', '/en/company/contact'],
      ['/work', '/en/case-studies'],
      ['/work/:slug', '/en/case-studies'],
      ['/insights', '/en'],
      ['/insights/:slug', '/en'],
      ['/process', '/en/services'],
      ['/industries', '/en/solutions'],
      ['/privacy-policy', '/legal/privacy-policy'],
      ['/terms-and-conditions', '/legal/terms'],
      ['/cookie-policy', '/legal/privacy-policy'],
      ['/services/design-and-branding', '/services/brand-creative'],
      ['/services/website-design-and-development', '/services/web-platforms'],
      ['/services/custom-software-and-web-applications', '/services/web-platforms'],
      ['/services/ai-and-automation', '/services/operations-automation'],
      ['/services/digital-marketing-and-seo', '/services/marketing-content'],
      ['/services/creative-and-content', '/services/visual-production'],
      ['/services/digital-infrastructure', '/services/it-cloud'],
      ['/ar', '/'],
      ['/ar/:path*', '/:path*'],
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
