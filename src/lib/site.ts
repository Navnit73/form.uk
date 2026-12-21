// Single source for brand, contact, legal and E-E-A-T details.
// Empty strings are hidden on the site, so fill these in when you have them.
export const site = {
  name: "Forms UK", // TODO: your website name
  url: "https://deedpolluk.uk", // TODO: your domain, no trailing slash
  // Home page title/description: broad, site-level intent (each form page has its own)
  title: "UK Legal Forms & Templates Online — Fill In, Preview, Download",
  description:
    "Fill in UK legal and benefit forms online: Attendance Allowance claim help, Form 4A, Section 8 Form 3A and a deed poll template. Free preview before you pay.",

  // Your own contact details (not DWP, courts or any government body)
  email: "navnit@deedpolluk.uk", // TODO
  phone: "", // TODO e.g. "+44 20 1234 5678"
  address: "", // TODO optional postal address

  // Legal entity shown in the footer and legal pages
  legalName: "", // TODO e.g. "Example Ltd" (falls back to site name)
  companyNumber: "", // TODO optional, e.g. Companies House number

  // Author / reviewer for E-E-A-T
  author: {
    name: "", // TODO
    role: "", // TODO e.g. "Founder and benefits researcher"
    bio: "", // TODO 1–2 sentences on relevant experience
    linkedin: "", // TODO full LinkedIn URL
  },
};

export const formatPrice = (pence: number) => `£${(pence / 100).toFixed(2)}`;
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Shared Open Graph fields. A page's own `openGraph` replaces the root layout's entirely,
// so every page spreads this in to keep the site name and share image.
export const ogBase = {
  siteName: site.name,
  locale: "en_GB",
  type: "website" as const,
  images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: site.name }],
};
