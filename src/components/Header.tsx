'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { site } from '@/lib/site';
import { services } from '@/lib/services';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const navLink = (href: string) =>
    `hover:underline underline-offset-4 decoration-2 ${pathname === href ? 'underline text-[#ffdd00]' : ''}`;

  return (
    <header className="bg-[#0b0c0c] text-white border-b-[6px] border-[#1d70b8] w-full sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <svg className="w-7 h-7 text-[#ffdd00] fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <Link href="/" className="text-xl sm:text-2xl font-bold tracking-tight hover:underline underline-offset-4 decoration-2">
            {site.name}
          </Link>
        </div>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-5 font-bold text-sm">
          {services.map((s) => (
            <Link key={s.id} href={s.href} className={navLink(s.href)} aria-current={pathname === s.href ? 'page' : undefined}>
              {s.navLabel}
            </Link>
          ))}
          <Link href="/contact-us" className={navLink('/contact-us')}>Contact</Link>
        </nav>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-white hover:text-gray-300 p-2.5 rounded focus:outline-none focus:ring-2 focus:ring-[#ffdd00]"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isMobileMenuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="lg:hidden bg-[#161718] border-t border-gray-800 px-4 py-4 shadow-xl">
          <ul className="flex flex-col font-bold text-base">
            {[...services.map((s) => ({ href: s.href, label: s.name })), { href: '/contact-us', label: 'Contact' }].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} onClick={() => setIsMobileMenuOpen(false)} className="block py-2.5 border-b border-gray-800">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
