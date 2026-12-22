'use client';

import { useState } from 'react';
import PdfCheckout from '@/components/PdfCheckout';
import { TextField } from '@/components/forms/Fields';
import { AA1A, PARTS, aa1aProblems, fillAa1a, normNino, shows, type AaField, type AaQuestion, type Answers } from '@/lib/aa1a';
import { fillOfficialForm, unprintableProblem } from '@/lib/pdf';

// Hints for field types that need the same explanation everywhere.
const KIND_HINT: Partial<Record<AaField['kind'], string>> = {
  date: 'Pick the date from the calendar.',
  nino: '2 letters, 6 numbers and 1 letter, for example QQ123456C.',
  postcode: 'For example SW1A 1AA.',
  number: 'A number only, for example 3.',
};

const htmlId = (name: string) => `aa-${name.replace(/\W/g, '_')}`;

function Choice({ f, options, value, onChange }: { f: AaField; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="font-bold mb-1">{f.label}</legend>
      {f.hint && <p className="text-sm text-gray-600 mb-1.5">{f.hint}</p>}
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {options.map((o) => (
          <label key={o} className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name={htmlId(f.name)} className="w-6 h-6" checked={value === o} onChange={() => onChange(o)} />
            {f.optionLabels?.[o] ?? o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Field({ f, a, set }: { f: AaField; a: Answers; set: (name: string, v: string | boolean) => void }) {
  const value = String(a[f.name] ?? '');
  const hint = f.hint ?? KIND_HINT[f.kind];
  const common = { id: htmlId(f.name), label: f.label, hint, value, onChange: (v: string) => set(f.name, v) };
  switch (f.kind) {
    case 'yesno':
      return <Choice f={f} options={['Yes', 'No']} value={value} onChange={(v) => set(f.name, v)} />;
    case 'choice':
      return <Choice f={f} options={f.options ?? []} value={value} onChange={(v) => set(f.name, v)} />;
    case 'tick':
      return (
        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" className="w-6 h-6 mt-0.5 shrink-0" checked={a[f.name] === true} onChange={(e) => set(f.name, e.target.checked)} />
          <span>{f.label}{f.hint && <span className="block text-sm text-gray-600">{f.hint}</span>}</span>
        </label>
      );
    case 'long':
      return <TextField {...common} multiline />;
    case 'date':
      return <TextField {...common} type="date" className="sm:w-1/2" />;
    case 'number':
      return <TextField {...common} inputMode="numeric" className="sm:w-1/2" />;
    case 'postcode':
    case 'nino':
    case 'sortcode':
      return <TextField {...common} className="sm:w-1/2" />;
    default:
      return <TextField {...common} />;
  }
}

function Question({ q, a, set }: { q: AaQuestion; a: Answers; set: (name: string, v: string | boolean) => void }) {
  const fields = q.fields.filter((f) => shows(a, f.when));
  return (
    <section className="border-t border-gray-300 pt-5 space-y-3" aria-labelledby={`aa-q${q.q}`}>
      <h3 id={`aa-q${q.q}`} className="text-lg font-bold">
        Question {q.q}: {q.title}
      </h3>
      <div className="bg-[#f3f2f1] border-l-4 border-[#1d70b8] p-3 text-base">
        <p className="font-bold text-sm text-[#1d70b8] mb-0.5">In plain English</p>
        <p>{q.explanation}</p>
      </div>
      {fields.length === 0 ? (
        <p className="text-sm text-gray-700">Nothing to fill in here. You do this part by hand on the printed form.</p>
      ) : (
        <div className="space-y-4">{fields.map((f) => <Field key={f.name} f={f} a={a} set={set} />)}</div>
      )}
    </section>
  );
}

export default function AttendanceAllowanceTool() {
  const [a, setA] = useState<Answers>({});
  const set = (name: string, v: string | boolean) => setA((prev) => ({ ...prev, [name]: v }));
  const problems = [...aa1aProblems(a), ...unprintableProblem(a)];
  // A payment covers one claimant; their NI number identifies them, so typo fixes elsewhere stay free.
  const fingerprint = normNino(String(a['01-02NINO'] ?? '')) || String(a['01-01i'] ?? '').trim().toLowerCase();

  return (
    <div className="space-y-4" data-clarity-mask="True">
      {PARTS.map((part, i) => {
        const qs = AA1A.filter((q) => q.q >= part.from && q.q <= part.to && shows(a, q.when));
        return (
          <details key={part.title} open={i === 0} className="bg-white border-t-4 border-[#1d70b8] group">
            <summary className="cursor-pointer p-5 sm:p-6 text-xl font-bold flex justify-between gap-3">
              <span>
                {i + 1}. {part.title}
                <span className="block text-sm font-normal text-gray-600">
                  Questions {part.from}{part.to !== part.from && `–${part.to}`}
                  {qs.length === 0 && ' · not needed because of your earlier answers'}
                </span>
              </span>
              <span aria-hidden="true" className="group-open:rotate-180 transition-transform">▾</span>
            </summary>
            <div className="px-5 sm:px-6 pb-6 space-y-6">
              {qs.map((q) => <Question key={q.q} q={q} a={a} set={set} />)}
            </div>
          </details>
        );
      })}

      <div className="bg-[#f3f2f1] border-l-4 border-[#00703c] p-4 text-base space-y-2">
        <p className="font-bold">After you download</p>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Print the form and check every answer.</li>
          <li>Sign by hand in black ink at question 20 (consent) and question 64 (declaration). DWP can&apos;t pay until the declaration is signed.</li>
          <li>Post it to <strong>Freepost DWP Attendance Allowance</strong>. You don&apos;t need a stamp or a postcode.</li>
          <li>Tip: phone 0800 731 0122 first and ask for a form. Your claim can then start from the date of the call, if you return the form within 6 weeks.</li>
        </ol>
      </div>

      <PdfCheckout
        key={JSON.stringify(a)}
        serviceId="attendance-allowance"
        filename="attendance-allowance-form-aa1a.pdf"
        fingerprint={fingerprint}
        build={(paid) => fillOfficialForm('/forms/aa1a.pdf', (form, doc, t, font) => fillAa1a(form, doc, t, font, a), paid, { flattenPaid: true })}
        problems={problems}
      />
    </div>
  );
}
