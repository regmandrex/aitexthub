/**
 * Next.js configuration for AI Text Cleanup Tools.
 */
const nextConfig = {
  experimental: {
    inlineCss: true,
    cpus: 4,
  },
  images: {
    deviceSizes: [640, 828, 1080, 1200],
    imageSizes: [16, 32, 64, 128, 256],
    minimumCacheTTL: 2592000,
  },
  async headers() {
    return [
      {
        // API routes must never be edge-cached
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/api/auth/error',
        destination: '/auth-error',
        permanent: false,
      },
      {
        source: '/index',
        destination: '/',
        permanent: true,
      },
      // Legacy model watermark remover slugs -> watermark cleaner slugs
      ...[
        'claude',
        'mistral',
        'deepseek',
        'grok',
        'gemini',
        'perplexity',
        'llama',
      ].map((model) => ({
        source: `/${model}-watermark-remover`,
        destination: `/${model}-watermark-cleaner`,
        permanent: true,
      })),
      // Strip legacy locale prefixes (site is English-only at root paths)
      {
        source: '/:locale(es|fr|ko|zh-cn|en)/:path*',
        destination: '/:path*',
        permanent: true,
      },
      {
        source: '/:locale(es|fr|ko|zh-cn|en)',
        destination: '/',
        permanent: true,
      },
      {
        source: '/all-tools',
        destination: '/ai-tools',
        permanent: true,
      },
      {
        source: '/blog/gpt-cleanup-vs-manual-editing',
        destination: '/blog/ai-text-cleanup-vs-manual-editing',
        permanent: true,
      },
      {
        source: '/blog/sample-old-wordpress-url/',
        destination: '/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
