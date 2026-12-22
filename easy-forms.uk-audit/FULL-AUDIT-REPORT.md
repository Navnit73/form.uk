# SEO audit: easy-forms.uk

Audited 22 December 2026 against the live site (9 indexable pages, plus `/preview` and the 404 page).

## Status after fixes (22 December 2026, not yet deployed)

Page text was left unchanged on request, so some items are only partly done.

- **Done:** item 5 (default canonical), item 7 (`llms.txt`), heading order, address in the organisation schema.
- **Partly done:** item 2. The claim is gone from the deed poll search description, the share text and `llms.txt`. It is still on the home page card (`src/lib/services.ts:55`), with softer versions at `src/app/page.tsx:28` and `:150`.
- **Open, needs a page text change:** item 6 (deed poll price) and the "a Indian" typo in the bio (`src/lib/site.ts`).
- **Open, needs the site owner:** item 1 (Cloudflare setting) and the rest of item 3 (email, legal name, specialist reviewer).
- **Not started:** item 4 (no new pages, on request), share images, sources for the health answers, cookie consent.

The findings below describe the site as it was audited.

## Score: 78 / 100

The score is a weighted judgement, not a measurement from Google.

| Area | Weight | Score | Why |
|---|---|---|---|
| Technical | 22% | 82 | Clean crawl, but `http://` does not redirect to `https://` |
| Content and trust | 23% | 62 | Accurate, but weak trust signals for legal and benefits topics |
| On-page | 20% | 88 | Unique titles, descriptions and one H1 on every page |
| Structured data | 10% | 85 | Valid JSON on every page; organisation details are thin |
| Performance | 10% | 94 | Lab scores 94–96 on mobile |
| AI search readiness | 10% | 75 | Crawlers allowed, clear Q&A; `llms.txt` has the old brand name |
| Images | 5% | 60 | No images on any page; one share image for the whole site |

## Fix first

### 1. `http://` pages load without redirecting to `https://` (High)
- **Evidence:** `http://easy-forms.uk/`, `http://www.easy-forms.uk/` and `http://easy-forms.uk/form-4a-rent-increase-notice` all return 200. Only `https://www` redirects.
- **Why it matters:** every page exists at more than one address, and visitors can type personal details into an unencrypted page. Canonical tags reduce the SEO harm but not the security one. The HSTS header does not help, because browsers ignore it over HTTP.
- **Fix:** Cloudflare dashboard > SSL/TLS > Edge Certificates > turn on "Always Use HTTPS".

### 2. The deed poll "accepted by" claim contradicts GOV.UK and your own page (High)
- **Evidence:** the home page card says "Accepted by HM Passport Office, DVLA, HMRC and UK banks". Similar wording is in the deed poll meta description, the preview page and `llms.txt`. The deed poll page itself says some banks may require an enrolled deed poll, and GOV.UK says some organisations may not accept one you made yourself.
- **Fix:** use wording such as "Can be used as evidence of your new name. Some organisations, such as banks, may ask for an enrolled deed poll."
- **Where:** `src/lib/services.ts:55`, `src/app/change-name-in-uk-by-deedpoll/layout.tsx:7`, `src/app/preview/page.tsx:300`, `public/llms.txt:10`. Also soften `src/app/page.tsx:28` and `:150`.

### 3. Weak trust signals for legal and benefits topics (High)
Google holds pages about law, money and health to a higher standard.
- The contact email is a personal Gmail address.
- The legal name shown is `easy-forms.uk`, which is a domain and not a person or company.
- The author bio describes a software engineer, with nothing about legal or benefits experience. It also has a typo ("a Indian") that appears in the footer of every page.
- Only the Attendance Allowance page has a named author at the top. The two landlord pages and the deed poll page do not.
- There are no customer reviews.

**Fix:** use a domain email, show the real legal name of the person or company, correct the bio and add the author line to the other three form pages. The biggest gain is having a landlord-law or benefits specialist review the pages and naming them, with their permission. Do not invent a UK address, reviewer or reviews.

## Do next

### 4. There are only four pages that can rank (Medium)
There are no guides or tools supporting the four form pages. In the searches I ran, results were GOV.UK, Shelter, NRLA, Net Lawman, LandlordStudio, Property118, Citizens Advice and Age UK. This site did not appear.

The best opportunity is already in the code. The date logic could power two free public calculators:
- **Rent increase date calculator:** `earliestRentStart` in `src/lib/rentDates.ts`, linking to Form 4A.
- **Section 8 notice period calculator:** `earliestCourtDate` in `src/lib/possessionDates.ts`, linking to Form 3A.

Then add a few guides, for example rent arrears (Ground 8), selling a tenanted property (Ground 1A) and what replaced section 21. Check search volumes before writing; I had no keyword data.

The landlord forms look like the most realistic place to start. Form 3A and Form 4A have only applied since May 2026 and small commercial sites already appear. Attendance Allowance is the hardest, with GOV.UK and national charities in the results.

### 5. New pages will point to the home page by default (Medium)
- **Evidence:** `src/app/layout.tsx:33` sets the canonical to `/` for the whole site. Any new page that forgets its own canonical tells Google it is a copy of the home page. The 404 page already does this.
- **Fix:** remove `alternates` from the root layout. All existing pages set their own. Do this before adding guides.

### 6. The deed poll page does not show its price near the first button (Medium)
The other three form pages do. It also has a "Free printable deed poll template" heading, so visitors looking for a free download may feel misled and leave. Add "Free preview · £7.99 to download" beside the first button.

### 7. `llms.txt` still says "Forms UK" (Low)
Lines 1 and 3 have the old name, and its links are relative. Use "Easy Forms UK" and full URLs. This is for AI tools; it does not affect Google rankings.

## Small improvements

- **Heading order:** the Attendance Allowance questions use H4 directly under an H2. Change to H3 in `src/components/forms/AttendanceAllowanceTool.tsx:71`.
- **Organisation schema:** `address` is one text string. Use a `PostalAddress` object.
- **Share images:** every page uses the same one. A separate image per form would make shared links clearer.
- **Generic answers:** the health-condition answers on the Attendance Allowance page are vague and have no sources. Link each to GOV.UK, Citizens Advice or Age UK.

## What is already good

- Robots file, sitemap (9 correct URLs), canonical tags and 404 status are all right.
- Titles are 24–62 characters and descriptions 123–159, all unique.
- Page content is in the HTML, so Google does not need JavaScript to read it.
- `/preview` and the raw PDF files are correctly kept out of search.
- Facts match GOV.UK: Attendance Allowance rates (£76.70 and £114.60), helpline number, £53.05 enrolment fee. The Form 3A notice-period table matches the site's own grounds data.
- GOV.UK links on the site all work.
- On a phone-sized screen (390px), the five main pages have no sideways scrolling and show the main button on the first screen.

### Mobile Lighthouse (one run per page)

| Page | Performance | Accessibility | SEO | Largest paint | Layout shift |
|---|---|---|---|---|---|
| Home | 95 | 100 | 100 | 2.7 s | 0 |
| Attendance Allowance | 94 | 98 | 100 | 2.8 s | 0 |
| Form 4A | 96 | 100 | 100 | 2.3 s | 0.002 |
| Form 3A | 96 | 100 | 100 | 2.4 s | 0.002 |
| Deed poll | 96 | 100 | 100 | 2.2 s | 0 |

Google's target for largest paint is 2.5 s or less. Two pages are slightly over in this simulated slow-phone test. That is not worth work until real-visitor data shows a problem.

## Not SEO, but worth knowing

- **Cookies without consent:** Google Analytics and Microsoft Clarity load on arrival with no consent banner, and 8 third-party cookies were recorded. UK rules generally require consent first. The privacy policy also mentions Google adverts, which have their own consent requirements in the UK.
- **Public code:** the contact page links to a public GitHub repository. The code here notes that payment is only checked in the browser, so check what that repository reveals.

## What I could not check

- **Whether Google has indexed the site.** My search tool returned no pages from it, but that tool is not Google. The domain has Google verification in DNS, so Search Console should show this under "Pages".
- **Real rankings, traffic, search volumes and backlinks.** No Search Console, Analytics or backlink access is set up here.
- **Real-visitor speed.** The speed figures are lab tests.

## Sources

- [Attendance Allowance rates](https://www.gov.uk/attendance-allowance/what-youll-get) and [how to claim](https://www.gov.uk/attendance-allowance/how-to-claim)
- [Make an unenrolled deed poll](https://www.gov.uk/change-name-deed-poll/make-unenrolled-deed-poll) and [enrol a deed poll](https://www.gov.uk/change-name-deed-poll/enrol-a-deed-poll-with-the-courts)
- [Assured tenancy forms](https://www.gov.uk/guidance/assured-tenancy-forms)
- Competing pages: [Net Lawman Form 4A](https://www.netlawman.co.uk/form-4a-section-13-rent-increase-notice), [LandlordStudio section 13](https://www.landlordstudio.com/uk/resources/section-13-rent-increase-notice-template), [LetSafe Form 3A builder](https://letsafeuk.co.uk/shop/form-3a-section-8-notice-builder), [NRLA section 8](https://www.nrla.org.uk/resources/ending-your-tenancy/section-8-notice), [Citizens Advice Attendance Allowance](https://www.citizensadvice.org.uk/benefits/sick-or-disabled-people-and-carers/attendance-allowance/claiming-attendance-allowance/help-with-attendance-allowance-form/?hl=en-GB)
