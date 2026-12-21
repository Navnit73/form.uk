'use client';

import type { ReactNode } from 'react';

export const inputClass =
  'w-full border-2 border-[#0b0c0c] px-3 py-2 text-base focus:outline-none focus:ring-4 focus:ring-[#ffdd00]';

type Common = { id: string; label: string; hint?: ReactNode; optional?: boolean };

function Label({ id, label, hint, optional }: Common) {
  return (
    <>
      <label htmlFor={id} className="block font-bold mb-1">
        {label} {optional && <span className="font-normal text-gray-600">(optional)</span>}
      </label>
      {hint && <p id={`${id}-hint`} className="text-sm text-gray-600 mb-1.5">{hint}</p>}
    </>
  );
}

export function TextField({ value, onChange, type = 'text', multiline, autoComplete, inputMode, className = '', ...c }: Common & {
  value: string;
  onChange: (v: string) => void;
  type?: 'text' | 'email' | 'tel' | 'date';
  multiline?: boolean;
  autoComplete?: string;
  inputMode?: 'decimal' | 'numeric';
  className?: string;
}) {
  const props = {
    id: c.id,
    value,
    autoComplete,
    'aria-describedby': c.hint ? `${c.id}-hint` : undefined,
    className: inputClass,
  };
  return (
    <div className={className}>
      <Label {...c} />
      {multiline ? (
        <textarea {...props} rows={3} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...props} type={type} inputMode={inputMode} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

export function SelectField<T extends string>({ value, onChange, options, ...c }: Common & {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div>
      <Label {...c} />
      <select id={c.id} value={value} onChange={(e) => onChange(e.target.value as T)} className={inputClass} aria-describedby={c.hint ? `${c.id}-hint` : undefined}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

export type Address = { line1: string; line2: string; town: string; county: string; postcode: string };
export const emptyAddress: Address = { line1: '', line2: '', town: '', county: '', postcode: '' };
export const addressProblems = (a: Address, what: string) => [
  ...(!a.line1.trim() ? [`Enter the first line of the ${what}.`] : []),
  ...(!a.town.trim() ? [`Enter the town or city of the ${what}.`] : []),
  ...(!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(a.postcode.trim()) ? [`Enter a valid UK postcode for the ${what}.`] : []),
];

export function AddressFields({ id, legend, hint, value, onChange }: { id: string; legend: string; hint?: string; value: Address; onChange: (a: Address) => void }) {
  const set = (k: keyof Address) => (v: string) => onChange({ ...value, [k]: v });
  return (
    <fieldset className="space-y-3">
      <legend className="font-bold text-lg mb-1">{legend}</legend>
      {hint && <p className="text-sm text-gray-600 -mt-2">{hint}</p>}
      <TextField id={`${id}-line1`} label="Address line 1" value={value.line1} onChange={set('line1')} autoComplete="address-line1" />
      <TextField id={`${id}-line2`} label="Address line 2" optional value={value.line2} onChange={set('line2')} autoComplete="address-line2" />
      <div className="grid sm:grid-cols-2 gap-3">
        <TextField id={`${id}-town`} label="Town or city" value={value.town} onChange={set('town')} autoComplete="address-level2" />
        <TextField id={`${id}-county`} label="County" optional value={value.county} onChange={set('county')} />
      </div>
      <TextField id={`${id}-postcode`} label="Postcode" hint="For example SW1A 1AA." value={value.postcode} onChange={set('postcode')} autoComplete="postal-code" className="sm:w-48" />
    </fieldset>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t-4 border-[#1d70b8] bg-white p-5 sm:p-6 space-y-4">
      <h3 className="text-xl font-bold">{title}</h3>
      {children}
    </section>
  );
}
