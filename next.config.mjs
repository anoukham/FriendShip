/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  async rewrites() {
    return [
      {
        // Khi user gõ link này trên trình duyệt
        source: '/how-it-work',
        // Next.js sẽ âm thầm lấy nội dung từ folder này
        destination: '/howitWork',
      },
    ]
  },
  reactCompiler: true,
};

export default nextConfig;
