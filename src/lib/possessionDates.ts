import { Temporal } from 'temporal-polyfill';

// Form 3A question 2.1: the earliest date the landlord can apply to court is the day after the
// longest notice period of the grounds used ends (GOV.UK landlord guidance, May 2026).
// Worked example from that guidance: served 1 June 2026 on Grounds 8 + 7 -> 1 August 2026.

export type NoticePeriod = { months: number } | { weeks: number } | null; // null = no notice period (7A, 14)

export function parseNoticePeriod(text: string): NoticePeriod {
  const m = /^(\d+)\s+(month|week)s?/.exec(text.trim());
  if (!m) return null;
  return m[2] === 'month' ? { months: Number(m[1]) } : { weeks: Number(m[1]) };
}

/** Date the period ending the day before it starts: served + N months (same day number) or + N weeks. */
function endPlusOne(served: Temporal.PlainDate, period: NonNullable<NoticePeriod>): Temporal.PlainDate {
  if ('weeks' in period) return served.add({ weeks: period.weeks });
  const date = served.add({ months: period.months });
  // shortcut: when the month is too short (31 Oct + 4 months) the guidance gives no rule; we use the
  // day after month end, which is later and so always safe.
  return date.day === served.day ? date : date.add({ days: 1 });
}

/**
 * Earliest court date for question 2.1. If only no-notice grounds (7A, 14) are used, it is the service date.
 * Otherwise the longest period wins, which is safe even when 7A or 14 is also used.
 */
export function earliestCourtDate(served: string, periods: NoticePeriod[]): string {
  const s = Temporal.PlainDate.from(served);
  let latest = s;
  for (const p of periods) {
    if (!p) continue;
    const d = endPlusOne(s, p);
    if (Temporal.PlainDate.compare(d, latest) > 0) latest = d;
  }
  return latest.toString();
}

/** The notice lapses 12 months after service (question 3). */
export const noticeExpiry = (served: string) => Temporal.PlainDate.from(served).add({ months: 12 }).toString();
