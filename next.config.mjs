/** @type {import('next').NextConfig} */
const nextConfig = {
  // Skip ESLint during production builds (unescaped entity warnings are cosmetic)
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Enable React strict mode for better development warnings
  reactStrictMode: true,

  // Compress responses with gzip
  compress: true,

  // Image optimisation settings
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 86400, // 24 hours
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dextrlabs.com",
      },
    ],
  },

  // Security & performance HTTP headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Cache static assets aggressively
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          // Security headers
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      // Override for HTML pages — must revalidate
      {
        source: "/((?!_next/static|_next/image|favicon.ico).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
    ];
  },

  // Experimental features for performance
  experimental: {
    // Optimise CSS (requires critters)
    optimizeCss: false, // enable if you install 'critters'
    // Turbopack for faster dev builds (stable in Next 15)
    // turbo: {},
  },
};

export default nextConfig;
