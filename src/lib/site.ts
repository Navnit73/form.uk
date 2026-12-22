// Single source for brand, contact, legal and E-E-A-T details.
// Empty strings are hidden on the site, so fill these in when you have them.
export const site = {
  name: "Easy Forms UK", // TODO: your website name
  url: "https://easy-forms.uk", // TODO: your domain, no trailing slash
  // Home page title/description: broad, site-level intent (each form page has its own)
  title: "UK Legal Forms & Templates Online — Fill In, Preview, Download",
  description:
    "Fill in UK legal and benefit forms online: Attendance Allowance claim help, Form 4A, Section 8 Form 3A and a deed poll template. Free preview before you pay.",

  // Your own contact details (not DWP, courts or any government body)
  email: "navnitrai5389@gmail.com",
  phone: "+91 7355087072", // TODO e.g. "+44 20 1234 5678"
  address: "khadda, district kushinagar, Uttar Pradesh, India 274802", // TODO optional postal address
  // The same address in parts, for search engines. Change both together.
  postalAddress: { streetAddress: "khadda, district kushinagar", addressRegion: "Uttar Pradesh", postalCode: "274802", addressCountry: "IN" },

  // Legal entity shown in the footer and legal pages
  legalName: "easy-forms.uk", // TODO e.g. "Example Ltd" (falls back to site name)
  companyNumber: "", // TODO optional, e.g. Companies House number

  // Author / reviewer for E-E-A-T
  author: {
    name: "Navnit Rai", // TODO
    role: "Founder", // TODO e.g. "Founder and benefits researcher"
    bio: "Navnit Rai is a Indian entrepreneur and the founder of easy-forms.uk. He is a software engineer by profession and has a passion for creating user-friendly tools that help people.", // TODO 1–2 sentences on relevant experience
    linkedin: "https://www.linkedin.com/in/navnit-rai-9988b6251", // TODO full LinkedIn URL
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
