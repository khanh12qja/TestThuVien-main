import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/admin/', // Chặn Google quét trang quản trị để bảo mật
    },
    sitemap: 'https://luxglasshome.vn/sitemap.xml',
  };
}
