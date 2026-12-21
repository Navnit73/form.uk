import type { Metadata } from "next";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";
import FormCta from "@/components/FormCta";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import AttendanceAllowanceTool from "@/components/forms/AttendanceAllowanceTool";
import { formatDate, formatPrice, ogBase, site } from "@/lib/site";
import { service } from "@/lib/services";

const S = service("attendance-allowance");
const TITLE = "Attendance Allowance Form (AA1A) — Help Filling It In";
const DESCRIPTION =
  "Help with the Attendance Allowance form: who can claim, how to apply online or by post, where to send the AA1A, and every question explained as you fill it in.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: S.href },
  openGraph: { ...ogBase, title: TITLE, description: DESCRIPTION, url: `${site.url}${S.href}` },
};

const GOV_ONLINE = "https://apply-for-attendance-allowance.dwp.gov.uk/";
const GOV_FORM = "https://www.gov.uk/government/publications/attendance-allowance-claim-form";
const GOV_PDF = "https://assets.publishing.service.gov.uk/media/695e704d2a4a53b73d513838/aa1.pdf";
const GOV_GUIDE = "https://www.gov.uk/attendance-allowance";

const FAQ = [
  {
    q: "Where do I send the Attendance Allowance form?",
    a: "Post it to “Freepost DWP Attendance Allowance”. GOV.UK says to write nothing else on the envelope — you do not need a postcode or a stamp.",
  },
  {
    q: "What is the Attendance Allowance phone number?",
    a: "The helpline is 0800 731 0122 (Relay UK: 18001 then 0800 731 0122), Monday to Friday, 8am to 6pm. You can’t claim by phone, but you can ask for a paper form and get help filling it in.",
  },
  {
    q: "Can I apply for Attendance Allowance online?",
    a: "Yes. England and Wales claims can be made online on GOV.UK. You will need your National Insurance number, contact details, details of your condition and your GP surgery.",
  },
  {
    q: "Can I fill in the form on my phone or tablet?",
    a: "GOV.UK says the PDF can’t be completed on a phone or tablet. Use a desktop or laptop PDF reader (not a browser preview), or print it and fill it in by hand.",
  },
  {
    q: "When does my claim start?",
    a: "Online: the date you make the claim. By post: the date DWP receives the form. If you phone to request a form: the date of your call, as long as you return the form within 6 weeks. That is why phoning first can help.",
  },
  {
    q: "Do I have to pay to claim Attendance Allowance?",
    a: `No. Claiming is free on GOV.UK or with the paper form. Filling it in with us is optional: it costs ${formatPrice(S.pricePence)} to download the completed official form, and you can preview it free. Charities such as Age UK and Independent Age also help for free.`,
  },
  {
    q: "Does my income or savings affect Attendance Allowance?",
    a: "No. It is not means-tested, so what you earn or have in savings does not affect what you get.",
  },
  {
    q: "I live in Scotland or Northern Ireland — is this the right form?",
    a: "No. In Scotland you apply for Pension Age Disability Payment instead. Northern Ireland has its own route through nidirect.gov.uk.",
  },
];

const btn =
  "inline-flex items-center justify-center bg-[#00703c] hover:bg-[#005a30] text-white font-bold py-3 px-6 text-lg rounded-lg transition-colors";
const link = "text-[#1d70b8] underline underline-offset-2 hover:text-[#003078]";

export default function AttendanceAllowancePage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ name: S.name, href: S.href }]} />
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 md:pb-16 flex flex-col gap-6">
        <span className="inline-block self-start bg-gray-100 px-3 py-1 text-xs sm:text-sm font-bold">
          England &amp; Wales · Claiming is free
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          Attendance Allowance Form{" "}
          <span className="text-[#1d70b8]">(AA1A): Help Filling It In</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl max-w-3xl text-gray-800">
          Attendance Allowance helps with extra costs if you have reached State Pension age and need help
          looking after yourself because of a disability or health condition. Here is how to get and complete
          the claim form, where to send it, who to call, and the official form to fill in online with every question explained in plain English.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#claim-helper" className={btn}>Fill in the form</a>
          <a href={GOV_ONLINE} rel="noopener" className={`${btn} !bg-[#1d70b8] hover:!bg-[#003078]`}>Apply free on GOV.UK</a>
        </div>
        <p className="text-sm text-gray-700 -mt-3">
          Our form-filling: free preview, {formatPrice(S.pricePence)} to download the completed AA1A. Applying on GOV.UK is free.
        </p>
        <p className="text-sm text-gray-700">
          {site.author.name && <>By{" "}
            {site.author.linkedin
              ? <a href={site.author.linkedin} rel="author noopener" className={link}>{site.author.name}</a>
              : site.author.name}
            {site.author.role && `, ${site.author.role}`} · </>}
          Last reviewed against GOV.UK on{" "}
          <time dateTime={S.lastReviewed}>{formatDate(S.lastReviewed)}</time>
        </p>
        <p className="text-sm text-gray-600 max-w-3xl">
          This is an independent guide. We are not DWP or GOV.UK and we do not submit claims for you. Attendance
          Allowance is claimed free through <a href={GOV_GUIDE} rel="noopener" className={link}>GOV.UK</a>; our
          optional form-filling service costs {formatPrice(S.pricePence)} to download, with a free preview.
        </p>
      </section>

      {/* AT A GLANCE */}
      <div className="bg-[#1d70b8] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            ["£76.70", "Lower rate, per week"],
            ["£114.60", "Higher rate, per week"],
            ["0800 731 0122", "Helpline, Mon–Fri 8am–6pm"],
            ["Not means-tested", "Savings don’t matter"],
          ].map(([big, small]) => (
            <div key={big} className="flex flex-col">
              <strong className="text-xl sm:text-2xl md:text-3xl font-bold mb-1">{big}</strong>
              <span className="text-xs sm:text-sm md:text-base">{small}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CLAIM HELPER */}
      <section id="claim-helper" aria-labelledby="helper-heading" className="bg-gray-100 py-10 md:py-12 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="helper-heading" className="text-2xl sm:text-3xl font-bold mb-3">Fill in the Attendance Allowance form (AA1A)</h2>
          <p className="text-base sm:text-lg mb-6">
            Answer each question below. Every question comes with a plain-English explanation of what DWP is asking and
            why. We put your answers into the official DWP AA1A claim form, ready to print, sign and post. Your answers
            stay in your browser. Questions that don&apos;t apply to you are hidden as you go.
          </p>
          <AttendanceAllowanceTool />
        </div>
      </section>

      {/* HOW TO APPLY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">How to Claim Attendance Allowance</h2>
        <p className="text-base sm:text-xl mb-8 max-w-3xl">
          There are two ways to claim. Pick whichever suits you — the result is the same.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="bg-gray-50 p-6 sm:p-8 border-t-4 border-[#1d70b8]">
            <h3 className="text-xl sm:text-2xl font-bold mb-3">Option 1: Apply online</h3>
            <p className="mb-3">Have these to hand:</p>
            <ul className="list-disc pl-6 space-y-1 mb-4">
              <li>Your National Insurance number</li>
              <li>Your address and contact details</li>
              <li>Details of your disability or health condition</li>
              <li>Your GP surgery details</li>
              <li>Care home, hospital or hospice details, if relevant</li>
            </ul>
            <a href={GOV_ONLINE} rel="noopener" className={link}>Start your online claim on GOV.UK</a>
          </div>
          <div className="bg-gray-50 p-6 sm:p-8 border-t-4 border-[#1d70b8]">
            <h3 className="text-xl sm:text-2xl font-bold mb-3">Option 2: Claim by post</h3>
            <ol className="list-decimal pl-6 space-y-2 mb-4">
              <li>
                <a href={GOV_PDF} rel="noopener" className={link}>Download the form</a> and print it, or phone{" "}
                <strong>0800 731 0122</strong> and ask for one to be posted. Phoning first fixes your claim start date.
              </li>
              <li>Fill it in using the <a href={GOV_FORM} rel="noopener" className={link}>official notes</a>. The PDF can’t be completed on a phone or tablet.</li>
              <li>Post it to <strong>Freepost DWP Attendance Allowance</strong>. Write nothing else on the envelope; no postcode or stamp needed.</li>
            </ol>
            <p className="text-sm text-gray-600">Posted forms start on the date DWP receives them (or the date of your call, if you return the form within 6 weeks).</p>
          </div>
        </div>
      </section>

      {/* ELIGIBILITY + RATES */}
      <section className="bg-gray-100 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-base sm:text-lg">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Who Can Get Attendance Allowance?</h2>
          <p className="mb-4">You can claim if you have reached State Pension age and:</p>
          <ul className="list-disc pl-6 space-y-2 mb-6">
            <li>have a physical or mental disability or health condition severe enough that you need help caring for yourself, or supervision for your own or someone else’s safety;</li>
            <li>have needed that help for at least 6 months;</li>
            <li>are in Great Britain, have been there for at least 2 of the last 3 years, and are habitually resident in the UK, Ireland, Isle of Man or Channel Islands;</li>
            <li>are not subject to immigration control (unless you’re a sponsored immigrant) and do not get DLA, PIP or similar.</li>
          </ul>
          <p className="mb-8">
            If you live in a care home and your local authority pays for your care, you usually can’t get it. You can
            still claim if you pay all the care home costs yourself. If you are nearing the end of life, different, faster rules apply — see{" "}
            <a href="https://www.gov.uk/attendance-allowance/claiming-end-of-life" rel="noopener" className={link}>GOV.UK</a>.
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold mb-4">How Much Is Attendance Allowance?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
            <div className="bg-white p-6">
              <h3 className="text-xl font-bold mb-1">Lower rate — £76.70 a week</h3>
              <p className="text-base">Frequent help or constant supervision during the day, or supervision at night.</p>
            </div>
            <div className="bg-white p-6">
              <h3 className="text-xl font-bold mb-1">Higher rate — £114.60 a week</h3>
              <p className="text-base">Help or supervision throughout both day and night, or a medical professional has said you’re nearing the end of life.</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">Rates for 2026/27 as shown on GOV.UK; they change each April.</p>
        </div>
      </section>

      {/* AFTER CLAIMING */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-base sm:text-lg">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">What Happens After You Send the Form?</h2>
        <p className="mb-4">
          You should get a text or letter within 3 weeks explaining when to expect a decision. DWP only arranges an
          assessment if it’s unclear how your condition affects you. The decision comes by letter, and
          payments go into your bank, building society or credit union account.
        </p>
        <p className="mb-4">
          If you disagree with the decision you can ask for a mandatory reconsideration. You must also report any change
          of circumstances — for example, moving into a care home or to Scotland (your Attendance Allowance stops 13 weeks after you move).
        </p>
        <div className="bg-[#f3f2f1] border-l-[8px] border-[#1d70b8] p-4 sm:p-6">
          <p className="m-0 text-sm sm:text-base">
            <strong>Tip:</strong> Describe your worst days and the help you need at night as well as in the day.
            Ask a friend, relative or a charity such as Age UK to help you complete the form — the helpline can also assist.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <FormCta href="#claim-helper" label="Fill in your Attendance Allowance form" />
      </div>

      <Faq items={FAQ} heading="Attendance Allowance form questions" />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 text-base sm:text-lg">
        <p>
          Helping a landlord or making another document? See our{" "}
          <Link href="/" className={link}>other UK forms</Link>.
        </p>
      </section>

      {/* FINAL CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Ready to Claim?</h2>
        <p className="text-base sm:text-xl mb-8">It’s free to apply. Use the official GOV.UK service or form.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={GOV_ONLINE} rel="noopener" className={btn}>Apply online on GOV.UK</a>
          <a href={GOV_FORM} rel="noopener" className={`${btn} !bg-[#1d70b8] hover:!bg-[#003078]`}>Get the AA1A form</a>
        </div>
      </section>

      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Attendance Allowance form (AA1A) filling service",
          serviceType: "Attendance Allowance claim form completion",
          description: DESCRIPTION,
          url: `${site.url}${S.href}`,
          areaServed: { "@type": "AdministrativeArea", name: "England and Wales" },
          provider: { "@id": `${site.url}/#organization` },
          offers: { "@type": "Offer", price: (S.pricePence / 100).toFixed(2), priceCurrency: "GBP", availability: "https://schema.org/InStock", url: `${site.url}${S.href}` },
        }}
      />
    </div>
  );
}
