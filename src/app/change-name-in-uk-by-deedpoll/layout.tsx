import { Metadata } from 'next';
import { formatPrice, ogBase, site } from '@/lib/site';
import { service } from '@/lib/services';

const S = service('deed-poll');
const title = 'UK Deed Poll Template — Change Your Name Online';
const description = `Fill in our UK deed poll template to change your name in England and Wales. Free preview, ${formatPrice(S.pricePence)} PDF to print, sign and use as evidence of your new name.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: S.href },
  openGraph: { ...ogBase, title, description, url: `${site.url}${S.href}` },
  twitter: { title, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
