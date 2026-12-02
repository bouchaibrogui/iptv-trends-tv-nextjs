import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd, { orgJsonLd, websiteJsonLd } from '@/components/JsonLd';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://iptv-trends-tv.com'),
  title: {
    default: 'IPTV Trends TV | Review, Prices & Setup',
    template: '%s | IPTV Trends TV',
  },
  description:
    'IPTV Trends TV: the independent IPTV Trends review and setup guide for the USA — honest prices, channel list, Firestick setup, buffering fixes and the free 24-hour trial. Not affiliated with IPTV Trends.',
  keywords: ['iptv trends review', 'iptv trends tv', 'is iptv trends legit', 'iptv trends price', 'iptv trends free trial', 'iptv trends firestick setup', 'iptv trends channels list'],
  alternates: {
    canonical: 'https://iptv-trends-tv.com/',
    languages: { en: 'https://iptv-trends-tv.com/' },
  },
  openGraph: {
    type: 'website',
    url: 'https://iptv-trends-tv.com/',
    siteName: 'IPTV Trends TV',
    title: 'IPTV Trends TV | Review, Prices & Setup',
    description: 'Independent IPTV Trends review and setup guide: prices, channels, Firestick setup, buffering fixes and the free 24-hour trial.',
    images: [{ url: '/hero-trends-tv.jpg', width: 1600, height: 900, alt: 'IPTV Trends TV review and setup guide — watch in 4K at home in the USA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IPTV Trends TV | Review, Prices & Setup',
    description: 'Independent IPTV Trends review: prices, channels, setup and free trial.',
    images: ['/hero-trends-tv.jpg'],
  },
  icons: { icon: [{ url: '/favicon.ico' }, { url: '/logo-trends-tv.svg', type: 'image/svg+xml' }], apple: '/logo-trends-tv.svg' },
  verification: {
    other: {
      'msvalidate.01': 'E37583D7AAC066138F23618DBD2D9E87',
      'google-site-verification': 'ErArwPtN9avoDA3S5sh-9eIfuIDQtD6C-B-YdbV4EEk',
    },
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[orgJsonLd(), websiteJsonLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
