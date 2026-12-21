import { test } from 'node:test';
import assert from 'node:assert/strict';
import { earliestCourtDate, parseNoticePeriod, noticeExpiry } from './possessionDates.ts';

test('parses the notice periods used in the grounds data', () => {
  assert.deepEqual(parseNoticePeriod('4 months'), { months: 4 });
  assert.deepEqual(parseNoticePeriod('2 weeks'), { weeks: 2 });
  assert.equal(parseNoticePeriod('none (can apply to court immediately after service)'), null);
});

test('GOV.UK worked example: served 1 June 2026 on Grounds 8 (4 weeks) and 7 (2 months) gives 1 August 2026', () => {
  assert.equal(earliestCourtDate('2026-06-01', [{ weeks: 4 }, { months: 2 }]), '2026-08-01');
});

test('4 weeks from 1 June: period runs 1–28 June, court date 29 June', () => {
  assert.equal(earliestCourtDate('2026-06-01', [{ weeks: 4 }]), '2026-06-29');
});

test('only no-notice grounds: the service date', () => {
  assert.equal(earliestCourtDate('2026-06-01', [null]), '2026-06-01');
});

test('no-notice ground with a notice ground: longest period still applies', () => {
  assert.equal(earliestCourtDate('2026-06-01', [null, { weeks: 2 }]), '2026-06-15');
});

test('month-end: 31 October + 4 months moves to 1 March, never earlier', () => {
  assert.equal(earliestCourtDate('2026-10-31', [{ months: 4 }]), '2027-03-01');
});

test('notice expires 12 months after service', () => {
  assert.equal(noticeExpiry('2026-06-01'), '2027-06-01');
});
