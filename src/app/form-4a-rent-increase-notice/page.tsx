import type { Metadata } from "next";
import Link from "next/link";
import FormCta from "@/components/FormCta";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq, { type FaqItem } from "@/components/Faq";
import StructuredData from "@/components/StructuredData";
import Form4ATool from "@/components/forms/Form4ATool";
import { formatDate, formatPrice, ogBase, site } from "@/lib/site";
import { service } from "@/lib/services";

const S = service("form-4a");
const TITLE = "Form 4A Rent Increase Notice (Section 13) — Fill In Online";
const DESCRIPTION =
  "Fill in the official Form 4A section 13 rent increase notice for a private tenancy in England. We check the notice rules and work out the start date.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: S.href },
  openGraph: { ...ogBase, title: TITLE, description: DESCRIPTION, url: `${site.url}${S.href}` },
};

const GOV_FORM = "https://assets.publishing.service.gov.uk/media/69eb2022606c20d412163366/Form_4A.pdf";
const GOV_GUIDE = "https://www.gov.uk/guidance/assured-tenancy-forms";
const TRIBUNAL = "https://www.gov.uk/guidance/apply-for-a-market-rent-determination";
const link = "text-[#1d70b8] underline underline-offset-2 hover:text-[#003078]";

const FAQ: FaqItem[] = [
  {
    q: "What is Form 4A?",
    a: "Form 4A is the prescribed 'Landlord's notice proposing a new rent' under section 13(2) of the Housing Act 1988. Since 1 May 2026 it is the form private landlords in England must use to increase the rent on an assured periodic tenancy.",
  },
  {
    q: "How much notice do I need to give for a rent increase?",
    a: "At least two months. The new rent must also start at the beginning of a tenancy period and at least 52 weeks after the tenancy began or the last increase (53 weeks in some long tenancies).",
  },
  {
    q: "Can I increase the rent by letter or email instead?",
    a: "No. A letter or email proposing a new rent is not a section 13 notice. The increase only takes effect through Form 4A, a written agreement with the tenant, or a tribunal decision.",
  },
  {
    q: "Is Form 4 still used?",
    a: "Form 4 is now for the social rented sector. Private landlords in England use Form 4A. Agricultural occupancies use Form 5 or Form 5A.",
  },
  {
    q: "Can the tenant challenge the new rent?",
    a: "Yes. Before the start date on the notice, the tenant can apply to the First-tier Tribunal (Property Chamber) for a market rent determination. The tribunal cannot set a rent higher than the one you proposed, and the tenant doesn't pay the new amount until it decides.",
  },
  {
    q: "Does this work for tenancies in Wales or Scotland?",
    a: "No. Form 4A is for England only. Wales and Scotland have their own rent increase rules and notices.",
  },
  {
    q: "Can I sign Form 4A electronically?",
    a: "Yes. The form says it can be completed and signed electronically or by hand. Our tool lets you add your typed name as an electronic signature, or leave the box blank to sign the printout.",
  },
];

export default function Form4APage() {
  return (
    <>
      <Breadcrumbs items={[{ name: S.name, href: S.href }]} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:pb-10 space-y-5">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-4xl">
          Form 4A Rent Increase Notice <span className="text-[#1d70b8]">(Section 13)</span>
        </h1>
        <p className="text-lg sm:text-xl max-w-3xl text-gray-800">
          Propose a new rent for a private assured tenancy in England. Answer the questions below and we fill in the
          official GOV.UK Form 4A for you, with a start date that meets the notice rules.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-bold text-sm md:text-base">
          <li>✓ Official form, version 05.26</li>
          <li>✓ Start date worked out for you</li>
          <li>✓ Free preview · {formatPrice(S.pricePence)} to download</li>
        </ul>
        <FormCta href="#fill-form" label="Fill in your Form 4A" note="Free preview. Takes about 5 minutes." />
        <p className="text-sm text-gray-600 max-w-3xl">
          Form 4A is published free by the government on <a href={GOV_GUIDE} rel="noopener" className={link}>GOV.UK</a>. You
          pay us only for the completed, checked PDF. Not legal advice. England only.
        </p>
      </section>

      <section id="fill-form" aria-labelledby="tool-heading" className="bg-gray-100 py-10 md:py-12 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="tool-heading" className="text-2xl sm:text-3xl font-bold mb-6">Fill in your Form 4A</h2>
          <Form4ATool />
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 text-base sm:text-lg space-y-5">
        <h2 className="text-2xl sm:text-3xl font-bold">When to use a section 13 notice</h2>
        <p>
          Use Form 4A when you want to raise the rent on an assured periodic tenancy and the tenant hasn&apos;t agreed the
          increase in writing. Since the Renters&apos; Rights Act 2025 took effect on 1 May 2026, private tenancies in
          England roll from period to period, and a section 13 notice is the only way for a landlord to propose an
          increase on their own. Rent review clauses in tenancy agreements no longer work for this.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold pt-2">The three date rules</h2>
        <p>The start date in question 4.6 must meet all three requirements in <a href="https://www.legislation.gov.uk/ukpga/1988/50/section/13" rel="noopener" className={link}>section 13(2) of the Housing Act 1988</a>:</p>
        <ol className="list-decimal pl-6 space-y-2">
          <li><strong>Two months&apos; notice.</strong> The tenant must receive the notice at least two months before the new rent starts.</li>
          <li><strong>52 weeks between increases.</strong> The first increase can&apos;t start until 52 weeks after the tenancy began, and later increases must be at least 52 weeks apart. If the 52-week date falls more than six days before the anniversary of the first increase after 11 February 2003, it becomes 53 weeks.</li>
          <li><strong>Start of a tenancy period.</strong> A monthly tenancy that began on the 20th must have its new rent start on the 20th. A weekly tenancy that began on a Monday must change on a Monday.</li>
        </ol>
        <p>Our tool checks all three and suggests the earliest date that works.</p>

        <h2 className="text-2xl sm:text-3xl font-bold pt-2">What to include about bills</h2>
        <p>
          Question 4.7 lists council tax, water, energy, communication services and fixed service charges included in
          the rent. Write &quot;nil&quot; or the amount for each, now and after the increase. Leave out anything the tenant pays
          separately and any variable service charge.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold pt-2">How to serve the notice</h2>
        <p>
          Keep evidence of how and when the tenant received it. Use a method your tenancy agreement allows; otherwise
          hand it to the tenant, leave it at the property, or send it by registered post. Give the tenant every page of
          the form, including the notes. They explain the tenant&apos;s rights.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold pt-2">What the tenant can do</h2>
        <p>
          The tenant can accept the new rent, agree a different figure with you in writing, or ask the{" "}
          <a href={TRIBUNAL} rel="noopener" className={link}>First-tier Tribunal</a> to decide the market rent before the
          start date. If they apply, they keep paying the old rent until the tribunal decides, and the rent can&apos;t go
          above what you proposed.
        </p>

        <div className="bg-[#f3f2f1] border-l-[8px] border-[#1d70b8] p-4 sm:p-6 text-base">
          <p>
            <strong>Prefer to do it yourself?</strong> You can download the{" "}
            <a href={GOV_FORM} rel="noopener" className={link}>blank Form 4A from GOV.UK</a> and fill it in for free. If
            you need to end a tenancy instead of changing the rent, see our{" "}
            <Link href="/section-8-notice-form-3a" className={link}>Section 8 notice (Form 3A)</Link>.
          </p>
        </div>
        <p className="text-sm text-gray-600">
          Form checked against GOV.UK on{" "}
          <time dateTime={S.lastReviewed}>{formatDate(S.lastReviewed)}</time>.
          Crown copyright form reproduced under the Open Government Licence v3.0.
        </p>
      </article>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <FormCta href="#fill-form" label="Fill in your Form 4A now" />
      </div>

      <Faq items={FAQ} heading="Form 4A questions" />

      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: S.name,
          serviceType: "Section 13 rent increase notice (Form 4A) completion",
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
