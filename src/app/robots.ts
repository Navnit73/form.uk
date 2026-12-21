export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    // No Disallow: /preview carries a noindex meta tag and /forms/*.pdf an X-Robots-Tag (public/_headers).
    // Blocking them here would stop Google seeing those noindex signals.
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
