import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import Image from 'next/image';
import PricingSection from '@/components/PricingSection';
import CtaPair from '@/components/CtaPair';

export const metadata: Metadata = {
  title: 'About IPTV Trends TV — Review Guide',
  description:
    'About IPTV Trends TV: the independent IPTV Trends review and setup guide for the USA — honest prices, channel list, Firestick setup and buffering fixes. Not affiliated with IPTV Trends.',
  alternates: { canonical: 'https://iptv-trends-tv.com/about', languages: { en: 'https://iptv-trends-tv.com/about' } },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('About', '/about')} />
      <h1 className="text-center text-4xl font-bold text-slate-900">About IPTV Trends TV</h1>
      <p className="mx-auto mt-4 max-w-3xl text-center leading-relaxed text-slate-600">
        IPTV Trends TV is an independent review and setup guide for IPTV Trends, written for viewers in the USA who want a straight answer before they pay: what it costs, which channels it carries, how it performs on Firestick and Smart TV, and how to fix it when it buffers. We are not affiliated with IPTV Trends and we do not run the service — we review it, explain it, and connect you to activation and support on WhatsApp. The service itself brings live TV from around the world, all major sports and a movie and series library big enough to replace several streaming apps — for a fraction of the price of cable TV.
      </p>
      <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-2xl">
        <Image src="/hero-trends-tv.jpg" alt="Movie night at home with IPTV Trends TV" width={1600} height={865} className="w-full object-cover" priority />
      </div>
      <section className="mx-auto mt-12 max-w-4xl">
        <h2 className="text-2xl text-slate-900">Basic vs Premium</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead><tr className="bg-[#f5f3ff] text-left text-brand-dark"><th className="border border-slate-200 p-3">Feature</th><th className="border border-slate-200 p-3">Basic</th><th className="border border-slate-200 p-3">Premium</th></tr></thead>
            <tbody className="text-slate-600">
              <tr><td className="border border-slate-200 p-3">Live channels</td><td className="border border-slate-200 p-3">10,000+</td><td className="border border-slate-200 p-3">57,000+</td></tr>
              <tr><td className="border border-slate-200 p-3">Movies &amp; series</td><td className="border border-slate-200 p-3">80,000</td><td className="border border-slate-200 p-3">185,000</td></tr>
              <tr><td className="border border-slate-200 p-3">Quality</td><td className="border border-slate-200 p-3">HD / FHD</td><td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td></tr>
              <tr><td className="border border-slate-200 p-3">Sports &amp; PPV</td><td className="border border-slate-200 p-3">NFL / NBA / Champions League</td><td className="border border-slate-200 p-3">All sports &amp; PPV</td></tr>
              <tr><td className="border border-slate-200 p-3">Adult 18+</td><td className="border border-slate-200 p-3">No</td><td className="border border-slate-200 p-3">Optional</td></tr>
              <tr><td className="border border-slate-200 p-3">Price from</td><td className="border border-slate-200 p-3">$14.99/month</td><td className="border border-slate-200 p-3">$19.99/month</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-center text-3xl font-bold text-slate-900">Choose your plan</h2>
        <div className="mt-8"><PricingSection /></div>
        <CtaPair className="mx-auto mt-8 w-full max-w-sm" />
      </section>
    </div>
  );
}
