/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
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
