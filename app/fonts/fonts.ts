import localFont from 'next/font/local';

// Thmanyah, LUBB's brand faces (Arabic and Latin), self-hosted. Every face listed here is preloaded on every
// page, so list only faces the CSS uses: Sans Black is left out (900 is always set in the serif display face).
export const thmanyahSans = localFont({
  src: [
    { path: './thmanyah/thmanyahsans-Regular.woff2', weight: '400', style: 'normal' },
    { path: './thmanyah/thmanyahsans-Medium.woff2', weight: '500', style: 'normal' },
    { path: './thmanyah/thmanyahsans-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-t-sans',
  display: 'swap',
  fallback: ['system-ui', 'Segoe UI', 'Tahoma', 'sans-serif'],
});

export const thmanyahSerif = localFont({
  src: [
    { path: './thmanyah/thmanyahserifdisplay-Bold.woff2', weight: '700', style: 'normal' },
    { path: './thmanyah/thmanyahserifdisplay-Black.woff2', weight: '900', style: 'normal' },
  ],
  variable: '--font-t-serif',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});
