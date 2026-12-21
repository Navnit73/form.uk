import { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { services } from '@/lib/services';

export const dynamic = 'force-static';

// Last real content change of each non-form page (YYYY-MM-DD). Bump a date only when that page changes,
// so Google keeps trusting lastmod. Form pages use their own lastReviewed in services.ts.
const PAGES: [route: string, updated: string][] = [
  ['', '2026-12-21'],
  ['/about-us', '2026-12-21'],
  ['/contact-us', '2026-12-21'],
  ['/privacy-policy', '2026-12-21'],
  ['/terms-and-conditions', '2026-12-21'],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...services.map((s): [string, string] => [s.href, s.lastReviewed])].map(([route, updated]) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(updated),
  }));
}
