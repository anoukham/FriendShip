/** @type {import('next').NextConfig} */

const nextConfig = {
  /* config options here */
  serverExternalPackages: [],
  turbopack: {}, // Empty turbopack config to silence warning
  async rewrites() {
    return [
      {
        source: '/how-it-work',
        destination: '/howitWork',
      },
      {
        source: '/find-dream-job',
        destination: '/findJob',
      },
      {
        source: '/companies',
        destination: '/companies',
      },
    ]
  },
  reactCompiler: true,
};

export default nextConfig;
