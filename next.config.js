const oldUrlMapping = require('./public/oldurl_mapping.json');

module.exports = {
  devIndicators: {
    autoPrerender: false,
  },
  images: {
    unoptimized: true
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },

  // Self-hosted font files never change in place (rename the file to update),
  // so they can be cached for a year like _next/static assets.
  async headers() {
    return [
      {
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },

  async redirects() {
    const mappedUrlRedirects = Object.entries(oldUrlMapping).map(([oldSlug, newSlug]) => ({
      source: `/${oldSlug}`,
      has: [
        {
          type: 'host',
          value: 'www.blumenit.com',
        },
      ],
      destination: `https://blumenit.com/${newSlug}`,
      permanent: true,
    }));

    return [
      ...mappedUrlRedirects,
      {
        source: '/:path((?!product(?:/|$)).*)',
        has: [
          {
            type: 'host',
            value: 'www.blumenit.com',
          },
        ],
        destination: 'https://blumenit.com/:path*',
        permanent: true,
      },
    ];
  },
};
