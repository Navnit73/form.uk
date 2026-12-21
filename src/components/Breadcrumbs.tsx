import Link from 'next/link';
import StructuredData from '@/components/StructuredData';
import { site } from '@/lib/site';

// Visible breadcrumb trail plus BreadcrumbList schema. The last item is the current page.
export default function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const trail = [{ name: 'Home', href: '/' }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 text-sm">
        <ol className="flex flex-wrap items-center gap-1 text-gray-600">
          {trail.map((item, i) => (
            <li key={item.href} className="flex items-center gap-1">
              {i > 0 && <span aria-hidden="true">›</span>}
              {i === trail.length - 1 ? (
                <span aria-current="page" className="text-gray-900">{item.name}</span>
              ) : (
                <Link href={item.href} className="inline-flex items-center min-h-11 underline underline-offset-2 hover:text-[#1d70b8]">{item.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: trail.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.name,
            item: `${site.url}${item.href === '/' ? '' : item.href}`,
          })),
        }}
      />
    </>
  );
}
