'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
// PayPal's SDK wrapper loads only when the pay step renders, not with the form page.
const PaymentButton = dynamic(() => import('@/components/payment/PaymentButton').then((m) => m.PaymentButton), { ssr: false });
import SupplyConsent from '@/components/payment/SupplyConsent';
import { downloadBlob } from '@/lib/pdf';
import { formatPrice, site } from '@/lib/site';
import { service, type Service } from '@/lib/services';
import type { PaymentState } from '@/types/payment';

type Props = {
  serviceId: Service['id'];
  filename: string;
  /** Identifies what a payment covers (e.g. property + tenant). Edits that keep it can be re-downloaded free. */
  fingerprint: string;
  build: (paid: boolean) => Promise<Blob>;
  /** Blocking problems with the answers; preview is disabled until empty. */
  problems: string[];
};

type PaidOrder = { orderId: string; fingerprint: string };
const storageKey = (id: string) => `paid:${id}`;

// shortcut: payment is checked in the browser only, so a determined user can unlock a PDF without paying.
// Upgrade to a server-side PayPal order check (e.g. a Cloudflare Worker) if that leak starts to matter.
function readPaid(id: string): PaidOrder[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(storageKey(id)) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function savePaid(id: string, order: PaidOrder) {
  try {
    localStorage.setItem(storageKey(id), JSON.stringify([...readPaid(id), order]));
  } catch {}
}

/** Remount (via `key`) whenever the answers change, so a stale preview is never shown. */
export default function PdfCheckout({ serviceId, filename, fingerprint, build, problems }: Props) {
  const { pricePence, name } = service(serviceId);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setError('');
    try {
      await fn();
    } catch (e) {
      console.error(e);
      // A TooLongError carries a message written for the user; anything else is unexpected.
      setError(e instanceof Error && e.name === 'TooLongError' ? e.message : `Sorry, we couldn't create your PDF. Please try again, or email ${site.email}.`);
    } finally {
      setBusy(false);
    }
  };

  const preview = () =>
    run(async () => {
      const paid = readPaid(serviceId).find((o) => o.fingerprint === fingerprint);
      if (paid) setOrderId(paid.orderId);
      const blob = await build(!!paid);
      setPreviewUrl(URL.createObjectURL(blob));
    });

  const download = () => run(async () => downloadBlob(await build(true), filename));

  const onPaid = (payment: PaymentState) => {
    savePaid(serviceId, { orderId: payment.orderID, fingerprint });
    setOrderId(payment.orderID);
    download();
  };

  if (!previewUrl) {
    return (
      <div className="border-2 border-[#1d70b8] bg-white p-5 sm:p-6 space-y-3">
        {problems.length > 0 && (
          <div role="alert" className="border-l-4 border-red-600 bg-red-50 p-3 text-sm text-red-800">
            <p className="font-bold mb-1">Fix these before you preview:</p>
            <ul className="list-disc pl-5 space-y-0.5">{problems.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        )}
        <button
          type="button"
          onClick={preview}
          disabled={busy || problems.length > 0}
          className="w-full bg-[#00703c] hover:bg-[#005a30] disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-6 text-lg"
        >
          {busy ? 'Creating your preview…' : 'Preview my document free'}
        </button>
        <p className="text-sm text-gray-700">No payment needed to preview. {formatPrice(pricePence)} to download the final PDF.</p>
        {error && <p role="alert" className="text-sm font-bold text-red-700">{error}</p>}
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] items-start">
      <div className="border border-gray-300 bg-gray-100 aspect-[1/1.414] lg:aspect-auto lg:h-[80vh] w-full">
        <iframe src={previewUrl} className="w-full h-full" title={`${name} preview`} />
      </div>
      <aside className="border-2 border-[#1d70b8] bg-white p-5 space-y-3 lg:sticky lg:top-24">
        <a href={previewUrl} target="_blank" rel="noopener" className="block text-[#1d70b8] underline underline-offset-2 font-bold">
          Open the preview in a new tab
        </a>
        {orderId ? (
          <>
            <p className="text-lg font-bold text-[#00703c]">Paid — your PDF is ready.</p>
            <button type="button" onClick={download} disabled={busy} className="w-full bg-[#00703c] hover:bg-[#005a30] text-white font-bold py-3 px-6 text-lg">
              {busy ? 'Preparing…' : 'Download PDF'}
            </button>
            <p className="text-sm text-gray-700">
              PayPal order reference: <span className="font-mono">{orderId}</span>. Keep it in case you need to{' '}
              <Link href="/contact-us" className="underline">contact us</Link>.
            </p>
          </>
        ) : (
          <>
            <div className="flex items-baseline justify-between">
              <p className="font-bold">Download the final PDF</p>
              <p className="text-2xl font-bold">{formatPrice(pricePence)}</p>
            </div>
            <p className="text-sm text-gray-700">One-off payment. No watermark. Correct a typo and download again at no extra cost.</p>
            <SupplyConsent checked={consent} onChange={setConsent} />
            <PaymentButton amount={pricePence} description={`${name} PDF`} onSuccess={onPaid} disabled={!consent} />
            <p className="text-xs text-gray-600">
              If your PDF is faulty or not as described we&apos;ll fix it or refund you. See our{' '}
              <Link href="/terms-and-conditions" className="underline">terms</Link>.
            </p>
          </>
        )}
        {error && <p role="alert" className="text-sm font-bold text-red-700">{error}</p>}
      </aside>
    </div>
  );
}
