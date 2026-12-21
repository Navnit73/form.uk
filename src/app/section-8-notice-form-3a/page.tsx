import type { Metadata } from "next";
import Link from "next/link";
import FormCta from "@/components/FormCta";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq, { type FaqItem } from "@/components/Faq";
import StructuredData from "@/components/StructuredData";
import Form3ATool from "@/components/forms/Form3ATool";
import { formatDate, formatPrice, ogBase, site } from "@/lib/site";
import { service } from "@/lib/services";

const S = service("form-3a");
const TITLE = "Section 8 Notice (Form 3A) — Fill In the Official Form Online";
const DESCRIPTION =
  "Complete the official Form 3A section 8 notice for a private tenancy in England. Pick your grounds and get the full legal wording and earliest court date.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: S.href },
  openGraph: { ...ogBase, title: TITLE, description: DESCRIPTION, url: `${site.url}${S.href}` },
};

const GOV_FORM = "https://assets.publishing.service.gov.uk/media/69eb1f46ed93f72cf816334e/Form_3A.pdf";
const GOV_GUIDE = "https://www.gov.uk/guidance/assured-tenancy-forms";
const GOV_TENANT = "https://www.gov.uk/guidance/notices-of-possession-served-from-1-may-2026-a-guide-for-tenants-who-are-renting-from-a-private-landlord";
const link = "text-[#1d70b8] underline underline-offset-2 hover:text-[#003078]";

const periods: [string, string][] = [
  ["4 months", "Grounds 1, 1A, 2, 2ZA–2ZD, 4A, 6 and 6B (for example, moving in, selling, redevelopment)"],
  ["2 months", "Grounds 5, 5A, 5C, 7 and 9"],
  ["4 weeks", "Grounds 5E, 5F, 5G, 8, 10, 11 and 18 (including rent arrears)"],
  ["2 weeks", "Grounds 4, 7B, 12, 13, 14ZA, 15 and 17 (including breach of tenancy and damage)"],
  ["None", "Grounds 7A and 14 (serious antisocial or criminal behaviour). You can apply to court once the notice is served"],
];

const FAQ: FaqItem[] = [
  {
    q: "What is Form 3A?",
    a: "Form 3A is the prescribed 'Notice seeking possession of a property let on an assured tenancy or an assured agricultural occupancy in the private rented sector'. It is also called a section 8 notice. Since 1 May 2026 private landlords in England must use it to start possession proceedings.",
  },
  {
    q: "Can I still use a section 21 notice?",
    a: "No. Section 21 'no fault' evictions were abolished for private tenancies in England on 1 May 2026. Landlords now need a ground for possession, given on Form 3A.",
  },
  {
    q: "What replaced Form 3 and Form 6A?",
    a: "For private tenancies in England, Form 3A replaced both the old section 8 notice (Form 3) and the section 21 notice (Form 6A). Form 3 is still used for social housing.",
  },
  {
    q: "How long is a section 8 notice valid?",
    a: "You must start court proceedings within 12 months of serving the notice. After that it lapses and you would need to serve a new one.",
  },
  {
    q: "Do I need to include the full legal wording of each ground?",
    a: "Yes. Question 4.2 says to insert the full legal wording from Schedule 2 of the Housing Act 1988 for every ground, and not to rely on the ground's name. Missing or inaccurate wording can make the notice invalid. Our tool inserts the official wording for you.",
  },
  {
    q: "What notice period do I give for rent arrears?",
    a: "Grounds 8, 10 and 11 need 4 weeks' notice. For Ground 8 the tenant must owe at least three months' rent (monthly) or 13 weeks' rent (weekly or fortnightly), both when you serve the notice and at the hearing.",
  },
  {
    q: "Does Form 3A work in Wales or Scotland?",
    a: "No. Form 3A is for England only. Wales uses possession notices under the Renting Homes (Wales) Act 2016, and Scotland uses a notice to leave for private residential tenancies.",
  },
];

export default function Form3APage() {
  return (
    <>
      <Breadcrumbs items={[{ name: S.name, href: S.href }]} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:pb-10 space-y-5">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-4xl">
          Section 8 Notice <span className="text-[#1d70b8]">(Form 3A)</span>
        </h1>
        <p className="text-lg sm:text-xl max-w-3xl text-gray-800">
          Give your tenant notice seeking possession on the right grounds. Choose your grounds and explain why they apply.
          We fill in the official GOV.UK Form 3A with the full legal wording and the earliest date you can go to court.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-bold text-sm md:text-base">
          <li>✓ Official form, version 05.26</li>
          <li>✓ All 31 private-sector grounds</li>
          <li>✓ Free preview · {formatPrice(S.pricePence)} to download</li>
        </ul>
        <FormCta href="#fill-form" label="Fill in your Section 8 notice" note="Free preview. Takes about 10 minutes." />
        <p className="text-sm text-gray-600 max-w-3xl">
          Form 3A is published free on <a href={GOV_GUIDE} rel="noopener" className={link}>GOV.UK</a>. We charge only for
          the completed PDF. This is not legal advice. Possession claims can fail on technicalities, so if the tenant is
          likely to defend, take advice from a solicitor. England only.
        </p>
      </section>

      <section id="fill-form" aria-labelledby="tool-heading" className="bg-gray-100 py-10 md:py-12 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="tool-heading" className="text-2xl sm:text-3xl font-bold mb-6">Fill in your Form 3A</h2>
          <Form3ATool />
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-base sm:text-lg space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold">Section 8 after the Renters&apos; Rights Act</h2>
        <p>
          From 1 May 2026, private tenancies in England are periodic and section 21 no longer exists. To get a property
          back, a landlord serves Form 3A on one or more of the grounds in{" "}
          <a href="https://www.legislation.gov.uk/ukpga/1988/50/schedule/2" rel="noopener" className={link}>Schedule 2 to the Housing Act 1988</a>, then applies
          to the county court if the tenant doesn&apos;t leave. The notice itself doesn&apos;t end the tenancy; only a court order does.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold pt-2">Notice periods by ground</h2>
        <p>Notice periods start on the day the notice is served. If you use several grounds, the longest period applies.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-base border-collapse">
            <caption className="sr-only">Minimum notice period for each ground</caption>
            <thead>
              <tr className="border-b-2 border-[#0b0c0c]"><th scope="col" className="py-2 pr-4">Notice</th><th scope="col" className="py-2">Grounds</th></tr>
            </thead>
            <tbody>
              {periods.map(([p, g]) => (
                <tr key={p} className="border-b border-gray-300"><th scope="row" className="py-2 pr-4 whitespace-nowrap">{p}</th><td className="py-2">{g}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-base text-gray-700">
          Question 2.1 asks for the day after the longest notice period ends. For example, a notice served on 1 June 2026
          using Grounds 8 and 7 gives 1 August 2026.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold pt-2">Before you serve</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Check the ground really applies on the date you serve. For example, Ground 8 arrears must meet the threshold both at service and at the hearing.</li>
          <li>Grounds 1 (moving in) and 1A (selling) can&apos;t be used to get possession during the first 12 months of a tenancy.</li>
          <li>Don&apos;t serve on rent arrears grounds while you know the tenant is in a debt &quot;breathing space&quot; unless the court allows it.</li>
          <li>Give the tenant every page of the form, including the notes. They explain the tenant&apos;s rights and where to get help.</li>
        </ul>

        <h2 className="text-2xl sm:text-3xl font-bold pt-2">How to serve the notice</h2>
        <p>
          Hand it to the tenant, put it through the letterbox, or send it by registered post. Use email only if the written
          tenancy agreement allows it. Keep a copy and a record of how and when you served it, for example form N215
          (certificate of service), because the court will ask for proof.
        </p>

        <div className="bg-[#f3f2f1] border-l-[8px] border-[#1d70b8] p-4 sm:p-6 text-base">
          <p>
            <strong>Doing it yourself?</strong> Download the{" "}
            <a href={GOV_FORM} rel="noopener" className={link}>blank Form 3A from GOV.UK</a> and copy the wording from the
            government&apos;s grounds document. If you want to change the rent rather than end the tenancy, use our{" "}
            <Link href="/form-4a-rent-increase-notice" className={link}>Form 4A rent increase notice</Link>. Tenants can read the{" "}
            <a href={GOV_TENANT} rel="noopener" className={link}>GOV.UK guide for tenants</a>.
          </p>
        </div>
        <p className="text-sm text-gray-600">
          Form and grounds wording checked against GOV.UK on{" "}
          <time dateTime={S.lastReviewed}>{formatDate(S.lastReviewed)}</time>.
          Crown copyright, reproduced under the Open Government Licence v3.0.
        </p>
      </article>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <FormCta href="#fill-form" label="Fill in your Form 3A now" />
      </div>

      <Faq items={FAQ} heading="Section 8 notice questions" />

      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: S.name,
          serviceType: "Section 8 notice seeking possession (Form 3A) completion",
          description: DESCRIPTION,
          url: `${site.url}${S.href}`,
          areaServed: { "@type": "AdministrativeArea", name: "England" },
          provider: { "@id": `${site.url}/#organization` },
          offers: { "@type": "Offer", price: (S.pricePence / 100).toFixed(2), priceCurrency: "GBP", availability: "https://schema.org/InStock", url: `${site.url}${S.href}` },
        }}
      />
    </>
  );
}
