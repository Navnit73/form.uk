// Jumps to the form on the same page. A plain anchor, so it works without JavaScript;
// the smooth scroll comes from globals.css.
export default function FormCta({ href, label, note }: { href: `#${string}`; label: string; note?: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
      <a
        href={href}
        className="inline-flex items-center justify-center gap-2 bg-[#00703c] hover:bg-[#005a30] text-white font-bold py-3 px-6 text-lg rounded-lg transition-colors focus:outline-none focus:ring-4 focus:ring-[#ffdd00]"
      >
        {label}
        <span aria-hidden="true">↓</span>
      </a>
      {note && <span className="text-sm text-gray-600">{note}</span>}
    </div>
  );
}
