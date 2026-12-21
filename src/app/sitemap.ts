import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://deedpolluk.uk';
  return ['', '/change-name-in-uk-by-deedpoll', '/contact-us', '/privacy-policy', '/terms-and-conditions'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));
}
