/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/couple-umrah',
        destination: '/coupleumrahpackage',
        permanent: true,
      },
      {
        source: '/manchesterumrahpackage',
        destination: '/',
        permanent: true,
      },
      {
        source: '/womenumrahpackage',
        destination: '/womens-umrah-packages',
        permanent: true,
      },
      {
        source: '/easter-umrah-package',
        destination: '/easterumrahpackage',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;