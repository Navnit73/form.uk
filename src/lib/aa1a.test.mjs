import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { registerHooks } from 'node:module';
import { PDFDocument } from 'pdf-lib';

const questions = JSON.parse(fs.readFileSync(new URL('./aa1a.json', import.meta.url)));
const pdf = await PDFDocument.load(fs.readFileSync(new URL('../../public/forms/aa1a.pdf', import.meta.url)));
const form = pdf.getForm();
const fieldNames = new Set(form.getFields().map((f) => f.getName()));
const onValues = (name) => form.getCheckBox(name).acroField.getWidgets().map((w) => w.getOnValue()?.decodeText() ?? '');

test('the bundled PDF is the 32-page AA1A with 358 fields', () => {
  assert.equal(pdf.getPageCount(), 32);
  assert.equal(fieldNames.size, 358);
});

test('questions 1 to 65 are all present, in order', () => {
  assert.deepEqual(questions.map((q) => q.q), Array.from({ length: 65 }, (_, i) => i + 1));
});

test('every mapped field exists in the PDF', () => {
  const names = questions.flatMap((q) => q.fields.flatMap((f) => [f.name, ...(f.no ? [f.no] : [])]));
  assert.deepEqual(names.filter((n) => !fieldNames.has(n)), []);
  for (const n of ['338', '339']) assert.ok(fieldNames.has(n), `sort code box ${n}`);
});

test('every choice option and tick value matches a box in the PDF', () => {
  for (const q of questions)
    for (const f of q.fields) {
      if (f.kind === 'choice' || (f.kind === 'yesno' && !f.no)) {
        const opts = f.options ?? ['Yes', 'No'];
        for (const o of opts) assert.ok(onValues(f.name).some((v) => v.startsWith(o)), `${f.name} option ${o}`);
      }
      if (f.kind === 'tick') assert.ok(onValues(f.name).includes(f.on), `${f.name} tick ${f.on}`);
    }
});

test('every field has a label and every question a plain-English explanation', () => {
  for (const q of questions) {
    assert.ok(q.explanation.length > 20, `Q${q.q} explanation`);
    for (const f of q.fields) assert.ok(f.label && !/tooltip|multiline|on=|comb/i.test(f.label), `${f.name} label "${f.label}"`);
  }
});

test('show/hide rules only point at fields that exist', () => {
  const all = new Set(questions.flatMap((q) => q.fields.map((f) => f.name)));
  for (const q of questions)
    for (const c of [...(q.when ?? []), ...q.fields.flatMap((f) => f.when ?? [])]) assert.ok(all.has(c.field), `rule on ${c.field}`);
});

// aa1a.ts uses bundler-style imports (no extension, bare JSON), which Node can't resolve by itself.
registerHooks({
  resolve: (specifier, context, next) => next(specifier === './pdf' ? './pdf.ts' : specifier, context),
  load: (url, context, next) =>
    url.endsWith('.json') ? { format: 'module', source: `export default ${fs.readFileSync(new URL(url), 'utf8')}`, shortCircuit: true } : next(url, context),
});
const { aa1aProblems, statePensionDate } = await import('./aa1a.ts');

const TODAY = '2026-12-22';
const valid = {
  '01_03': 'No', '01-01i': 'Smith', '01-01i 2': 'Ann', '01-02NINO': 'QQ123456C', '01-03Date': '1948-03-15',
  '01-05line1': '1 High Street', '01-05line4': 'SW1A 1AA',
};
const problemsWith = (answers) => aa1aProblems({ ...valid, ...answers }, TODAY);

test('a valid claim has no problems', () => {
  assert.deepEqual(problemsWith({}), []);
});

test('question 15 reasons read like the official form, not its internal box names', () => {
  const reason = questions[14].fields.find((f) => f.name === 'x15_1');
  const shown = reason.options.map((o) => reason.optionLabels?.[o] ?? o);
  assert.ok(shown.includes('I want to be appointed to act on their behalf'));
  assert.ok(shown.includes('I hold Power of Attorney for Property and Finance'));
  assert.equal(shown.length, 8);
  assert.ok(!shown.includes('Yes'));
});

test('option labels only rename options that exist', () => {
  for (const f of questions.flatMap((q) => q.fields)) for (const o of Object.keys(f.optionLabels ?? {})) assert.ok(f.options.includes(o), `${f.name} ${o}`);
});

test('State Pension age follows the GOV.UK timetable as it rises from 66 to 67', () => {
  assert.equal(statePensionDate('1960-04-05'), '2026-04-05'); // last 66th birthday
  assert.equal(statePensionDate('1960-04-06'), '2026-05-06'); // 66 years 1 month
  assert.equal(statePensionDate('1960-05-05'), '2026-06-05');
  assert.equal(statePensionDate('1960-05-06'), '2026-07-06'); // 66 years 2 months
  assert.equal(statePensionDate('1961-03-05'), '2028-02-05'); // 66 years 11 months
  assert.equal(statePensionDate('1961-03-06'), '2028-03-06'); // 67
  assert.equal(statePensionDate('1970-01-01'), '2037-01-01');
  // the three month-end examples in the timetable's notes
  assert.equal(statePensionDate('1960-07-31'), '2026-11-30');
  assert.equal(statePensionDate('1960-12-31'), '2027-09-30');
  assert.equal(statePensionDate('1961-01-31'), '2027-11-30');
});

test('a claimant under State Pension age is stopped until the day they reach it', () => {
  assert.match(problemsWith({ '01-03Date': '2026-12-01' }).join(), /Question 4: .*State Pension age/);
  assert.match(problemsWith({ '01-03Date': '1960-12-01' }).join(), /01\/08\/2027/); // 66, but not yet 66 and 8 months
  assert.deepEqual(problemsWith({ '01-03Date': '1960-07-22' }), []); // reached 22 November 2026
  assert.deepEqual(aa1aProblems({ ...valid, '01-03Date': '1960-07-22' }, '2026-11-22'), []);
  assert.equal(aa1aProblems({ ...valid, '01-03Date': '1960-07-22' }, '2026-11-21').length, 1);
});

test('a mistyped year of birth is reported, not crashed on', () => {
  for (const dob of ['0194-03-15', '1848-03-15', '19480-03-15']) assert.match(problemsWith({ '01-03Date': dob }).join(), /Question 4: check the year/, dob);
});

test('an account number must be 6 to 10 digits, with spaces or hyphens allowed', () => {
  for (const ok of ['', '12345678', '1234 5678', '1234-5678', '123456', '1234567890']) assert.deepEqual(problemsWith({ 340: ok }), [], ok);
  for (const bad of ['Test answer', '12345', '12345678901', '1234567X']) assert.match(problemsWith({ 340: bad }).join(), /Question 53/, bad);
});

test('days and nights a week cannot be more than 7', () => {
  for (const [name, q] of [['38', 38], ['41', 41], ['43', 43], ['314', 45]]) {
    const shown = { x40: 'Yes', x42: 'Yes', 302: 'Yes' };
    assert.deepEqual(problemsWith({ ...shown, [name]: '7' }), [], name);
    assert.match(problemsWith({ ...shown, [name]: '8' }).join(), new RegExp(`Question ${q}: .*0 to 7`), name);
  }
  assert.deepEqual(problemsWith({ x30: 'Yes', '30-2': '12' }), []); // times a day has no such limit
});
