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
    return [
      {
        source: '/:path*',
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
