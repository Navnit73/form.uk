import Link from 'next/link';
import { formatPrice, ogBase, site } from '@/lib/site';
import { services } from '@/lib/services';

export const metadata = {
  openGraph: { ...ogBase, title: `Terms and Conditions | ${site.name}`, url: `${site.url}/terms-and-conditions` },
  title: "Terms and Conditions",
  description: `Terms for using ${site.name}: what you get when you buy a completed PDF form, refunds under the Consumer Rights Act 2015, and the limits of our service.`,
  alternates: {
    canonical: "/terms-and-conditions",
    languages: {
      "en-GB": "/terms-and-conditions",
      "x-default": "/terms-and-conditions",
    },
  },
};

export default function TermsAndConditions() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Terms and Conditions</h1>

      <div className="prose prose-lg text-gray-800 space-y-6">
        <p>
          Welcome to {site.name}. By using this website, you agree to comply with and be bound by the following terms and conditions of use. If you disagree with any part of these terms and conditions, please do not use our website.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">1. No Legal or Benefits Advice</h2>
        <p>
          The information and tools on this website are for general information only and are not legal or benefits advice. Our tools fill in documents from the information you enter: the official DWP Attendance Allowance claim form (AA1A), the official GOV.UK Form 4A and Form 3A, and a deed poll template. We do not guarantee that any organisation, court, tribunal or government department will accept a document or decide in your favour. If you need advice, consult a solicitor, Citizens Advice or another qualified adviser.
        </p>
        <p>
          We are not affiliated with DWP, HM Courts &amp; Tribunals Service, GOV.UK or any government department. We do not submit claims or serve notices for you. Attendance Allowance can be claimed free on GOV.UK, and the official forms we fill in are free to download from GOV.UK.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">2. Use of the Service</h2>
        <p>
          Filling in our forms and viewing a preview is free. Downloading a finished PDF is a paid service, as set out in section 3 below. Documents are created entirely within your web browser. We do not store or transmit the personal details you enter (such as names, addresses or health information) to our servers. You are responsible for the accuracy of the information you enter and for signing, serving or sending the document correctly.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">3. Price, Payment and Refunds</h2>
        <p>Previewing any document is free. Downloading the finished, unwatermarked PDF costs:</p>
        <ul className="list-disc pl-6">
          {services.map((s) => <li key={s.id}>{s.name}: {formatPrice(s.pricePence)}</li>)}
        </ul>
        <p>
          Each is a one-off payment, not a subscription. The price shown at checkout is the total you pay. A payment covers one document (for example one deed poll for one person, or one notice for one tenancy); you can correct details and download it again at no extra cost.
        </p>
        <p>
          Payment is processed by PayPal. We do not see or store your card or PayPal account details.
        </p>
        <p>
          Your PDF is digital content that is supplied immediately after payment. Before you pay, we will ask you to agree to immediate supply and to acknowledge that, under the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013, you lose your 14-day right to cancel once the download is made available to you.
        </p>
        <p>
          This does not affect your statutory rights. If your file is faulty or not as described, you are still entitled to a repair or replacement or, where that is not possible, a refund under the Consumer Rights Act 2015. To raise a problem, please <Link href="/contact-us" className="text-[#1d70b8] underline underline-offset-2">contact us</Link>.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">4. Disclaimer of Warranties</h2>
        <p>
          The website and its contents are provided "as is" and "as available" without any representations or warranties, express or implied. We do not warrant that the website will be constantly available, or available at all; nor do we warrant that the information on this website is complete, true, accurate, or non-misleading.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">5. Limitation of Liability</h2>
        <p>
          {site.legalName || site.name} and its creators will not be liable to you (whether under the law of contact, the law of torts, or otherwise) in relation to the contents of, or use of, or otherwise in connection with, this website, for any indirect, special, or consequential loss; or for any business losses, loss of revenue, income, profits, or anticipated savings, loss of contracts or business relationships, loss of reputation or goodwill, or loss or corruption of information or data.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">6. Revisions</h2>
        <p>
          We may revise these terms and conditions from time to time. The revised terms and conditions will apply to the use of this website from the date of the publication of the revised terms and conditions on this website. Please check this page regularly to ensure you are familiar with the current version.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">7. Contact Us</h2>
        <p>
          If you have any questions about these Terms and Conditions, please <Link href="/contact-us" className="text-[#1d70b8] underline underline-offset-2">contact us</Link>.
        </p>
      </div>
    </div>
  );
}
