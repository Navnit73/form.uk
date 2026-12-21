import Link from 'next/link';
import FormCta from "@/components/FormCta";
import Breadcrumbs from '@/components/Breadcrumbs';
import DeedPollForm from '@/components/DeedPollForm';
import Faq, { type FaqItem } from '@/components/Faq';
import StructuredData from '@/components/StructuredData';
import { formatPrice, site } from '@/lib/site';
import { service } from '@/lib/services';

const S = service('deed-poll');
const PRICE = formatPrice(S.pricePence);
const GOV_GUIDE = 'https://www.gov.uk/change-name-deed-poll';
const GOV_CHILD = 'https://www.gov.uk/change-name-deed-poll/change-a-childs-name';
const link = 'text-[#1d70b8] underline underline-offset-2 hover:text-[#003078]';

const faqs: FaqItem[] = [
  { q: 'Is a deed poll made from a template legally valid?', a: 'Yes. An unenrolled deed poll is valid in England and Wales once you sign it in your old and new names in front of a witness. No court, solicitor or registration is needed.' },
  { q: 'Who accepts it?', a: 'HM Passport Office, the DVLA, HMRC, the NHS and most UK banks accept a correctly worded unenrolled deed poll. A small number of organisations prefer an enrolled one, so check if you are unsure.' },
  { q: 'How much does it cost?', a: `Filling in the template and previewing your deed poll is free. Downloading the ready-to-sign PDF is a one-off ${PRICE}. There is no subscription or account.` },
  { q: 'Who can use this template?', a: 'British citizens aged 16 or over. The wording declares that you are a British citizen, so if you are not, get advice before using it.' },
  { q: 'Can I change my child’s name with this template?', a: 'No. This template is for people aged 16 or over. For a child under 16, everyone with parental responsibility must agree; GOV.UK explains the process for changing a child’s name.' },
  { q: 'What is the difference between an enrolled and an unenrolled deed poll?', a: 'An enrolled deed poll is registered with the Royal Courts of Justice, which costs a fee and makes the change public in The Gazette. An unenrolled deed poll, like this one, is not registered but is accepted by most organisations.' },
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: S.name, href: S.href }]} />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-4">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          UK Deed Poll Template <span className="text-[#1d70b8]">to Change Your Name</span>
        </h1>
        <p className="text-lg sm:text-xl max-w-3xl text-gray-800">
          Fill in our deed poll template with your old and new names and your witnesses. We set it out with the standard
          wording UK organisations accept, ready to print and sign.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-bold text-sm md:text-base">
          <li>✓ England and Wales</li>
          <li>✓ Accepted by HM Passport Office and DVLA</li>
          <li>✓ Free preview · {PRICE} to download</li>
        </ul>
        <FormCta href="#create-deed-poll" label="Fill in your deed poll" note="Free preview. Takes about 2 minutes." />
        <p className="text-sm text-gray-600 max-w-3xl">
          There is no official government deed poll form for an unenrolled deed poll; this is our template. You can also
          write your own using the guidance on <a href={GOV_GUIDE} rel="noopener" className={link}>GOV.UK</a>.
        </p>
      </section>

      <DeedPollForm embedded heading="Fill in your deed poll" />

      <article className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-14 text-base sm:text-lg leading-relaxed space-y-4">
        <h2 className="text-2xl sm:text-3xl font-bold">What happens after you fill in the template</h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li><strong>Preview for free.</strong> Check every name and spelling before you pay.</li>
          <li><strong>Download your PDF ({PRICE}).</strong> It is correctly worded and ready to print on A4.</li>
          <li><strong>Sign in your old and new names</strong> in front of an independent adult witness who is not a relative.</li>
          <li><strong>Start updating records.</strong> Begin with your passport and driving licence, then your bank, HMRC and GP.</li>
        </ol>

        <h2 className="text-2xl sm:text-3xl font-bold pt-4">What a deed poll must say</h2>
        <p>
          A deed poll is a legal promise to use your new name. The template states that you abandon your former name, will
          use your new name at all times, and require everyone to address you by it. Those three statements are the
          evidence HM Passport Office, the DVLA, HMRC, the NHS and banks look for.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold pt-4">Who to tell once it is signed</h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>HM Passport Office, to renew your passport in your new name</li>
          <li>DVLA, for your driving licence and vehicle log book</li>
          <li>HMRC and your employer, for tax and National Insurance</li>
          <li>Your bank, building society and pension providers</li>
          <li>Your GP surgery, council (for council tax and the electoral register) and utility companies</li>
        </ul>
        <p>
          Changing a child&apos;s name has different rules; see the{' '}
          <a href={GOV_CHILD} rel="noopener" className={link}>GOV.UK guidance on changing a child&apos;s name</a>. Need a
          different document? See our <Link href="/" className={link}>other UK forms</Link>.
        </p>
      </article>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <FormCta href="#create-deed-poll" label="Fill in your deed poll now" />
      </div>

      <Faq items={faqs} heading="Deed poll template questions" />

      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: S.name,
          serviceType: 'Unenrolled deed poll name change document',
          url: `${site.url}${S.href}`,
          areaServed: [{ '@type': 'Country', name: 'England' }, { '@type': 'Country', name: 'Wales' }],
          provider: { '@type': 'Organization', name: site.name, url: site.url },
          offers: { '@type': 'Offer', price: (S.pricePence / 100).toFixed(2), priceCurrency: 'GBP', url: `${site.url}${S.href}` },
        }}
      />
    </>
  );
}
