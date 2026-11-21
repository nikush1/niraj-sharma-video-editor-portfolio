const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.youtube.com https://s.ytimg.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://img.youtube.com https://i.ytimg.com https://www.googletagmanager.com https://*.google-analytics.com; font-src 'self' data:; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; frame-src https://www.youtube.com https://www.youtube-nocookie.com; media-src 'self' https:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests";

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // Send www visitors to the canonical domain. This only takes effect once
  // www.nirajvisuals.in is also added to the Vercel project (so it gets an SSL certificate).
  async redirects() {
    return [{
      source: '/:path*',
      has: [{ type: 'host', value: 'www.nirajvisuals.in' }],
      destination: 'https://nirajvisuals.in/:path*',
      permanent: true,
    }];
  },
  // Security headers for every page. If you add a new third-party embed or script,
  // add its domain to the matching line of the Content-Security-Policy.
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'Content-Security-Policy', value: CSP },
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      ],
    }];
  },
  images: {
    // Only YouTube thumbnails come from another site; everything else is in /public.
    remotePatterns: [
      { protocol: 'https', hostname: 'img.youtube.com' },
    ],
  },
};
export default nextConfig;
