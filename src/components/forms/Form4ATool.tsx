'use client';

import { useState } from 'react';
import PdfCheckout from '@/components/PdfCheckout';
import { AddressFields, FieldProblems, Section, SelectField, TextField, addressProblems, addressText, emptyAddress, isEmail, useLeftFields, type Address, type Problem } from '@/components/forms/Fields';
import { fillOfficialForm, postcodeBoxes, unprintableProblem } from '@/lib/pdf';
import { RENT_FREQUENCIES, checkRentStart, earliestRentStart, toFormDate, toLongDate, type RentFrequency } from '@/lib/rentDates';

const CHARGES = [
  ['councilTax', 'Council tax', 'Text Field 129', 'Text Field 130'],
  ['water', 'Water charges', 'Text Field 131', 'Text Field 132'],
  ['fuel', 'Electricity, gas or other fuel', 'Text Field 133', 'Text Field 134'],
  ['comms', 'Communication services (phone, internet, TV)', 'Text Field 135', 'Text Field 136'],
  ['service', 'Fixed service charges', 'Text Field 137', 'Text Field 138'],
] as const;
type ChargeKey = (typeof CHARGES)[number][0];

const money = (v: string) => v.replace(/[£,\s]/g, '');
const isMoney = (v: string) => /^\d+(\.\d{1,2})?$/.test(money(v));
const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);

const initial = {
  tenants: '',
  property: emptyAddress,
  landlordName: '',
  landlordAddress: emptyAddress,
  landlordPhone: '',
  landlordEmail: '',
  hasAgent: false,
  agentName: '',
  agentAddress: emptyAddress,
  agentPhone: '',
  agentEmail: '',
  frequency: 'month' as RentFrequency,
  currentRent: '',
  tenancyStart: '',
  lastIncrease: '',
  firstIncreaseAfter2003: '',
  served: '',
  newRent: '',
  newRentStart: '',
  charges: Object.fromEntries(CHARGES.map(([k]) => [k, { now: 'nil', proposed: 'nil' }])) as Record<ChargeKey, { now: string; proposed: string }>,
  signer: 'landlord' as 'landlord' | 'agent',
  printName: '',
  dateSigned: '',
  eSign: false,
};
type Data = typeof initial;

/** `badDates`: ids of date fields holding a half-typed or impossible date, which the browser reports as blank. */
function problemsFor(d: Data, badDates: Record<string, boolean>): Problem[] {
  const p: Problem[] = [];
  const add = (id: string, message: string) => p.push([id, message]);
  if (!d.tenants.trim()) add('tenants', 'Enter the name of every tenant.');
  p.push(...addressProblems('property', d.property, 'property'));
  if (!d.landlordName.trim()) add('landlord-name', "Enter the landlord's name.");
  p.push(...addressProblems('landlord', d.landlordAddress, "landlord's address"));
  if (d.hasAgent) {
    if (!d.agentName.trim()) add('agent-name', "Enter the agent's name.");
    p.push(...addressProblems('agent', d.agentAddress, "agent's address"));
  }
  if (d.landlordEmail.trim() && !isEmail(d.landlordEmail)) add('landlord-email', 'Enter a valid email address for the landlord, or leave it blank.');
  if (d.hasAgent && d.agentEmail.trim() && !isEmail(d.agentEmail)) add('agent-email', 'Enter a valid email address for the agent, or leave it blank.');
  if (!isMoney(d.currentRent) || Number(money(d.currentRent)) <= 0) add('current-rent', 'Enter the current rent as an amount, for example 950.00.');
  if (!isMoney(d.newRent) || Number(money(d.newRent)) <= 0) add('new-rent', 'Enter the proposed new rent as an amount.');
  else if (isMoney(d.currentRent) && Number(money(d.newRent)) <= Number(money(d.currentRent)))
    add('new-rent', 'The proposed new rent must be higher than the current rent. Form 4A is only for rent increases.');
  if (!isDate(d.tenancyStart)) add('tenancy-start', 'Enter the date the tenancy started.');
  if (d.lastIncrease ? !isDate(d.lastIncrease) : badDates['last-increase'])
    add('last-increase', 'Enter a real date for the most recent rent increase, or clear it if there was none.');
  if (d.firstIncreaseAfter2003 ? !isDate(d.firstIncreaseAfter2003) : badDates['first-2003'])
    add('first-2003', 'Enter a real date for the first rent increase after 11 February 2003, or clear it if there was none.');
  if (!isDate(d.served)) add('served', 'Enter the date the tenant will receive the notice.');
  if (!isDate(d.newRentStart)) add('new-rent-start', 'Choose the date the new rent starts.');
  // ISO "YYYY-MM-DD" strings compare correctly as plain strings.
  if (isDate(d.tenancyStart) && isDate(d.served) && d.served < d.tenancyStart)
    add('served', 'The notice date must be on or after the date the tenancy started.');
  if (isDate(d.lastIncrease)) {
    if (isDate(d.tenancyStart) && d.lastIncrease < d.tenancyStart) add('last-increase', 'The most recent rent increase must be on or after the date the tenancy started.');
    if (isDate(d.served) && d.lastIncrease > d.served) add('last-increase', 'The most recent rent increase must be before the date the tenant receives this notice.');
  }
  if (isDate(d.firstIncreaseAfter2003)) {
    if (d.firstIncreaseAfter2003 <= '2003-02-11') add('first-2003', 'The first rent increase after 11 February 2003 must be after that date. Leave it blank if there was none.');
    if (!d.lastIncrease) add('first-2003', 'You gave a first increase after 11 February 2003, so also enter the date of the most recent rent increase.');
    else if (d.firstIncreaseAfter2003 > d.lastIncrease) add('first-2003', 'The first increase after 11 February 2003 cannot be later than the most recent increase.');
  }
  if (isDate(d.dateSigned) && isDate(d.served) && d.dateSigned > d.served)
    add('date-signed', 'The date of signing must be on or before the date the tenant receives the notice.');
  if (isDate(d.tenancyStart) && isDate(d.served) && isDate(d.newRentStart))
    for (const message of checkRentStart(rentInput(d), d.newRentStart)) add('new-rent-start', message);
  for (const [k, label] of CHARGES) {
    for (const which of ['now', 'proposed'] as const) {
      const v = d.charges[k][which];
      if (v.trim().toLowerCase() !== 'nil' && !isMoney(v)) add(`${k}-${which}`, `${label}: write "nil" or an amount.`);
    }
  }
  if (d.signer === 'agent' && !d.hasAgent) add('signer', "You chose the agent as signer: tick 'A letting agent is acting for the landlord' and add their details.");
  if (!d.printName.trim()) add('print-name', 'Enter the name of the person signing.');
  if (!isDate(d.dateSigned)) add('date-signed', 'Enter the date of signing.');
  // Every free-text answer that gets printed; the rest are already limited to amounts and dates.
  const printed = [
    ['tenants', d.tenants], ...addressText('property', d.property),
    ['landlord-name', d.landlordName], ...addressText('landlord', d.landlordAddress), ['landlord-phone', d.landlordPhone], ['landlord-email', d.landlordEmail],
    ...(d.hasAgent ? [['agent-name', d.agentName], ...addressText('agent', d.agentAddress), ['agent-phone', d.agentPhone], ['agent-email', d.agentEmail]] : []),
    ['print-name', d.printName],
  ];
  for (const [id, text] of printed) for (const message of unprintableProblem(text)) add(id, message);
  return p;
}

const rentInput = (d: Data) => ({
  served: d.served,
  tenancyStart: d.tenancyStart,
  frequency: d.frequency,
  lastIncrease: isDate(d.lastIncrease) ? d.lastIncrease : undefined,
  firstIncreaseAfter2003: isDate(d.firstIncreaseAfter2003) ? d.firstIncreaseAfter2003 : undefined,
});

const fmtMoney = (v: string) => (v.trim().toLowerCase() === 'nil' ? 'nil' : Number(money(v)).toFixed(2));

function build(d: Data, paid: boolean) {
  return fillOfficialForm('/forms/form-4a.pdf', (form, _doc, t) => {
    const set = (name: string, value: string) => form.getTextField(name).setText(t(value));
    const setAddress = (fields: string[], a: Address) => {
      set(fields[0], a.line1);
      set(fields[1], a.line2);
      set(fields[2], a.town);
      set(fields[3], a.county);
      set(fields[4], postcodeBoxes(a.postcode));
    };
    const per = `per ${d.frequency}`;

    set('Text Field 109', d.tenants.trim());
    setAddress(['Text Field 93', 'Text Field 92', 'Text Field 91', 'Text Field 90', 'Text Field 1018'], d.property);
    set('Text Field 95', d.landlordName);
    setAddress(['Text Field 107', 'Text Field 106', 'Text Field 105', 'Text Field 104', 'Text Field 103'], d.landlordAddress);
    set('Text Field 99', d.landlordPhone);
    set('Text Field 100', d.landlordEmail);
    if (d.hasAgent) {
      set('Text Field 128', d.agentName);
      setAddress(['Text Field 1017', 'Text Field 1016', 'Text Field 1015', 'Text Field 1011', 'Text Field 1010'], d.agentAddress);
      set('Text Field 127', d.agentPhone);
      set('Text Field 101', d.agentEmail);
    }
    set('Text Field 114', fmtMoney(d.currentRent));
    set('Text Field 113', per);
    set('Text Field 102', toFormDate(d.tenancyStart));
    set('Text Field 1014', toFormDate(d.lastIncrease));
    set('Text Field 1012', toFormDate(d.firstIncreaseAfter2003));
    set('Text Field 116', fmtMoney(d.newRent));
    set('Text Field 115', per);
    set('Text Field 108', toFormDate(d.newRentStart));
    for (const [k, , nowField, proposedField] of CHARGES) {
      set(nowField, fmtMoney(d.charges[k].now));
      set(proposedField, fmtMoney(d.charges[k].proposed));
    }
    if (d.eSign) set('Text Field 111', d.printName);
    form.getCheckBox(d.signer === 'landlord' ? 'Check Box 37' : 'Check Box 36').check();
    set('Text Field 112', d.printName);
    set('Text Field 1013', toFormDate(d.dateSigned));
  }, paid);
}

export default function Form4ATool() {
  const [d, setD] = useState<Data>(initial);
  // The signer starts out valid, so its error can show as soon as the choice is made.
  const { left, handlers } = useLeftFields({ signer: false });
  const set = <K extends keyof Data>(k: K) => (v: Data[K]) => setD((prev) => ({ ...prev, [k]: v }));
  const setCharge = (k: ChargeKey, which: 'now' | 'proposed') => (v: string) =>
    setD((prev) => ({ ...prev, charges: { ...prev.charges, [k]: { ...prev.charges[k], [which]: v } } }));

  const earliest = isDate(d.tenancyStart) && isDate(d.served) ? earliestRentStart(rentInput(d)) : null;
  const fieldProblems = problemsFor(d, left);
  const problems = [...new Set(fieldProblems.map(([, message]) => message))];
  // A payment covers one property, so fixing a typo in a name or address line doesn't ask to pay again.
  const fingerprint = d.property.postcode.replace(/\s+/g, '').toUpperCase();
  const freqOptions = RENT_FREQUENCIES.map((f) => ({ value: f, label: `Per ${f}` }));

  return (
    <FieldProblems value={fieldProblems.filter(([id]) => id in left)}>
    <div className="space-y-6" data-clarity-mask="True" {...handlers}>
      <Section title="1. Tenant and property">
        <TextField id="tenants" label="Full name of every tenant" hint="Write every person named as a tenant on the tenancy agreement, exactly as written there. One name per line." multiline value={d.tenants} onChange={set('tenants')} />
        <AddressFields id="property" legend="Address of the property" hint="The home you rent out to the tenant." value={d.property} onChange={set('property')} />
      </Section>

      <Section title="2. Landlord">
        <TextField id="landlord-name" label="Landlord's full name" hint="Your name as it appears on the tenancy agreement. If more than one person is the landlord, write all their names." value={d.landlordName} onChange={set('landlordName')} autoComplete="name" />
        <AddressFields id="landlord" legend="Landlord's contact address" hint="Where the tenant can send letters to the landlord. This can be different from the rented home." value={d.landlordAddress} onChange={set('landlordAddress')} />
        <div className="grid sm:grid-cols-2 gap-3">
          <TextField id="landlord-phone" label="Phone" optional hint="So the tenant can call about the new rent." type="tel" value={d.landlordPhone} onChange={set('landlordPhone')} autoComplete="tel" />
          <TextField id="landlord-email" label="Email" optional hint="So the tenant can reply in writing." type="email" value={d.landlordEmail} onChange={set('landlordEmail')} autoComplete="email" />
        </div>
        <label className="flex items-center gap-3 font-bold">
          <input type="checkbox" className="w-6 h-6" checked={d.hasAgent} onChange={(e) => set('hasAgent')(e.target.checked)} />
          A letting agent is acting for the landlord
        </label>
        <p className="text-sm text-gray-600 -mt-2 pl-9">Tick this if a letting agent manages the tenancy and is sending this notice for you. Their details go in section 3 of the form.</p>
        {d.hasAgent && (
          <div className="space-y-3 border-l-4 border-gray-300 pl-4">
            <TextField id="agent-name" label="Agent's name" hint="The letting agency's name, or the person at the agency dealing with this." value={d.agentName} onChange={set('agentName')} />
            <AddressFields id="agent" legend="Agent's address" value={d.agentAddress} onChange={set('agentAddress')} />
            <div className="grid sm:grid-cols-2 gap-3">
              <TextField id="agent-phone" label="Phone" optional type="tel" value={d.agentPhone} onChange={set('agentPhone')} />
              <TextField id="agent-email" label="Email" optional type="email" value={d.agentEmail} onChange={set('agentEmail')} />
            </div>
          </div>
        )}
      </Section>

      <Section title="3. Rent and dates">
        <div className="grid sm:grid-cols-2 gap-3">
          <SelectField id="frequency" label="How often is rent paid?" hint="How often the tenant pays rent, for example every month. The law calls this the tenancy period. Form 4A only works for a month or less." value={d.frequency} onChange={set('frequency')} options={freqOptions} />
          <TextField id="current-rent" label="Current rent (£)" hint="What the tenant pays now for each period. Numbers only, for example 950.00." inputMode="decimal" value={d.currentRent} onChange={set('currentRent')} />
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <TextField id="tenancy-start" label="Date the tenancy started" hint="The first day of the tenancy. Check the tenancy agreement." type="date" value={d.tenancyStart} onChange={set('tenancyStart')} />
          <TextField id="last-increase" label="Date of the most recent rent increase" optional hint="The day the rent last went up. Leave blank if it has never gone up since the tenancy began. We use this to check a year has passed." type="date" value={d.lastIncrease} onChange={set('lastIncrease')} />
        </div>
        <TextField id="first-2003" label="Date of the first rent increase after 11 February 2003" optional hint="Only matters for older tenancies. If the rent went up at any time after 11 February 2003, give the date of the first of those rises. It decides whether 52 or 53 weeks must pass. Leave blank if none." type="date" value={d.firstIncreaseAfter2003} onChange={set('firstIncreaseAfter2003')} className="sm:w-1/2" />
        <TextField id="served" label="Date the tenant will receive this notice" hint="The day the tenant actually gets the notice, not the day you write it. If you post it, allow a few days for delivery. Handing it over in person is easiest to prove." type="date" value={d.served} onChange={set('served')} className="sm:w-1/2" />

        <div className="grid sm:grid-cols-2 gap-3">
          <TextField id="new-rent" label={`Proposed new rent (£ per ${d.frequency})`} hint="The new amount you want the tenant to pay each period. If they think it is too high they can ask a tribunal to decide." inputMode="decimal" value={d.newRent} onChange={set('newRent')} />
          <TextField id="new-rent-start" label="Date the new rent starts" hint="Must be the first day of a rent period and at least two months after the tenant gets the notice. If unsure, use the date we suggest below." type="date" value={d.newRentStart} onChange={set('newRentStart')} />
        </div>
        {earliest && (
          <div className="bg-[#f3f2f1] border-l-4 border-[#1d70b8] p-4 text-sm space-y-2" aria-live="polite">
            <p className="text-base">
              Earliest valid start date: <strong>{toLongDate(earliest.date)}</strong>
            </p>
            <ul className="list-disc pl-5">{earliest.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
            {d.newRentStart !== earliest.date && (
              <button type="button" onClick={() => set('newRentStart')(earliest.date)} className="underline font-bold text-[#1d70b8]">
                Use {toLongDate(earliest.date)}
              </button>
            )}
          </div>
        )}
      </Section>

      <Section title="4. Bills included in the rent">
        <p className="text-sm text-gray-700">
          Only include bills the rent covers, that the tenant doesn&apos;t pay separately. Write &quot;nil&quot; or the amount {`per ${d.frequency}`}.
          Don&apos;t include variable service charges.
        </p>
        <div className="space-y-3">
          {CHARGES.map(([k, label]) => (
            <fieldset key={k} className="grid grid-cols-2 gap-3 sm:w-2/3">
              <legend className="font-bold col-span-2 mb-1">{label}</legend>
              <TextField id={`${k}-now`} label="Now" hint="Amount in today's rent, or nil." value={d.charges[k].now} onChange={setCharge(k, 'now')} />
              <TextField id={`${k}-proposed`} label="Proposed" hint="Amount in the new rent, or nil." value={d.charges[k].proposed} onChange={setCharge(k, 'proposed')} />
            </fieldset>
          ))}
        </div>
      </Section>

      <Section title="5. Signature">
        <SelectField id="signer" label="Who is signing?" hint="The landlord, or a letting agent with permission to act for them." value={d.signer} onChange={set('signer')} options={[{ value: 'landlord', label: 'The landlord' }, { value: 'agent', label: "The landlord's agent" }]} />
        <div className="grid sm:grid-cols-2 gap-3">
          <TextField id="print-name" label="Full name of the person signing" hint="This is printed under the signature." value={d.printName} onChange={set('printName')} />
          <TextField id="date-signed" label="Date of signing" hint="Usually today, or the day you will sign the printout." type="date" value={d.dateSigned} onChange={set('dateSigned')} />
        </div>
        <label className="flex items-start gap-3">
          <input type="checkbox" className="w-6 h-6 mt-0.5" checked={d.eSign} onChange={(e) => set('eSign')(e.target.checked)} />
          <span>Sign electronically by putting my typed name in the signature box. <span className="text-gray-600">Form 4A can be signed electronically or by hand. Leave unticked to sign the printout.</span></span>
        </label>
      </Section>

      <div id="checkout" className="scroll-mt-24">
        <PdfCheckout
          key={JSON.stringify(d)}
          serviceId="form-4a"
          filename="form-4a-rent-increase-notice.pdf"
          fingerprint={fingerprint}
          build={(paid) => build(d, paid)}
          problems={problems}
        />
      </div>
    </div>
    </FieldProblems>
  );
}
