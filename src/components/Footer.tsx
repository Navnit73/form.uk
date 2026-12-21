import Link from 'next/link';
import { site } from '@/lib/site';

const link = 'underline underline-offset-2 hover:text-[#1d70b8]';

export default function Footer() {
  const { author } = site;
  return (
    <footer className="bg-[#f3f2f1] text-[#0b0c0c] border-t-4 border-[#1d70b8] mt-auto w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="font-bold text-base mb-2">{site.name}</p>
            {author.name && (
              <p>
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
          <address className="not-italic space-y-1">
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

        <div className="space-y-4 text-xs text-gray-600">
          <p className="leading-relaxed max-w-4xl">
            {site.name} is an independent information service. We are not the Department for Work and Pensions (DWP)
            or GOV.UK, and we are not affiliated with HM Government. Claiming Attendance Allowance is free through
            GOV.UK. Our guides are general information, not legal or benefits advice.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p>
              © {new Date().getFullYear()} {site.legalName || site.name}
              {site.companyNumber && ` · Company no. ${site.companyNumber}`}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              <li><Link href="/terms-and-conditions" className={link}>Terms and Conditions</Link></li>
              <li><Link href="/privacy-policy" className={link}>Privacy Policy</Link></li>
              <li><Link href="/contact-us" className={link}>Contact</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
