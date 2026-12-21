// Single source for brand, contact, legal and E-E-A-T details.
// Empty strings are hidden on the site, so fill these in when you have them.
export const site = {
  name: "Attendance Allowance Help", // TODO: your website name
  url: "https://deedpolluk.uk", // TODO: your domain, no trailing slash
  title: "Attendance Allowance Form — How to Apply Online or by Post",
  description:
    "Attendance Allowance form (AA1A) explained: who can claim, how to apply online or by post, the helpline number, where to send it and what happens next. Free guide.",

  // Your own contact details (not the DWP helpline)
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
  lastReviewed: "2026-12-21", // update when you re-check facts against GOV.UK
};
