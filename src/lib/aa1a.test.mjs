import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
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
