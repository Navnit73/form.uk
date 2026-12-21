import Link from 'next/link';
import { site } from '@/lib/site';
import { services } from '@/lib/services';

const link = 'underline underline-offset-2 hover:text-[#1d70b8]';

export default function Footer() {
  const { author } = site;
  return (
    <footer className="bg-[#f3f2f1] text-[#0b0c0c] border-t-4 border-[#1d70b8] mt-auto w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <p className="font-bold text-base mb-2">{site.name}</p>
            <p className="text-gray-700">Online forms and templates for UK benefits, tenancies and name changes.</p>
            {author.name && (
              <p className="mt-3">
                Written by{' '}
                {author.linkedin ? (
                  <a href={author.linkedin} rel="author noopener" className={link}>{author.name}</a>
                ) : (
                  author.name
                )}
                {author.role && `, ${author.role}`}
              </p>
            )}
            {author.bio && <p className="mt-1 text-gray-700">{author.bio}</p>}
          </div>

          <nav aria-label="Forms">
            <p className="font-bold text-base mb-2">Forms</p>
            <ul className="space-y-1.5">
              {services.map((s) => (
                <li key={s.id}><Link href={s.href} className={link}>{s.name}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="About">
            <p className="font-bold text-base mb-2">About</p>
            <ul className="space-y-1.5">
              <li><Link href="/about-us" className={link}>About Us</Link></li>
              <li><Link href="/contact-us" className={link}>Contact Us</Link></li>
              <li><Link href="/privacy-policy" className={link}>Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className={link}>Terms of Service</Link></li>
            </ul>
          </nav>

          <address className="not-italic space-y-1.5">
            <p className="font-bold text-base mb-2">Contact</p>
            <p>
              Email: <a href={`mailto:${site.email}`} className={link}>{site.email}</a>
            </p>
            {site.phone && (
              <p>
                Phone: <a href={`tel:${site.phone.replace(/\s/g, '')}`} className={link}>{site.phone}</a>
              </p>
            )}
            {site.address && <p>{site.address}</p>}
          </address>
        </div>

        <div className="space-y-3 text-xs text-gray-600 border-t border-gray-300 pt-6">
          <p className="leading-relaxed max-w-4xl">
            {site.name}{" "}is an independent service. We are not a law firm, and we are not affiliated with the Department
            for Work and Pensions (DWP), the Ministry of Housing, Communities and Local Government, HM Courts &amp;
            Tribunals Service, GOV.UK or any other part of HM Government. Official forms are Crown copyright, reproduced
            under the Open Government Licence. Our guides are general information, not legal or benefits advice.
          </p>
          <p>
            © {new Date().getFullYear()} {site.legalName || site.name}
            {site.companyNumber && ` · Company no. ${site.companyNumber}`}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
