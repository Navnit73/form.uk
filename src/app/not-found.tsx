import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const link = "text-[#1d70b8] font-bold underline underline-offset-2 hover:text-[#003078]";

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Page not found</h1>
      <p className="text-lg text-gray-800 mb-2">If you typed the web address, check it is correct.</p>
      <p className="text-lg text-gray-800 mb-10">
        If you pasted the web address, check you copied the entire address.
      </p>

      <h2 className="text-2xl font-bold mb-4">Choose a form</h2>
      <ul className="grid gap-4 sm:grid-cols-2 mb-10">
        {services.map((s) => (
          <li key={s.id} className="border-t-4 border-[#1d70b8] bg-white p-5 shadow-sm">
            <Link href={s.href} className={`${link} text-lg`}>{s.name}</Link>
            <p className="text-sm text-gray-600 mt-1">{s.audience}</p>
          </li>
        ))}
      </ul>

      <p className="text-gray-800">
        <Link href="/" className={link}>Go to the home page</Link>
        {" "}or{" "}
        <Link href="/contact-us" className={link}>contact us</Link> if a link on {site.name} brought you here.
      </p>
    </div>
  );
}
