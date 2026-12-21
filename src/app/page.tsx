import type { Metadata } from "next";
import Link from "next/link";
import StructuredData from "@/components/StructuredData";
import Faq, { type FaqItem } from "@/components/Faq";
import { ogBase, site, formatPrice } from "@/lib/site";
import { services } from "@/lib/services";

// Home targets the broad, site-level intent ("UK legal forms online"). Each form's own keywords
// live on its own page; here they appear once, as the card title and link.
export const metadata: Metadata = {
  title: { absolute: site.title },
  description: site.description,
  alternates: { canonical: "/", languages: { "en-GB": "/", "x-default": "/" } },
  openGraph: { ...ogBase, title: site.title, description: site.description, url: site.url },
};

const FAQ: FaqItem[] = [
  {
    q: `Is ${site.name} part of the government?`,
    a: `No. ${site.name} is an independent service. We are not DWP, HM Courts & Tribunals Service or GOV.UK. Where an official form exists, we fill in the official GOV.UK version; where it doesn't, we say so.`,
  },
  {
    q: "Do I have to pay to see my document?",
    a: "No. You can fill in any form and preview the result for free. You only pay a one-off fee if you want to download the finished, unwatermarked PDF. There is no subscription and no account.",
  },
  {
    q: "Are the documents legally valid?",
    a: "The landlord notices use the official prescribed forms published on GOV.UK, so the wording is the government's own. A deed poll has no official form; ours uses the standard wording UK organisations accept. Validity also depends on what you enter and how you sign or serve the document, which each form page explains.",
  },
  {
    q: "Is my information stored on your servers?",
    a: "No. Your answers are used in your own browser to build the document. They are not sent to us. Payments are handled by PayPal, and we never see your card details.",
  },
  {
    q: "Which parts of the UK do the forms cover?",
    a: "Form 4A and Form 3A are for private tenancies in England only; Wales and Scotland use different notices. The deed poll is for England and Wales. Attendance Allowance is claimed in England and Wales; in Scotland it has been replaced by Pension Age Disability Payment.",
  },
  {
    q: "What happens if a government form changes?",
    a: "We check the official forms against GOV.UK and update them when the government publishes a new version. Each form page shows when it was last checked.",
  },
];

const steps = [
  ["Pick your form", "Choose the document you need. Each page explains who it is for and what the law requires."],
  ["Answer simple questions", "Plain-English questions with checks as you go, such as notice periods and dates that work them out for you."],
  ["Preview free, then download", "See the finished document before you pay. Pay once to download a clean PDF you can print, sign and use."],
];

const reasons = [
  ["Official forms, filled in for you", "For landlord notices we complete the government's own GOV.UK form rather than a look-alike, so the prescribed wording is exactly right."],
  ["Mistakes caught before you print", "Missing names, wrong dates and too-short notice periods are flagged while you type, not after a tribunal or bank rejects the document."],
  ["Minutes, not an afternoon", "No hunting for the latest version, no printing and handwriting. Most forms take under ten minutes."],
  ["Private by design", "Your details stay in your browser. No account, no database of your personal information."],
  ["Honest about free routes", "If you can do something free on GOV.UK, such as claiming Attendance Allowance online, we tell you first."],
  ["Works on any device", "Fill in the forms on a phone, tablet or computer, and download a print-ready A4 PDF."],
];

export default function Home() {
  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-20 flex flex-col gap-6">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-4xl">
          UK Legal Forms and Templates,{" "}
          <span className="text-[#1d70b8]">Filled In Online</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl max-w-3xl text-gray-800">
          Prepare the paperwork for a benefit claim, a tenancy notice or a change of name without a solicitor. Answer
          a few questions, preview your document for free, and download a print-ready PDF.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-bold text-sm md:text-base">
          {["Official GOV.UK forms where they exist", "Free preview", `From ${formatPrice(Math.min(...services.map((s) => s.pricePence)))}, one-off, no subscription`].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <svg className="text-[#00703c] w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path fill="white" d="M16.707 8.293a1 1 0 00-1.414 0L10 13.586 7.707 11.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l6-6a1 1 0 000-1.414z"/></svg>
              {t}
            </li>
          ))}
        </ul>
        <div>
          <a href="#forms" className="inline-flex bg-[#00703c] hover:bg-[#005a30] text-white font-bold py-3 px-6 text-lg rounded-lg transition-colors">
            Choose your form
          </a>
        </div>
      </section>

      {/* THE FOUR FORMS */}
      <section id="forms" className="bg-gray-100 py-12 md:py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">Choose your form</h2>
          <p className="text-base sm:text-lg text-gray-800 mb-8 max-w-3xl">
            Four documents, each with its own guide, checks and form. Pick the one that matches what you need to do.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s) => (
              <article key={s.id} className="bg-white p-6 sm:p-8 border-t-4 border-[#1d70b8] flex flex-col">
                <h3 className="text-xl sm:text-2xl font-bold mb-1">
                  <Link href={s.href} className="hover:underline underline-offset-4">{s.name}</Link>
                </h3>
                <p className="text-sm font-bold text-gray-600 mb-3">{s.audience}</p>
                <p className="text-base mb-5 flex-1">{s.summary}</p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm text-gray-700">Free preview · {formatPrice(s.pricePence)} to download</span>
                  <Link
                    href={s.href}
                    className="inline-flex items-center min-h-11 bg-[#00703c] hover:bg-[#005a30] text-white font-bold py-2 px-5 rounded-lg transition-colors"
                    aria-label={`Start: ${s.name}`}
                  >
                    Start →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8">How it works</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
          {steps.map(([title, desc], i) => (
            <li key={title} className="bg-gray-50 p-6 sm:p-8 border-t-4 border-[#1d70b8]">
              <span className="w-10 h-10 bg-[#1d70b8] text-white flex items-center justify-center font-bold text-xl mb-4" aria-hidden="true">{i + 1}</span>
              <h3 className="text-xl font-bold mb-2">{title}</h3>
              <p className="text-base">{desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* OFFICIAL FORM vs TEMPLATE vs GUIDANCE */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-16 text-base sm:text-lg">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">Official form, template or claim help?</h2>
        <p className="mb-6">The four documents are different kinds of paperwork. We are clear about which is which:</p>
        <dl className="space-y-4">
          <div className="border-l-4 border-[#1d70b8] pl-4">
            <dt className="font-bold">Official government form</dt>
            <dd>
              Rent increase and possession notices must use the form the law prescribes. We fill in the official GOV.UK{" "}
              <Link href="/form-4a-rent-increase-notice" className="text-[#1d70b8] underline underline-offset-2">rent increase notice</Link> and{" "}
              <Link href="/section-8-notice-form-3a" className="text-[#1d70b8] underline underline-offset-2">possession notice</Link>; we don&apos;t write our own version.
            </dd>
          </div>
          <div className="border-l-4 border-[#1d70b8] pl-4">
            <dt className="font-bold">Template</dt>
            <dd>
              There is no government form for an unenrolled deed poll. Our{" "}
              <Link href="/change-name-in-uk-by-deedpoll" className="text-[#1d70b8] underline underline-offset-2">name change template</Link>{" "}
              uses the standard wording that passport, driving licence and bank teams expect.
            </dd>
          </div>
          <div className="border-l-4 border-[#1d70b8] pl-4">
            <dt className="font-bold">Official claim form you sign and post</dt>
            <dd>
              Only DWP can decide a benefit claim. We fill in the official{" "}
              <Link href="/attendance-allowance-form" className="text-[#1d70b8] underline underline-offset-2">Attendance Allowance form</Link>{" "}
              with your answers and explain each question; you sign it and post it to DWP yourself. Claiming is free.
            </dd>
          </div>
        </dl>
      </section>

      {/* WHY USE US */}
      <section className="bg-gray-100 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8">Why use {site.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map(([title, desc]) => (
              <div key={title} className="bg-white p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-2">{title}</h3>
                <p className="text-base">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={FAQ} />

      {/* FINAL CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Ready to start?</h2>
        <p className="text-base sm:text-xl mb-8">Pick a form. You can preview the result before you pay anything.</p>
        <ul className="flex flex-wrap justify-center gap-3">
          {services.map((s) => (
            <li key={s.id}>
              <Link href={s.href} className="inline-flex border-2 border-[#1d70b8] text-[#1d70b8] hover:bg-blue-50 font-bold py-2 px-4 rounded-lg">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${site.url}/#website`,
              url: site.url,
              name: site.name,
              description: site.description,
              inLanguage: "en-GB",
              publisher: { "@id": `${site.url}/#organization` },
            },
            {
              "@type": "ItemList",
              name: `Forms available on ${site.name}`,
              itemListElement: services.map((s, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: `${site.url}${s.href}`,
                name: s.name,
              })),
            },
          ],
        }}
      />
    </div>
  );
}
