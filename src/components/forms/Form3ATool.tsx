'use client';

import { useState } from 'react';
import PdfCheckout from '@/components/PdfCheckout';
import { AddressFields, FieldError, FieldProblems, Section, SelectField, TextField, addressProblems, addressText, emptyAddress, isEmail, useLeftFields, type Address, type Problem } from '@/components/forms/Fields';
import { appendContinuationPages, fillMultiline, fillOfficialForm, postcodeBoxes, unprintableProblem } from '@/lib/pdf';
import { earliestCourtDate, noticeExpiry, parseNoticePeriod } from '@/lib/possessionDates';
import { toFormDate, toLongDate } from '@/lib/rentDates';
import { Temporal } from 'temporal-polyfill';
import GROUNDS from '@/lib/form3aGrounds.json';

type Ground = (typeof GROUNDS)[number];

// Question 4.1 tick boxes. Any ground not listed here ticks "Other" (Check Box 78).
const TICK_BOX: Record<string, string> = {
  '8': 'Check Box 69', '10': 'Check Box 70', '11': 'Check Box 70', '1': 'Check Box 71', '1A': 'Check Box 71',
  '4A': 'Check Box 72', '5A': 'Check Box 72', '5C': 'Check Box 72', '6': 'Check Box 73', '7A': 'Check Box 74',
  '14': 'Check Box 74', '12': 'Check Box 75', '13': 'Check Box 76', '15': 'Check Box 76', '7B': 'Check Box 77',
};
const ROLE_BOX = { landlord: 'Check Box 42', agent: 'Check Box 41', licensor: 'Check Box 43' } as const;
const FONT_SIZE = 9;

const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);

const initial = {
  tenants: '',
  property: emptyAddress,
  grounds: [] as string[],
  reasons: {} as Record<string, string>,
  tenancyStart: '',
  served: '',
  courtDate: '',
  role: 'landlord' as keyof typeof ROLE_BOX,
  signerName: '',
  signerAddress: emptyAddress,
  phone: '',
  email: '',
  dateSigned: '',
  eSign: false,
};
type Data = typeof initial;

const selected = (d: Data): Ground[] => GROUNDS.filter((g) => d.grounds.includes(g.ground));
// Grounds 1 and 1A: "The date that the tenant is asked to leave cannot be within the first 12 months of a new tenancy."
const needsTenancyStart = (d: Data) => d.grounds.includes('1') || d.grounds.includes('1A');
const firstYearEnd = (start: string) => Temporal.PlainDate.from(start).add({ months: 12 }).toString();

const minCourtDate = (d: Data) =>
  isDate(d.served) ? earliestCourtDate(d.served, selected(d).map((g) => parseNoticePeriod(g.noticePeriod))) : '';

function problemsFor(d: Data): Problem[] {
  const p: Problem[] = [];
  const add = (id: string, message: string) => p.push([id, message]);
  if (!d.tenants.trim()) add('tenants', 'Enter the name of every tenant.');
  p.push(...addressProblems('property', d.property, 'property'));
  if (d.grounds.length === 0) add('grounds', 'Choose at least one ground for possession.');
  for (const g of selected(d)) if (!d.reasons[g.ground]?.trim()) add(`reason-${g.ground}`, `Explain why Ground ${g.ground} applies.`);
  if (!isDate(d.served)) add('served', 'Enter the date the tenant will receive the notice.');
  if (!isDate(d.courtDate)) add('court-date', 'Enter the earliest date you can apply to court.');
  else if (minCourtDate(d) && d.courtDate < minCourtDate(d)) add('court-date', `The court date can't be earlier than ${toLongDate(minCourtDate(d))}.`);
  if (needsTenancyStart(d)) {
    if (!isDate(d.tenancyStart)) add('tenancy-start', 'Grounds 1 and 1A: enter the date the tenancy started.');
    else if (isDate(d.courtDate) && d.courtDate < firstYearEnd(d.tenancyStart))
      add('court-date', `Grounds 1 and 1A can't be used to end a tenancy in its first 12 months. The court date must be ${toLongDate(firstYearEnd(d.tenancyStart))} or later.`);
  }
  if (!d.signerName.trim()) add('signer-name', 'Enter the name of the person signing.');
  p.push(...addressProblems('signer', d.signerAddress, "signer's address"));
  if (!d.phone.trim()) add('phone', 'Enter a phone number.');
  if (d.email.trim() && !isEmail(d.email)) add('email', 'Enter a valid email address, or leave it blank.');
  if (!isDate(d.dateSigned)) add('date-signed', 'Enter the date of signing.');
  // Every free-text answer that gets printed.
  const printed = [
    ['tenants', d.tenants], ...addressText('property', d.property),
    ...selected(d).map((g) => [`reason-${g.ground}`, d.reasons[g.ground] ?? '']),
    ['signer-name', d.signerName], ...addressText('signer', d.signerAddress), ['phone', d.phone], ['email', d.email],
  ];
  for (const [id, text] of printed) for (const message of unprintableProblem(text)) add(id, message);
  return p;
}

function build(d: Data, paid: boolean) {
  return fillOfficialForm('/forms/form-3a.pdf', (form, doc, t, font) => {
    const set = (name: string, value: string) => form.getTextField(name).setText(t(value));
    const setAddress = (fields: string[], a: Address) => {
      [a.line1, a.line2, a.town, a.county].forEach((v, i) => set(fields[i], v));
      set(fields[4], postcodeBoxes(a.postcode));
    };
    const grounds = selected(d);

    set('Text Field 132', d.tenants.trim());
    setAddress(['Text Field 116', 'Text Field 115', 'Text Field 114', 'Text Field 113', 'Text Field 112'], d.property);
    set('Text Field 117', toFormDate(d.courtDate));
    for (const g of grounds) form.getCheckBox(TICK_BOX[g.ground] ?? 'Check Box 78').check();

    // 4.2: full legal wording for every ground ("Do not rely on the name of the ground only"),
    // followed by GOV.UK's plain-English explanation, which the landlord guidance advises including.
    const wording = grounds
      .map((g) => `Ground ${g.ground}: ${g.title}\n${g.wording}\n\nExplanation: ${g.explanation}`)
      .join('\n\n');
    const reasons = grounds.map((g) => `Ground ${g.ground}: ${g.title}\n${d.reasons[g.ground].trim()}`).join('\n\n');
    const rest42 = fillMultiline(form, 'Text Field 133', t(wording), font, FONT_SIZE);
    const rest43 = fillMultiline(form, 'Text Field 134', t(reasons), font, FONT_SIZE);

    const signature = d.eSign ? d.signerName : '';
    if (d.eSign) set('Text Field 119', signature);
    form.getCheckBox(ROLE_BOX[d.role]).check();
    set('Text Field 130', toFormDate(d.dateSigned));
    set('Text Field 135', d.signerName);
    setAddress(['Text Field 103', 'Text Field 102', 'Text Field 101', 'Text Field 100', 'Text Field 99'], d.signerAddress);
    set('Text Field 120', d.phone);
    set('Text Field 104', d.email);

    // Overflow goes on the official extra sheet (page 10), then on plain signed continuation pages.
    const overflow = [rest42 && `Question 4.2 (continued)\n${rest42}`, rest43 && `Question 4.3 (continued)\n${rest43}`]
      .filter(Boolean)
      .join('\n\n');
    if (overflow) {
      const rest = fillMultiline(form, 'Text Field 136', overflow, font, FONT_SIZE);
      if (d.eSign) set('Text Field 137', signature);
      set('Text Field 129', toFormDate(d.dateSigned));
      if (rest) appendContinuationPages(doc, `Question 4 (continued)\n${rest}`, font, {
        title: 'Form 3A extra sheet',
        signature,
        date: toLongDate(d.dateSigned),
      });
    }
  }, paid);
}

function GroundPicker({ type, d, toggle }: { type: string; d: Data; toggle: (g: string) => void }) {
  return (
    <fieldset aria-describedby="grounds-error">
      <legend className="font-bold text-lg mb-2 capitalize">{type} grounds</legend>
      <ul className="space-y-2">
        {GROUNDS.filter((g) => g.type === type).map((g) => {
          const on = d.grounds.includes(g.ground);
          return (
            <li key={g.ground} className={`border-2 p-3 ${on ? 'border-[#1d70b8] bg-blue-50' : 'border-gray-200'}`}>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" name="grounds" className="w-6 h-6 mt-0.5 shrink-0" checked={on} onChange={() => toggle(g.ground)} />
                <span>
                  <strong>Ground {g.ground}: {g.title}</strong>
                  <span className="block text-sm text-gray-700">Notice: {g.noticePeriod}</span>
                </span>
              </label>
              {on && <p className="mt-2 text-sm text-gray-800 whitespace-pre-line pl-9">{g.explanation}</p>}
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}

export default function Form3ATool() {
  const [d, setD] = useState<Data>(initial);
  const { left, handlers } = useLeftFields();
  const set = <K extends keyof Data>(k: K) => (v: Data[K]) => setD((prev) => ({ ...prev, [k]: v }));
  const toggle = (g: string) =>
    setD((prev) => ({ ...prev, grounds: prev.grounds.includes(g) ? prev.grounds.filter((x) => x !== g) : [...prev.grounds, g] }));

  const min = minCourtDate(d);
  const fieldProblems = problemsFor(d);
  const problems = [...new Set(fieldProblems.map(([, message]) => message))];
  // A payment covers one property, so fixing a typo in a name or address line doesn't ask to pay again.
  const fingerprint = d.property.postcode.replace(/\s+/g, '').toUpperCase();

  return (
    <FieldProblems value={fieldProblems.filter(([id]) => id in left)}>
    <div className="space-y-6" data-clarity-mask="True" {...handlers}>
      <Section title="1. Tenant and property">
        <TextField id="tenants" label="Full name of every tenant" hint="Write every person named as a tenant on the tenancy agreement, exactly as written there. Missing a joint tenant can make the notice invalid. One name per line." multiline value={d.tenants} onChange={set('tenants')} />
        <AddressFields id="property" legend="Address of the property" hint="The home you want to get back." value={d.property} onChange={set('property')} />
      </Section>

      <Section title="2. Grounds for possession">
        <p className="text-sm text-gray-700">
          Tick each ground you will rely on in court. We add the full legal wording from Schedule 2 of the Housing Act 1988 for you.
          Mandatory grounds mean the court must order possession if you prove them; for discretionary grounds it must also be reasonable.
        </p>
        <GroundPicker type="mandatory" d={d} toggle={toggle} />
        <GroundPicker type="discretionary" d={d} toggle={toggle} />
        <FieldError id="grounds" />
      </Section>

      {d.grounds.length > 0 && (
        <Section title="3. Why each ground applies">
          <p className="text-sm text-gray-700">
            In your own words, explain the facts for each ground and include as much evidence as you can, such as amounts
            owed, dates and what happened. This goes in question 4.3.
          </p>
          {selected(d).map((g) => (
            <TextField
              key={g.ground}
              id={`reason-${g.ground}`}
              label={`Ground ${g.ground}: ${g.title}`}
              hint="Say what happened, when, and what proof you have. For example: amounts owed and dates, letters sent, or reports."
              multiline
              value={d.reasons[g.ground] ?? ''}
              onChange={(v) => setD((prev) => ({ ...prev, reasons: { ...prev.reasons, [g.ground]: v } }))}
            />
          ))}
        </Section>
      )}

      <Section title="4. Dates">
        {needsTenancyStart(d) && (
          <TextField id="tenancy-start" label="Date the tenancy started" hint="Needed for Grounds 1 and 1A: you can't use them to end a tenancy in its first 12 months. Check the tenancy agreement." type="date" value={d.tenancyStart} onChange={set('tenancyStart')} className="sm:w-1/2" />
        )}
        <TextField id="served" label="Date the tenant will receive the notice" hint="The day the tenant actually gets the notice. The notice period starts on this day. If you post it, allow a few days for delivery." type="date" value={d.served} onChange={set('served')} className="sm:w-1/2" />
        <TextField id="court-date" label="Earliest date you can apply to court (question 2.1)" hint="The first day you are allowed to ask the court for possession. It must be after the notice period ends. You can choose a later date, never an earlier one." type="date" value={d.courtDate} onChange={set('courtDate')} className="sm:w-1/2" />
        {min && d.grounds.length > 0 && (
          <div className="bg-[#f3f2f1] border-l-4 border-[#1d70b8] p-4 text-sm space-y-2" aria-live="polite">
            <p className="text-base">Earliest court date for these grounds: <strong>{toLongDate(min)}</strong></p>
            <p>The notice expires on {toLongDate(noticeExpiry(d.served))}, 12 months after it is served. You must start court proceedings before then.</p>
            {selected(d).some((g) => g.ground === '7A' || g.ground === '14') && d.grounds.length > 1 && (
              <p>Grounds 7A and 14 need no notice period, but you are also relying on grounds that do, so we use the longest period.</p>
            )}
            {d.courtDate !== min && (
              <button type="button" onClick={() => set('courtDate')(min)} className="underline font-bold text-[#1d70b8]">Use {toLongDate(min)}</button>
            )}
          </div>
        )}
      </Section>

      <Section title="5. Signature and contact details">
        <SelectField id="role" label="I am the" hint="Landlord: you own and let the property. Agent: you act for the landlord. Licensor: only if the occupier has a licence (an agricultural occupancy) rather than a tenancy." value={d.role} onChange={set('role')} options={[
          { value: 'landlord', label: 'Landlord' }, { value: 'agent', label: "Landlord's agent" }, { value: 'licensor', label: 'Licensor' },
        ]} />
        <TextField id="signer-name" label="Full name" hint="The person signing the notice. For joint landlords, one can sign for everyone, or each can sign the printout." value={d.signerName} onChange={set('signerName')} autoComplete="name" />
        <AddressFields id="signer" legend="Your address" hint="Where the tenant and the court can send letters to you." value={d.signerAddress} onChange={set('signerAddress')} />
        <div className="grid sm:grid-cols-2 gap-3">
          <TextField id="phone" label="Phone number" hint="The tenant or court may use this to contact you." type="tel" value={d.phone} onChange={set('phone')} autoComplete="tel" />
          <TextField id="email" label="Email" optional type="email" hint="If you give an email, the tenant and court may serve documents on you by email." value={d.email} onChange={set('email')} autoComplete="email" />
        </div>
        <TextField id="date-signed" label="Date of signing" hint="Usually today, or the day you will sign the printout." type="date" value={d.dateSigned} onChange={set('dateSigned')} className="sm:w-1/2" />
        <label className="flex items-start gap-3">
          <input type="checkbox" className="w-6 h-6 mt-0.5" checked={d.eSign} onChange={(e) => set('eSign')(e.target.checked)} />
          <span>Sign electronically by putting my typed name in the signature box. <span className="text-gray-600">Leave unticked to sign the printout by hand.</span></span>
        </label>
      </Section>

      <PdfCheckout
        key={JSON.stringify(d)}
        serviceId="form-3a"
        filename="form-3a-section-8-notice.pdf"
        fingerprint={fingerprint}
        build={(paid) => build(d, paid)}
        problems={problems}
      />
    </div>
    </FieldProblems>
  );
}
