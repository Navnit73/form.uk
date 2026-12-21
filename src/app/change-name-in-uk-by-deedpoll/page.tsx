
import Link from 'next/link';
import FormCta from "@/components/FormCta";
import Breadcrumbs from '@/components/Breadcrumbs';
import DeedPollForm from '@/components/DeedPollForm';
import Faq, { type FaqItem } from '@/components/Faq';
import StructuredData from '@/components/StructuredData';
import { formatDate, formatPrice, site } from '@/lib/site';
import { service } from '@/lib/services';

const S = service('deed-poll');
const PRICE = formatPrice(S.pricePence);

const GOV_GUIDE = 'https://www.gov.uk/change-name-deed-poll';
const GOV_CHILD = 'https://www.gov.uk/change-name-deed-poll/change-a-childs-name';
const GOV_OWN = 'https://www.gov.uk/change-name-deed-poll/make-unenrolled-deed-poll';
const GOV_ENROL = 'https://www.gov.uk/change-name-deed-poll/enrol-a-deed-poll-with-the-courts';
const GOV_PASSPORT = 'https://www.gov.uk/changing-passport-information';
const GOV_DVLA = 'https://www.gov.uk/change-name-driving-licence';

const link =
  'text-[#1d70b8] underline underline-offset-2 hover:text-[#003078]';

const faqs: FaqItem[] = [
  {
    q: 'Can I use a free deed poll template in the UK?',
    a: 'Yes. You can write your own unenrolled deed poll using the wording published by GOV.UK. Our online template helps you enter your old name, new name and witness details and preview the document before downloading the formatted PDF.'
  },
  {
    q: 'Is an unenrolled deed poll template legally valid?',
    a: 'An unenrolled deed poll can be used as evidence of a name change once it has been correctly completed, dated and signed. GOV.UK provides instructions for making your own deed poll. Organisations may have their own evidence requirements, so check before submitting it.'
  },
  {
    q: 'Can I print my deed poll at home?',
    a: 'Yes. After completing the template, download the PDF and print it on A4 paper. Check all names, addresses and spellings before signing the document in front of your witnesses.'
  },
  {
    q: 'How much does this deed poll template cost?',
    a: `You can complete the form and preview your document for free. The ready-to-print PDF costs ${PRICE} as a one-off payment. There is no recurring subscription. You can also write your own deed poll using the free GOV.UK wording.`
  },
  {
    q: 'How many witnesses are needed for an unenrolled deed poll?',
    a: 'GOV.UK instructs you to use two witnesses aged 18 or over. Both witnesses should provide their names, addresses and signatures. Some organisations may not accept witnesses who live at the same address as you or are close relatives.'
  },
  {
    q: 'What is the difference between an enrolled and unenrolled deed poll?',
    a: 'An unenrolled deed poll is not registered with the courts and can be made yourself from age 16. An enrolled deed poll is registered with the High Court, is available to adults aged 18 or over, and places details of the name change and address on public record. Enrolling currently costs £53.05.'
  },
  {
    q: 'Can I change my surname using a deed poll?',
    a: 'Yes. A deed poll can be used to change your first name, middle name, surname or your full name. You can also add, remove or change the spelling of names, subject to the rules for acceptable names.'
  },
  {
    q: 'Do I need a deed poll to change my surname after marriage?',
    a: 'Usually not. You can generally use your marriage or civil partnership certificate as evidence when asking organisations to update your surname. Some organisations may request additional evidence.'
  },
  {
    q: 'Can I use a deed poll to change my passport name?',
    a: 'A deed poll can be evidence of a name change for a British passport application. HM Passport Office may also require evidence that you use your new name for official purposes. Check the current passport application requirements before applying.'
  },
  {
    q: 'Can I use this template to change a child’s name?',
    a: 'This template is designed for adults and young people aged 16 or over making their own unenrolled deed poll. Children under 16 need a different process involving parental responsibility and, where necessary, a court order. GOV.UK explains the requirements.'
  },
  {
    q: 'Can I use an unenrolled deed poll outside England and Wales?',
    a: 'The rules and procedures for changing your name differ between parts of the UK. This template is designed for the England and Wales process. If you were born in Scotland or live permanently overseas, check the applicable rules before using it.'
  }
];

export default function Page() {
  return (
    <>
      <Breadcrumbs items={[{ name: S.name, href: S.href }]} />

      {/* Main page introduction */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-4">

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          UK Deed Poll Template to Change Your Name
        </h1>

        <p className="text-lg sm:text-xl max-w-3xl text-gray-800">
          Create an unenrolled deed poll using our online template.
          Enter your current name, the name you want to use and your
          witness details. Preview your document for free, then download
          a printable PDF to check, print and sign.
        </p>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-bold text-sm md:text-base">
          <li>✓ England and Wales</li>
          <li>✓ Unenrolled deed poll</li>
          <li>✓ Free online preview</li>
          <li>✓ Printable A4 PDF</li>
        </ul>

        <FormCta
          href="#create-deed-poll"
          label="Create your deed poll"
          note="Free preview · No subscription"
        />

        <p className="text-sm text-gray-600 max-w-3xl">
          This is an independent deed poll template, not an official
          government form. You can also make your own document using
          the free wording and instructions published on{' '}
          <a href={GOV_GUIDE} rel="noopener noreferrer" className={link}>
            GOV.UK
          </a>.
        </p>
      </section>

      {/* Interactive deed poll form */}
      <DeedPollForm
        embedded
        heading="Create your unenrolled deed poll"
      />

      <article className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-14 text-base sm:text-lg leading-relaxed space-y-5">

        {/* How it works */}
        <h2 className="text-2xl sm:text-3xl font-bold">
          How to make a deed poll using this template
        </h2>

        <p>
          A deed poll is a document used to formally record your decision
          to give up your previous name and use a new one. An unenrolled
          deed poll does not need to be registered with the courts.
          If you are aged 16 or over, you can make your own in England
          and Wales.
        </p>

        <ol className="list-decimal pl-6 space-y-2">
          <li>
            <strong>Enter your current name.</strong> Provide your full
            existing name, including middle names where applicable.
          </li>
          <li>
            <strong>Enter your new name.</strong> Check the spelling
            carefully, including any changes to your first name,
            middle name or surname.
          </li>
          <li>
            <strong>Add your witness details.</strong> GOV.UK requires
            two witnesses aged 18 or over for its own deed poll process.
          </li>
          <li>
            <strong>Preview your document.</strong> Check every detail
            before downloading.
          </li>
          <li>
            <strong>Download and print.</strong> Get your PDF for
            printing on A4 paper.
          </li>
          <li>
            <strong>Sign your deed poll.</strong> Follow the signing
            instructions and have both witnesses sign the document.
          </li>
        </ol>

        <FormCta
          href="#create-deed-poll"
          label="Start your deed poll"
          note={`Free preview · ${PRICE} for the PDF`}
        />

        {/* Free printable template */}
        <h2 className="text-2xl sm:text-3xl font-bold pt-4">
          Free printable deed poll template
        </h2>

        <p>
          If you are looking for a free printable deed poll template,
          you have two options. You can write your own document using
          the sample wording on GOV.UK, or use an online template to
          organise your information into a ready-to-print document.
        </p>

        <p>
          Our template provides an online preview before payment.
          The downloadable PDF is formatted for A4 printing and
          contains the information entered in the form.
        </p>

        <p>
          There is no requirement to purchase a template to change
          your name. GOV.UK provides free instructions and example
          wording for people making their own unenrolled deed poll.
          Read the{' '}
          <a href={GOV_OWN} rel="noopener noreferrer" className={link}>
            official instructions for making an unenrolled deed poll
          </a>.
        </p>

        {/* Document contents */}
        <h2 className="text-2xl sm:text-3xl font-bold pt-4">
          What information should a deed poll contain?
        </h2>

        <p>
          A properly prepared deed poll should clearly identify your
          previous name and the new name you intend to use. It should
          also record your declaration and the details of the people
          witnessing your signature.
        </p>

        <p>
          GOV.UK provides example wording for a name change deed.
          It includes a declaration that you have given up your
          previous name and adopted your new name for all purposes.
          The document also records the signing date and signatures.
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>Your previous full name.</li>
          <li>Your new full name.</li>
          <li>Your address.</li>
          <li>The declaration adopting your new name.</li>
          <li>The date the deed is signed.</li>
          <li>The signatures of you and your witnesses.</li>
        </ul>

        {/* Name requirements */}
        <h2 className="text-2xl sm:text-3xl font-bold pt-4">
          What names can you choose?
        </h2>

        <p>
          You can use a deed poll to change your first name, middle
          name or surname. You can also add or remove names, change
          the spelling or introduce a hyphenated surname.
        </p>

        <p>
          GOV.UK states that your new name must be pronounceable,
          must not be offensive or against the public interest,
          and must not contain numbers or symbols. There are
          exceptions for recognised punctuation in established
          names, such as O’Hara, and hyphenated names.
        </p>

        <p>
          A deed poll cannot be used simply to change capitalisation
          or change a title such as Mr, Mrs, Sir or Doctor.
          See the{' '}
          <a href={GOV_GUIDE} rel="noopener noreferrer" className={link}>
            GOV.UK name change guidance
          </a>{' '}
          for the full requirements.
        </p>

        {/* Enrolled vs unenrolled */}
        <h2 className="text-2xl sm:text-3xl font-bold pt-4">
          Unenrolled vs enrolled deed poll
        </h2>

        <p>
          When changing your name, you may come across two types
          of deed poll. The main difference is whether your name
          change is registered with the courts.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-base border-collapse">
            <caption className="sr-only">
              Comparison of unenrolled and enrolled deed polls
            </caption>
            <thead>
              <tr className="border-b-2 border-[#0b0c0c]">
                <th scope="col" className="py-3 pr-4">Feature</th>
                <th scope="col" className="py-3 pr-4">
                  Unenrolled
                </th>
                <th scope="col" className="py-3">
                  Enrolled
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300">
                <th scope="row" className="py-3 pr-4">Minimum age</th>
                <td className="py-3 pr-4">16</td>
                <td className="py-3">18</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th scope="row" className="py-3 pr-4">Registration</th>
                <td className="py-3 pr-4">Not registered with the courts</td>
                <td className="py-3">Registered with the High Court</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th scope="row" className="py-3 pr-4">Cost</th>
                <td className="py-3 pr-4">Free if you make your own</td>
                <td className="py-3">£53.05 court fee</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th scope="row" className="py-3 pr-4">Public record</th>
                <td className="py-3 pr-4">No</td>
                <td className="py-3">Yes, generally published in The Gazette</td>
              </tr>
              <tr className="border-b border-gray-300">
                <th scope="row" className="py-3 pr-4">Processing time</th>
                <td className="py-3 pr-4">Can be used after signing</td>
                <td className="py-3">Can take several months</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          An unenrolled deed poll is sufficient for many everyday
          name-change purposes. However, some banks, mobile phone
          providers and energy companies may require an enrolled
          document. Contact the organisation before deciding which
          type to make.
        </p>

        <p>
          Read the{' '}
          <a href={GOV_ENROL} rel="noopener noreferrer" className={link}>
            GOV.UK guide to enrolling a deed poll
          </a>{' '}
          if you are considering registering your name change.
        </p>

        {/* Passport use case - secondary intent */}
        <h2 className="text-2xl sm:text-3xl font-bold pt-4">
          Using your deed poll to update your passport
        </h2>

        <p>
          If you have changed your name and want your British passport
          to show your new details, you may be able to use your signed
          deed poll as evidence of the change.
        </p>

        <p>
          HM Passport Office may also ask for evidence that you use
          your new name for official purposes. A deed poll alone
          should not be assumed to satisfy every passport application
          requirement.
        </p>

        <p>
          Before applying, check the latest{' '}
          <a href={GOV_PASSPORT} rel="noopener noreferrer" className={link}>
            GOV.UK passport name change requirements
          </a>.
        </p>

        {/* DVLA use case */}
        <h2 className="text-2xl sm:text-3xl font-bold pt-4">
          Updating your driving licence after a name change
        </h2>

        <p>
          After changing your name, you should update your driving
          licence and other relevant DVLA records. Check the current
          application instructions to find out which supporting
          documents you need to provide.
        </p>

        <p>
          Visit the{' '}
          <a href={GOV_DVLA} rel="noopener noreferrer" className={link}>
            official DVLA name change service
          </a>{' '}
          for details of how to update your driving licence.
        </p>

        {/* Other organisations */}
        <h2 className="text-2xl sm:text-3xl font-bold pt-4">
          Where else should you update your name?
        </h2>

        <p>
          Once you have signed your deed poll, make a list of
          organisations that hold your personal details. Their
          individual evidence requirements may differ.
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>Bank and building society accounts.</li>
          <li>HMRC and National Insurance records.</li>
          <li>Your employer and payroll department.</li>
          <li>GP surgery and NHS records.</li>
          <li>Pension and insurance providers.</li>
          <li>Driving licence and vehicle records.</li>
          <li>Utility providers and council records.</li>
        </ul>

        {/* Eligibility */}
        <h2 className="text-2xl sm:text-3xl font-bold pt-4">
          Who can use this unenrolled deed poll template?
        </h2>

        <p>
          This template is designed for individuals aged 16 or over
          who are making their own unenrolled deed poll under the
          England and Wales process.
        </p>

        <p>
          Different procedures apply in the following situations:
        </p>

        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Children under 16:</strong> A parent or person
            with parental responsibility must follow the applicable
            child name-change procedure.
          </li>
          <li>
            <strong>People aged 16 or 17:</strong> They can make
            their own unenrolled deed poll, but cannot enrol it
            with the High Court as an adult.
          </li>
          <li>
            <strong>People born in Scotland:</strong> Different
            name-change procedures apply.
          </li>
          <li>
            <strong>Permanent residents overseas:</strong> They
            cannot change their name by deed poll under the
            GOV.UK procedure.
          </li>
        </ul>

        <p>
          If you are changing a child's name, read the{' '}
          <a href={GOV_CHILD} rel="noopener noreferrer" className={link}>
            official guidance for changing a child's name
          </a>{' '}
          before proceeding.
        </p>

        <p>
          If you are a registered sex, violent or terrorist offender,
          specific police notification requirements apply. GOV.UK
          explains these requirements in its name-change guidance.
        </p>

        {/* Final CTA */}
        <h2 className="text-2xl sm:text-3xl font-bold pt-4">
          Create and print your deed poll
        </h2>

        <p>
          You can use the form above to enter your previous and new
          names, check your information and preview your deed poll.
          Once everything is correct, download the PDF and follow
          the signing instructions.
        </p>

        <p className="text-sm text-gray-600">
          This website provides an independent document preparation
          service and does not represent HM Courts and Tribunals
          Service or HM Passport Office. The information is general
          guidance, not legal advice.
        </p>

        <p className="text-sm text-gray-600">
          Guidance checked against GOV.UK on{' '}
          <time dateTime={S.lastReviewed}>
            {formatDate(S.lastReviewed)}
          </time>.
        </p>
      </article>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <FormCta
          href="#create-deed-poll"
          label="Create your deed poll"
          note="Preview your document before downloading."
        />
      </div>

      <Faq
        items={faqs}
        heading="Deed poll template: frequently asked questions"
      />

      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: S.name,
          serviceType: 'Unenrolled deed poll document preparation',
          description:
            'Create an unenrolled deed poll using an online template. Preview your name change document and download a printable PDF.',
          url: `${site.url}${S.href}`,
          areaServed: {
            '@type': 'AdministrativeArea',
            name: 'England and Wales'
          },
          provider: {
            '@id': `${site.url}/#organization`
          },
          offers: {
            '@type': 'Offer',
            price: (S.pricePence / 100).toFixed(2),
            priceCurrency: 'GBP',
            availability: 'https://schema.org/InStock',
            url: `${site.url}${S.href}`
          }
        }}
      />
    </>
  );
}
