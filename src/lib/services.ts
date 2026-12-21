// The four services. Home page cards, header, footer, sitemap and checkout prices all read from here,
// so each page keeps one URL, one primary keyword and one price.
export type Service = {
  id: "attendance-allowance" | "form-4a" | "form-3a" | "deed-poll";
  href: string;
  name: string; // card title and primary keyword of the page
  navLabel: string;
  audience: string;
  summary: string;
  pricePence: number;
  lastReviewed: string; // YYYY-MM-DD. Bump only when this page or its form is re-checked against GOV.UK.
};

export const services: Service[] = [
  {
    id: "attendance-allowance",
    href: "/attendance-allowance-form",
    name: "Attendance Allowance Form",
    navLabel: "Attendance Allowance",
    audience: "For people over State Pension age and their carers",
    summary:
      "Fill in the official DWP AA1A claim form with every question explained in plain English. Download it ready to sign and post.",
    pricePence: 799,
    lastReviewed: "2026-12-21",
  },
  {
    id: "form-4a",
    href: "/form-4a-rent-increase-notice",
    name: "Form 4A Rent Increase Notice",
    navLabel: "Form 4A",
    audience: "For private landlords and letting agents in England",
    summary:
      "Propose a new rent under section 13. We fill in the official GOV.UK Form 4A and check the notice period and start date for you.",
    pricePence: 999,
    lastReviewed: "2026-12-21",
  },
  {
    id: "form-3a",
    href: "/section-8-notice-form-3a",
    name: "Section 8 Notice (Form 3A)",
    navLabel: "Section 8 (Form 3A)",
    audience: "For private landlords and letting agents in England",
    summary:
      "Seek possession on the correct grounds. We fill in the official GOV.UK Form 3A with the legal wording and work out the earliest court date.",
    pricePence: 1499,
    lastReviewed: "2026-12-21",
  },
  {
    id: "deed-poll",
    href: "/change-name-in-uk-by-deedpoll",
    name: "UK Deed Poll Template",
    navLabel: "Deed Poll",
    audience: "For anyone aged 16 or over changing their name",
    summary:
      "Create a correctly worded, unenrolled deed poll to change your name. Accepted by HM Passport Office, DVLA, HMRC and UK banks.",
    pricePence: 799,
    lastReviewed: "2026-12-21",
  },
];

export const service = (id: Service["id"]) => services.find((s) => s.id === id)!;
