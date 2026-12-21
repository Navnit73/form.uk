
import { ogBase, site } from "@/lib/site";

export const metadata = {
  openGraph: { ...ogBase, title: `Contact Us | ${site.name}`, url: `${site.url}/contact-us` },
  title: "Contact Us",
  description: `Get in touch with ${site.name} for support or feedback.`,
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

        <h2 className="text-2xl font-bold mt-8 mb-4">Technical Issues & Open Source</h2>
        <p>
          {site.name} is an open-source project. If you are experiencing technical difficulties, would like to report a bug, or have a suggestion for improving the site, you can raise an issue or submit a pull request on our GitHub repository.
        </p>
        <p>
          <a href="https://github.com/Navnit73/deedpoll" target="_blank" rel="noopener noreferrer" className="text-[#1d70b8] font-medium underline underline-offset-2">Report an issue on GitHub</a>
        </p>
        
        <h2 className="text-2xl font-bold mt-8 mb-4">Postal Address</h2>
        <p>
          {site.address || "As an online-only service, we do not maintain a public office for physical correspondence. All communications should be directed to the email address provided above."}
        </p>
      </div>
    </div>
  );
}
