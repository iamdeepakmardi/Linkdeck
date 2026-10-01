import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  serverExternalPackages: [
    "@prisma/client",
    ".prisma/client",
    "@prisma/adapter-pg",
    "pg",
  ],
  async headers() {
    const cspDirectives = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: https:",
      // Core + Zero-Connector Integration Engine embed sources
      "frame-src 'self' https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com https://open.spotify.com https://w.soundcloud.com https://www.loom.com https://challenges.cloudflare.com https://cal.com https://calendly.com https://tally.so https://form.typeform.com https://docs.google.com https://maps.google.com https://www.figma.com https://embed.music.apple.com https://savvycal.com https://codepen.io https://www.tiktok.com https://platform.twitter.com https://www.reddit.com https://codesandbox.io https://stackblitz.com",
      // Public API endpoints for Zero-Connector (GitHub, npm, PyPI, Bluesky, Dev.to)
      "connect-src 'self' https://*.supabase.co https://challenges.cloudflare.com https://api.github.com https://registry.npmjs.org https://pypi.org https://public.api.bsky.app https://dev.to",
      "frame-ancestors 'none'",
    ].join("; ");

    return [
      {
        // Global security headers
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: cspDirectives },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
      {
        // Public pages edge caching rule (§10)
        source: "/:username((?!api|dashboard|login|register|_next|static|favicon.ico).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=300, stale-while-revalidate=3600",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
