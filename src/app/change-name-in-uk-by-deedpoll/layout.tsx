import { Metadata } from 'next';

const title = 'Deed Poll Form UK: Make Your Deed Poll Online in 2 Minutes';
const description =
  'Fill in the UK deed poll form online and change your name legally. Free preview, £9.99 instant PDF, accepted by HM Passport Office, DVLA, HMRC and UK banks. No solicitor needed.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/change-name-in-uk-by-deedpoll",
    languages: {
      "en-GB": "/change-name-in-uk-by-deedpoll",
      "x-default": "/change-name-in-uk-by-deedpoll",
    },
  },
  openGraph: { title, description, url: 'https://deedpolluk.uk/change-name-in-uk-by-deedpoll', type: 'website', locale: 'en_GB' },
  twitter: { title, description },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
