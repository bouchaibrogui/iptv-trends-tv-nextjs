import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description:
    'Disclaimer for IPTV Trends TV: an independent review and setup guide, not affiliated with IPTV Trends. Prices and channel lists can change — confirm on WhatsApp before you buy.',
  alternates: { canonical: 'https://iptv-trends-tv.com/disclaimer', languages: { en: 'https://iptv-trends-tv.com/disclaimer' } },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Disclaimer', '/disclaimer')} />
      <h1 className="text-4xl font-bold text-slate-900">Disclaimer</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        IPTV Trends TV is an independent review and setup guide. We are <strong className="text-slate-900">not affiliated with, endorsed by, or connected to IPTV Trends</strong>, and this website is not the official website of IPTV Trends. All trademarks, brand names and channel names mentioned on this site belong to their respective owners.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Prices and availability can change</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Prices, plans, channel lists and features described on this site are based on the information available when each page was written. They can change without notice. Always confirm the current price and what is included on WhatsApp before you pay.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">No guarantee of results</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Streaming quality depends on your internet connection, your device and your home network. Our guides explain how to set up the service and how to fix common problems, but we cannot guarantee a particular speed, channel or picture quality on your setup. The free 24-hour trial exists so you can test everything on your own TV before you subscribe.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Use the service lawfully</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        You are responsible for using any IPTV service in line with the laws of your country and the terms of the service itself. If you are unsure whether a service is permitted where you live, check your local rules first.
      </p>
      <p className="mt-6 text-sm text-slate-500">
        Questions about this disclaimer? See our <Link href="/contact" className="font-bold text-brand-dark">contact page</Link> or read the <Link href="/about" className="font-bold text-brand-dark">about page</Link>.
      </p>
    </article>
  );
}
