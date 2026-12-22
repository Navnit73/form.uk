import type { PDFDocument, PDFFont, PDFForm } from 'pdf-lib';
import { Temporal } from 'temporal-polyfill';
import { fillMultiline } from './pdf';
import QUESTIONS from './aa1a.json';

// Official DWP Attendance Allowance claim form AA1A (form version 11/25), filled field by field.
// aa1a.json is generated from a field-by-field map of the GOV.UK PDF: each question with the
// form's wording, a plain-English explanation, its fields and the form's "go to question" rules.

export type Cond = { field: string; is?: string; not?: string; filled?: boolean };
export type AaField = {
  name: string;
  kind: 'yesno' | 'choice' | 'tick' | 'text' | 'long' | 'number' | 'date' | 'nino' | 'sortcode' | 'postcode';
  label: string;
  hint?: string;
  options?: string[]; // the PDF's own box names, so its typos must stay
  optionLabels?: Record<string, string>; // what to show instead, where a box name is unclear
  max?: number;
  on?: string;
  no?: string; // yes/no asked as two separate boxes: name = Yes box, no = No box
  when?: Cond[];
};
export type AaQuestion = { q: number; title: string; text: string; explanation: string; fields: AaField[]; when?: Cond[] };
export type Answers = Record<string, string | boolean>;

export const AA1A = QUESTIONS as AaQuestion[];

// Parts of the form, for grouping the questions on screen.
export const PARTS: { title: string; from: number; to: number }[] = [
  { title: 'About you', from: 1, to: 14 },
  { title: 'If you are filling in the form for someone else', from: 15, to: 15 },
  { title: 'Your illnesses, treatment and the people you see', from: 16, to: 20 },
  { title: 'Reports, tests and your home', from: 21, to: 27 },
  { title: 'Care needs during the day', from: 28, to: 41 },
  { title: 'Care needs during the night', from: 42, to: 46 },
  { title: 'Hospital, care homes and other benefits', from: 47, to: 49 },
  { title: 'How you want to be paid', from: 50, to: 54 },
  { title: 'Statement from someone who knows you (optional)', from: 55, to: 62 },
  { title: 'Extra information, declaration and checklist', from: 63, to: 65 },
];

const value = (a: Answers, name: string) => a[name] ?? '';
const holds = (a: Answers, c: Cond) => {
  const v = value(a, c.field);
  if (c.filled) return v !== '' && v !== false;
  if (c.is !== undefined) return v === c.is || (c.is === 'Yes' && v === true);
  if (c.not !== undefined) return v !== c.not;
  return true;
};
export const shows = (a: Answers, when?: Cond[]) => (when ?? []).every((c) => holds(a, c));

/** Visible questions and fields, so hidden answers (e.g. after changing Yes to No) are never printed. */
export function visibleFields(a: Answers): { q: AaQuestion; f: AaField }[] {
  return AA1A.flatMap((q) => (shows(a, q.when) ? q.fields.filter((f) => shows(a, f.when)).map((f) => ({ q, f })) : []));
}

// Shape check only (2 letters, 6 numbers, A-D), to catch typos; DWP validates the number itself.
const NINO = /^[A-Z]{2}\d{6}[A-D]$/;
export const normNino = (v: string) => v.replace(/\s+/g, '').toUpperCase();
const str = (a: Answers, n: string) => String(value(a, n)).trim();

/** Pensions Act 2014: 66, rising a month at a time to 67 for people born from 6 April 1960 to 5 March 1961. */
export function statePensionDate(dob: string): string {
  const born = Temporal.PlainDate.from(dob);
  const months = dob < '1960-04-06' ? 0 : Math.min(12, Temporal.PlainDate.from('1960-04-06').until(born, { largestUnit: 'months' }).months + 1);
  // shortcut: stops at 67, add the rise to 68 before 2044 (people born from 6 April 1977).
  return born.add({ years: 66, months }).toString();
}

export function aa1aProblems(a: Answers, today = Temporal.Now.plainDateISO().toString()): string[] {
  const p: string[] = [];
  if (!value(a, '01_03')) p.push('Question 1: say whether you are claiming under the special rules.');
  if (!str(a, '01-01i')) p.push('Question 2: enter your surname.');
  if (!str(a, '01-01i 2')) p.push('Question 2: enter your first name.');
  if (!NINO.test(normNino(str(a, '01-02NINO')))) p.push('Question 3: enter a National Insurance number like QQ123456C.');
  const dob = str(a, '01-03Date');
  if (!dob) p.push('Question 4: enter your date of birth.');
  else if (!/^\d{4}-/.test(dob) || dob < '1900') p.push('Question 4: check the year in your date of birth.');
  else if (statePensionDate(dob) > today)
    p.push(`Question 4: you can only claim once you reach State Pension age. With this date of birth, that is on ${ukDate(statePensionDate(dob))}.`);
  if (!str(a, '01-05line1') || !str(a, '01-05line4')) p.push('Question 6: enter your address and postcode.');
  for (const { q, f } of visibleFields(a)) {
    const v = str(a, f.name);
    if (f.kind === 'nino' && f.name !== '01-02NINO' && v && !NINO.test(normNino(v))) p.push(`Question ${q.q}: "${f.label}" should look like QQ123456C.`);
    if (f.kind === 'sortcode' && v && v.replace(/\D/g, '').length !== 6) p.push('Question 52: the sort code should have 6 numbers.');
    if (f.kind === 'number' && v && !/^\d+$/.test(v)) p.push(`Question ${q.q}: "${f.label}" should be a number.`);
    else if (f.max && Number(v) > f.max) p.push(`Question ${q.q}: enter a number from 0 to ${f.max}.`);
    if (f.name === '340' && v && !/^\d{6,10}$/.test(v.replace(/[\s-]/g, ''))) p.push('Question 53: the account number should be 6 to 10 numbers (most have 8).');
  }
  return [...new Set(p)];
}

/** "1950-03-15" -> "15/03/1950". */
const ukDate = (iso: string) => (/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}` : iso);

/** A choice saved as one field with several boxes: pdf-lib's check() only knows the first box's value. */
async function pick(form: PDFForm, name: string, option: string) {
  const { PDFName } = await import('pdf-lib');
  await blackTicks(form, name);
  const field = form.getCheckBox(name).acroField;
  const widgets = field.getWidgets();
  const on = widgets.map((w) => w.getOnValue()).find((v) => v && v.decodeText().startsWith(option));
  if (!on) throw new Error(`${name} has no option ${option}`);
  field.dict.set(PDFName.of('V'), on);
  for (const w of widgets) w.setAppearanceState(w.getOnValue() === on ? on : PDFName.of('Off'));
}

/**
 * Some AA1A boxes (the night "how often" ticks) draw their tick in the grey border colour, which is easy
 * to miss on a scanned form. Redraw those boxes with pdf-lib's standard black tick.
 */
async function blackTicks(form: PDFForm, name: string) {
  const { PDFDict, PDFRawStream, decodePDFRawStream } = await import('pdf-lib');
  const box = form.getCheckBox(name);
  const grey = box.acroField.getWidgets().some((w) => {
    const on = w.getOnValue();
    const normal = w.getAppearances()?.normal;
    const stream = on && normal instanceof PDFDict ? normal.lookup(on) : undefined;
    if (!(stream instanceof PDFRawStream)) return false;
    const ops = new TextDecoder('latin1').decode(decodePDFRawStream(stream).decode());
    return /0\.6\d*\s+0\.6\d*\s+0\.6\d*\s+SCN/.test(ops);
  });
  if (grey) box.updateAppearances();
}

export class TooLongError extends Error {
  name = 'TooLongError';
}

const EXTRA = '354'; // question 63, "Extra information"

/** Writes the visible answers into the official form. Text too long for its box continues at question 63. */
export async function fillAa1a(form: PDFForm, _doc: PDFDocument, t: (s: string) => string, font: PDFFont, a: Answers) {
  // The form stores its font as an escaped "\057ArialMT 10 Tf", which pdf-lib can't read, so it would
  // shrink long answers to 4pt. Give every text box a readable default it understands.
  for (const field of form.getFields()) {
    if (!('setFontSize' in field)) continue;
    const af = (field as unknown as { acroField: { setDefaultAppearance(s: string): void; getWidgets(): { setDefaultAppearance(s: string): void }[] } }).acroField;
    af.setDefaultAppearance('/Helv 10 Tf 0 g');
    for (const w of af.getWidgets()) w.setDefaultAppearance('/Helv 10 Tf 0 g');
  }

  const overflow: string[] = [];
  const fitText = (name: string, text: string, where: string) => {
    const field = form.getTextField(name);
    const { width } = field.acroField.getWidgets()[0].getRectangle();
    const size = [10, 9, 8, 7, 6].find((s) => font.widthOfTextAtSize(text, s) <= width - 4);
    if (size) {
      field.setFontSize(size);
      field.setText(text);
    } else {
      field.setFontSize(8);
      field.setText('See question 63');
      overflow.push(`${where}: ${text}`);
    }
  };
  const fitLong = (name: string, text: string, where: string) => {
    let rest = '';
    for (const size of [10, 9, 8, 7]) {
      rest = fillMultiline(form, name, text, font, size);
      if (!rest) return;
    }
    overflow.push(`${where} (continued): ${rest}`);
  };

  for (const { q, f } of visibleFields(a)) {
    const raw = value(a, f.name);
    if (raw === '' || raw === false) continue;
    const text = t(String(raw).trim());
    const where = `Question ${q.q} - ${f.label}`;
    switch (f.kind) {
      case 'yesno':
        if (f.no) form.getCheckBox(raw === 'Yes' ? f.name : f.no).check();
        else await pick(form, f.name, String(raw));
        break;
      case 'choice':
        await pick(form, f.name, String(raw));
        break;
      case 'tick':
        await blackTicks(form, f.name);
        form.getCheckBox(f.name).check();
        break;
      case 'nino':
        form.getTextField(f.name).setText(normNino(text));
        break;
      case 'sortcode': {
        const d = text.replace(/\D/g, '');
        ['337', '338', '339'].forEach((n, i) => form.getTextField(n).setText(d.slice(i * 2, i * 2 + 2)));
        break;
      }
      case 'date':
        fitText(f.name, ukDate(text), where);
        break;
      case 'postcode':
        fitText(f.name, text.toUpperCase(), where);
        break;
      case 'long':
        if (f.name !== EXTRA) fitLong(f.name, text, where);
        break;
      default:
        fitText(f.name, text, where);
    }
  }

  const extra = [str(a, EXTRA), ...overflow].filter(Boolean).join('\n\n');
  if (extra) {
    let rest = '';
    for (const size of [10, 9, 8, 7, 6]) {
      rest = fillMultiline(form, EXTRA, t(extra), font, size);
      if (!rest) break;
    }
    if (rest) throw new TooLongError('Some answers are too long to fit on the form, even with the extra information page (question 63). Please shorten your longest answers.');
  }
}
