import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pub-ce1a524f861f4062a6ec96dd100c4aec.r2.dev',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
    minimumCacheTTL: 60 * 60 * 24 * 7, // 7일
    formats: ['image/avif', 'image/webp'],
  },
  // 라운지 → 게시판 이름 변경. 이미 색인된 /lounge 주소를 살려둔다.
  async redirects() {
    return [
      { source: '/lounge', destination: '/board', permanent: true },
      { source: '/lounge/:path*', destination: '/board/:path*', permanent: true },
    ];
  },
};

export default nextConfig;
