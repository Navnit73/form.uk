import { Temporal } from 'temporal-polyfill';

// Form 4A (section 13(2) Housing Act 1988 as amended, Notes A1–A4) start-date rules.
// Dates are ISO "YYYY-MM-DD" strings. Where the form is ambiguous we pick the LATER date,
// because a later start date can never make the notice invalid.

export type RentFrequency = 'week' | 'fortnight' | 'four weeks' | 'month';
export const RENT_FREQUENCIES: RentFrequency[] = ['week', 'fortnight', 'four weeks', 'month'];

const D = (iso: string) => Temporal.PlainDate.from(iso);
const max = (a: Temporal.PlainDate, b: Temporal.PlainDate) => (Temporal.PlainDate.compare(a, b) >= 0 ? a : b);
const PERIOD_DAYS: Record<Exclude<RentFrequency, 'month'>, number> = { week: 7, fortnight: 14, 'four weeks': 28 };

/** First day of a tenancy period on or after `from`. */
export function nextPeriodStart(tenancyStart: string, frequency: RentFrequency, from: string): string {
  const start = D(tenancyStart);
  let date = D(from);
  if (Temporal.PlainDate.compare(date, start) <= 0) return start.toString();

  if (frequency === 'month') {
    // shortcut: tenancies starting on the 29th–31st use the last day of shorter months; the form gives no rule.
    const onDay = (d: Temporal.PlainDate) => d.with({ day: Math.min(start.day, d.daysInMonth) });
    let candidate = onDay(date);
    if (Temporal.PlainDate.compare(candidate, date) < 0) candidate = onDay(date.add({ months: 1 }).with({ day: 1 }));
    return candidate.toString();
  }

  const period = PERIOD_DAYS[frequency];
  const elapsed = start.until(date, { largestUnit: 'days' }).days;
  const periods = Math.ceil(elapsed / period);
  date = start.add({ days: periods * period });
  return date.toString();
}

export type RentStartInput = {
  served: string; // date the tenant receives the notice
  tenancyStart: string; // Q4.2
  frequency: RentFrequency;
  lastIncrease?: string; // Q4.3, blank if none since the tenancy began
  firstIncreaseAfter2003?: string; // Q4.4, blank if none since 11 Feb 2003
};

/** Earliest date the new rent can start, and the reasons that set it. */
export function earliestRentStart(input: RentStartInput): { date: string; reasons: string[] } {
  const reasons: string[] = [];
  const twoMonths = D(input.served).add({ months: 2 });
  let earliest = twoMonths;
  reasons.push(`At least two months after the tenant receives the notice: ${twoMonths.toString()}.`);

  if (input.lastIncrease) {
    const last = D(input.lastIncrease);
    let weeks = 52;
    if (input.firstIncreaseAfter2003) {
      // Note A3: the new date can't be more than 6 days before the anniversary of the Q4.4 date; if it would be, wait 53 weeks.
      const candidate = last.add({ weeks: 52 });
      const first = D(input.firstIncreaseAfter2003);
      // The anniversary nearest the 52-week date, which may fall in the year before or after it (New Year).
      const daysBefore = [candidate.year - 1, candidate.year, candidate.year + 1]
        .map((year) => candidate.until(first.with({ year }), { largestUnit: 'days' }).days)
        .reduce((a, b) => (Math.abs(b) < Math.abs(a) ? b : a));
      if (daysBefore > 6) weeks = 53;
    }
    const after = last.add({ weeks });
    reasons.push(`At least ${weeks} weeks after the last rent increase: ${after.toString()}.`);
    earliest = max(earliest, after);
  } else {
    const after = D(input.tenancyStart).add({ weeks: 52 });
    reasons.push(`The first increase can't start until 52 weeks after the tenancy began: ${after.toString()}.`);
    earliest = max(earliest, after);
  }

  const aligned = nextPeriodStart(input.tenancyStart, input.frequency, earliest.toString());
  if (aligned !== earliest.toString()) reasons.push(`Moved to the start of the next tenancy period: ${aligned}.`);
  return { date: aligned, reasons };
}

/** Problems with a start date the user picked, or [] if it is valid. */
export function checkRentStart(input: RentStartInput, start: string): string[] {
  const problems: string[] = [];
  const { date: earliest } = earliestRentStart(input);
  if (Temporal.PlainDate.compare(D(start), D(earliest)) < 0) problems.push(`The new rent can't start before ${toLongDate(earliest)}.`);
  if (nextPeriodStart(input.tenancyStart, input.frequency, start) !== start)
    problems.push('The new rent must start on the first day of a tenancy period (Note A4).');
  return problems;
}

/** "2026-03-05" -> "05032026" for the form's DDMMYYYY date boxes. */
export const toFormDate = (iso: string) => (iso ? iso.slice(8, 10) + iso.slice(5, 7) + iso.slice(0, 4) : '');

/** "5 March 2026" for display. */
export const toLongDate = (iso: string) =>
  D(iso).toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
