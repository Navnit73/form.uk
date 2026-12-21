
import Link from "next/link";
import { ogBase, site } from "@/lib/site";

export const metadata = {
  openGraph: { ...ogBase, title: `Contact Us | ${site.name}`, url: `${site.url}/contact-us` },
  title: "Contact Us",
  description: `Contact ${site.name} by email for help with a form, a payment or a download, to report a mistake in a document, or to send feedback.`,
  alternates: {
    canonical: "/contact-us",
    languages: {
      "en-GB": "/contact-us",
      "x-default": "/contact-us",
    },
  },
};

export default function ContactUs() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">Contact Us</h1>

      <div className="prose prose-lg text-gray-800 space-y-6">

        <h2 className="text-2xl font-bold mt-8 mb-4">Email Us</h2>
        <p>
          For general enquiries, feedback, or support, you can reach out via email:
        </p>
        <p>
          <a href={`mailto:${site.email}`} className="text-[#1d70b8] font-medium underline underline-offset-2">{site.email}</a>
        </p>
        {site.phone && (
          <>
            <h2 className="text-2xl font-bold mt-8 mb-4">Phone</h2>
            <p>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-[#1d70b8] font-medium underline underline-offset-2">{site.phone}</a>
            </p>
            <p className="text-sm text-gray-600">
              We can&apos;t process claims. For your Attendance Allowance claim, call the DWP helpline on 0800 731 0122.
            </p>
          </>
        )}

        <p>
          Include your PayPal order reference if your question is about a payment or download. For problems with a
          purchase, see your rights in our <Link href="/terms-and-conditions" className="text-[#1d70b8] font-medium underline underline-offset-2">terms and conditions</Link>.
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Postal Address</h2>
        <p>
          {site.address || "As an online-only service, we do not maintain a public office for physical correspondence. All communications should be directed to the email address provided above."}
        </p>

        <h2 className="text-2xl font-bold mt-8 mb-4">Website bugs</h2>
        <p>
          Found a bug on the website? You can also{" "}
          <a href="https://github.com/Navnit73/deedpoll" target="_blank" rel="noopener noreferrer" className="text-[#1d70b8] font-medium underline underline-offset-2">report it on GitHub</a>.
        </p>
      </div>
    </div>
  );
}
