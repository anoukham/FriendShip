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
        source: '/find-jobs',
        destination: '/findJob',
      },
    ]
  },
  reactCompiler: true,
};

export default nextConfig;
