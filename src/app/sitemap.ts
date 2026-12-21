import { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { services } from '@/lib/services';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.lastReviewed);
  return [
    { url: site.url, lastModified, priority: 1 },
    ...services.map((s) => ({ url: `${site.url}${s.href}`, lastModified, priority: 0.9 })),
    ...['/about-us', '/contact-us', '/privacy-policy', '/terms-and-conditions'].map((route) => ({
      url: `${site.url}${route}`,
      lastModified,
      priority: 0.3,
    })),
  ];
}
