export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    // /forms/ holds the blank official PDFs the tools fill in; the form pages are what should rank.
    rules: [{ userAgent: '*', allow: '/', disallow: ['/preview/', '/forms/'] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
