import StructuredData from '@/components/StructuredData';

export type FaqItem = { q: string; a: string };

// Renders the questions and the matching FAQPage schema from one list, so they never drift apart.
export default function Faq({ items, heading = 'Frequently asked questions' }: { items: FaqItem[]; heading?: string }) {
  return (
    <section className="bg-gray-100 py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6">{heading}</h2>
        <div className="space-y-3">
          {items.map(({ q, a }) => (
            <details key={q} className="bg-white border border-gray-200 p-5 group">
              <summary className="font-bold text-lg cursor-pointer">
                <h3 className="inline">{q}</h3>
              </summary>
              <p className="mt-3 text-gray-800">{a}</p>
            </details>
          ))}
        </div>
      </div>
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        }}
      />
    </section>
  );
}
