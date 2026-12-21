import { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url;
  return ['', '/change-name-in-uk-by-deedpoll', '/contact-us', '/privacy-policy', '/terms-and-conditions'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
