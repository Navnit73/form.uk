import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ogBase, site } from "@/lib/site";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "About Us",
  description: `Who runs ${site.name}, how we check our UK legal and benefit forms against GOV.UK, and why we are an independent service, not a law firm or government body.`,
  alternates: { canonical: "/about-us" },
  openGraph: { ...ogBase, title: `About ${site.name}`, url: `${site.url}/about-us` },
};

const link = "text-[#1d70b8] underline underline-offset-2 hover:text-[#003078]";

export default function AboutUs() {
  const { author } = site;
  return (
    <>
      <Breadcrumbs items={[{ name: "About Us", href: "/about-us" }]} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 text-base sm:text-lg space-y-5">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">About {site.name}</h1>
        <p>
          {site.name} helps people in the UK complete everyday legal and benefit paperwork without paying for a
          solicitor or hunting for the right version of a form. We focus on four documents:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          {services.map((s) => (
            <li key={s.id}><Link href={s.href} className={link}>{s.name}</Link> — {s.audience.toLowerCase()}.</li>
          ))}
        </ul>

        <h2 className="text-2xl sm:text-3xl font-bold pt-4">How we keep the forms accurate</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Where the law prescribes a form, we fill in the official GOV.UK version rather than retyping it.</li>
          <li>We check each form and its guidance against GOV.UK and record the date of the last check on the page.</li>
          <li>When the government publishes a new version, we replace the old one before taking further orders for it.</li>
        </ul>

        <h2 className="text-2xl sm:text-3xl font-bold pt-4">What we are not</h2>
        <p>
          We are not a law firm and do not give legal or benefits advice. We are not part of, or endorsed by, DWP, the
          courts or any government department. If your situation is complicated, speak to a solicitor, Citizens Advice
          or, for tenancy matters, Shelter.
        </p>

        {author.name && (
          <>
            <h2 className="text-2xl sm:text-3xl font-bold pt-4">Who we are</h2>
            <p>
              {site.name} is run by{" "}
              {author.linkedin ? <a href={author.linkedin} rel="author noopener" className={link}>{author.name}</a> : author.name}
              {author.role && `, ${author.role}`}.{author.bio && ` ${author.bio}`}
            </p>
          </>
        )}

        <p className="pt-4">
          Questions or corrections? <Link href="/contact-us" className={link}>Contact us</Link>.
        </p>
      </div>
    </>
  );
}
