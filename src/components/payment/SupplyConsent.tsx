'use client';

// Consumer Contracts Regulations 2013 (reg. 37): the 14-day cancellation right for digital content
// is only lost if the buyer expressly consents and acknowledges it before supply. Terms section 3 relies on this.
export default function SupplyConsent({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-start gap-3 text-sm cursor-pointer">
      <input type="checkbox" className="w-5 h-5 mt-0.5 shrink-0" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>
        I want my PDF straight away and understand that I lose my 14-day right to cancel once it is available to download.
      </span>
    </label>
  );
}
