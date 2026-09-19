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
