import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#f3f2f1] text-[#0b0c0c] border-t-4 border-[#1d70b8] mt-auto w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {/* Disclaimer + legal bar */}
        <div className="space-y-4 text-xs text-gray-600">
          <p className="leading-relaxed max-w-4xl">
            Deed Poll UK is an independent information service. We are not a law firm and are not affiliated with HM Government. Our guides are general information, not legal advice. Always check requirements on GOV.UK or with the organisation concerned.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p>© {new Date().getFullYear()} Deed Poll UK (deedpolluk.uk). All rights reserved.</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              <li><Link href="/terms-and-conditions" className="underline underline-offset-2 hover:text-[#1d70b8]">Terms and Conditions</Link></li>
              <li><Link href="/privacy-policy" className="underline underline-offset-2 hover:text-[#1d70b8]">Privacy Policy</Link></li>
              <li><Link href="/contact-us" className="underline underline-offset-2 hover:text-[#1d70b8]">Contact</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
