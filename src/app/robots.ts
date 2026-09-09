import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/board', '/board/'],
        disallow: ['/board/search'],
      },
    ],
    sitemap: 'https://bingket-landing.vercel.app/sitemap.xml',
  };
}
