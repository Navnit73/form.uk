import Link from 'next/link';
import DeedPollForm from '@/components/DeedPollForm';
import StructuredData from '@/components/StructuredData';

const link = 'text-[#1d70b8] underline underline-offset-2 hover:text-[#003078]';

const faqs = [
  { q: 'Is a deed poll made online legally valid?', a: 'Yes. An unenrolled deed poll is valid in England and Wales once you sign it in your new name in front of an independent adult witness. No court, solicitor or registration is needed.' },
  { q: 'Who accepts it?', a: 'HM Passport Office, the DVLA, HMRC, the NHS and most UK banks accept a correctly worded unenrolled deed poll. A small number of organisations prefer an enrolled one, so check if you are unsure.' },
  { q: 'How much does it cost?', a: 'Filling in the form and previewing your deed poll is free. Downloading the ready-to-sign PDF is a one-off £9.99. There is no subscription or account.' },
  { q: 'Can I change my child’s name with this form?', a: 'This form is for people aged 16 or over. For under-16s, see our child deed poll guide, which explains who must give consent.' },
];

const guides: [string, string][] = [
  ['/who-can-witness-a-deed-poll-uk', 'Who can witness it'],
  ['/how-to-change-name-on-passport-uk', 'Update your passport'],
  ['/change-name-on-driving-licence-dvla-uk', 'Update your driving licence'],
  ['/change-name-hmrc-national-insurance-uk', 'Tell HMRC'],
  ['/change-name-on-nhs-records-uk', 'Update NHS records'],
  ['/child-deed-poll-uk', 'Changing a child’s name'],
];

export default function Page() {
  return (
    <>
      <DeedPollForm heading="Make Your Deed Poll Online" />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 text-gray-700 leading-relaxed">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">What happens after you fill in the form</h2>
        <ol className="list-decimal pl-6 space-y-2 mb-10">
          <li><strong>Preview for free.</strong> Check every name and spelling before you pay.</li>
          <li><strong>Download your PDF (£9.99).</strong> It is correctly worded and ready to print on A4.</li>
          <li><strong>Sign in your new name</strong> in front of an independent adult witness who is not a relative.</li>
          <li><strong>Start updating records.</strong> Begin with your passport and driving licence, then your bank, HMRC and GP.</li>
        </ol>

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Accepted by UK organisations</h2>
        <p className="mb-10">
          Your deed poll uses the wording UK organisations expect: it states that you abandon your former name, adopt and use your new name, and require everyone to address you by it. That is the evidence HM Passport Office, the DVLA, HMRC, the NHS and banks ask for.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Next steps guides</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-10">
          {guides.map(([href, label]) => (
            <li key={href}><Link href={href} className={link}>{label}</Link></li>
          ))}
        </ul>

        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Questions</h2>
        <div className="space-y-3">
          {faqs.map(({ q, a }) => (
            <details key={q} className="border border-gray-200 rounded-lg p-5 open:bg-gray-50">
              <summary className="font-semibold text-gray-900 cursor-pointer">{q}</summary>
              <p className="mt-3">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <StructuredData
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: 'UK Deed Poll (unenrolled)',
            serviceType: 'Deed poll name change document',
            areaServed: 'GB',
            provider: { '@type': 'Organization', name: 'Deed Poll UK', url: 'https://deedpolluk.uk' },
            offers: { '@type': 'Offer', price: '9.99', priceCurrency: 'GBP', url: 'https://deedpolluk.uk/change-name-in-uk-by-deedpoll' },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
          },
        ]}
      />
    </>
  );
}
