import { test } from 'node:test';
import assert from 'node:assert/strict';
import { earliestRentStart, nextPeriodStart, checkRentStart, toFormDate } from './rentDates.ts';

test('monthly tenancy: rent starts on the tenancy day of the month', () => {
  assert.equal(nextPeriodStart('2025-04-20', 'month', '2026-06-01'), '2026-06-20');
  assert.equal(nextPeriodStart('2025-04-20', 'month', '2026-06-21'), '2026-07-20');
  assert.equal(nextPeriodStart('2025-04-20', 'month', '2026-06-20'), '2026-06-20');
});

test('monthly tenancy on the 31st falls back to month end', () => {
  assert.equal(nextPeriodStart('2025-01-31', 'month', '2026-02-02'), '2026-02-28');
  assert.equal(nextPeriodStart('2025-01-31', 'month', '2026-03-01'), '2026-03-31');
});

test('weekly and fortnightly tenancies keep step with the start date', () => {
  // 2025-01-06 is a Monday
  assert.equal(nextPeriodStart('2025-01-06', 'week', '2026-03-04'), '2026-03-09');
  assert.equal(nextPeriodStart('2025-01-06', 'fortnight', '2025-01-08'), '2025-01-20');
  assert.equal(nextPeriodStart('2025-01-06', 'four weeks', '2025-01-07'), '2025-02-03');
});

test('first increase waits 52 weeks from the tenancy start', () => {
  const r = earliestRentStart({ served: '2025-03-01', tenancyStart: '2025-01-15', frequency: 'month' });
  // 52 weeks after 2025-01-15 is 2026-01-14, next period start is 2026-01-15
  assert.equal(r.date, '2026-01-15');
});

test('two-month notice wins when it is later', () => {
  const r = earliestRentStart({ served: '2026-12-21', tenancyStart: '2024-01-10', frequency: 'month', lastIncrease: '2025-06-10' });
  // two months: 2027-02-21 -> next 10th is 2027-03-10
  assert.equal(r.date, '2027-03-10');
});

test('53-week rule when 52 weeks lands more than 6 days before the 4.4 anniversary', () => {
  // last increase 2025-07-01 + 52w = 2026-06-30; anniversary of 4.4 (2010-07-10) in 2026 is 2026-07-10, 10 days later
  const r = earliestRentStart({ served: '2026-01-01', tenancyStart: '2009-07-01', frequency: 'week', lastIncrease: '2025-07-01', firstIncreaseAfter2003: '2010-07-10' });
  assert.ok(r.reasons.some((x) => x.includes('53 weeks')));
  // 2025-07-01 + 53w = 2026-07-07
  assert.ok(r.date >= '2026-07-07');
});

test('checkRentStart flags early and misaligned dates', () => {
  const input = { served: '2026-12-21', tenancyStart: '2024-01-10', frequency: 'month', lastIncrease: '2025-06-10' };
  assert.equal(checkRentStart(input, '2027-03-10').length, 0);
  assert.equal(checkRentStart(input, '2027-02-10').length, 1);
  assert.equal(checkRentStart(input, '2027-03-11').length, 1);
});

test('form date boxes use DDMMYYYY', () => {
  assert.equal(toFormDate('2026-03-05'), '05032026');
  assert.equal(toFormDate(''), '');
});

test('53-week rule compares with the nearest anniversary across New Year (too early before)', () => {
  // 52 weeks after 2024-12-28 is 2025-12-27, 9 days before the 4.4 anniversary 2026-01-05 -> 53 weeks -> 2026-01-03
  const r = earliestRentStart({ served: '2025-09-01', tenancyStart: '2003-01-03', frequency: 'week', lastIncrease: '2024-12-28', firstIncreaseAfter2003: '2004-01-05' });
  assert.ok(r.reasons.some((x) => x.includes('53 weeks')));
  assert.equal(r.date, '2026-01-09');
});

test('53-week rule is not applied when the nearest anniversary is before the 52-week date (too strict before)', () => {
  // 52 weeks after 2025-01-03 is 2026-01-02; nearest anniversary of 2003-12-28 is 2025-12-28, which is earlier
  const r = earliestRentStart({ served: '2025-09-01', tenancyStart: '2003-01-03', frequency: 'week', lastIncrease: '2025-01-03', firstIncreaseAfter2003: '2003-12-28' });
  assert.ok(r.reasons.some((x) => x.includes('52 weeks')));
  assert.equal(r.date, '2026-01-02');
});
