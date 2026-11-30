import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of service for IPTV Trends TV: how to use this independent IPTV Trends review and setup guide, the free trial, payments and refunds.',
  alternates: { canonical: 'https://iptv-trends-tv.com/terms', languages: { en: 'https://iptv-trends-tv.com/terms' } },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Terms of Service', '/terms')} />
      <h1 className="text-4xl font-bold text-slate-900">Terms of Service</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        By using iptv-trends-tv.com you agree to these terms. IPTV Trends TV is an independent review and setup guide for IPTV Trends. We are not affiliated with IPTV Trends and we do not operate the IPTV service itself.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Using this website</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The guides, reviews, prices and channel lists on this site are provided for information only. Prices and availability can change — confirm the current price on WhatsApp before you pay. You may not copy our articles or images and republish them as your own.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Free trial</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The free 24-hour trial needs no card details. It is for testing the service on your own TV and internet connection before you subscribe. One trial per household. After the trial ends, access stops unless you buy a plan.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Subscriptions and payments</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Subscriptions are activated over WhatsApp after payment, using the payment methods confirmed there. Plans are for personal use on the number of devices stated in the plan. Sharing login details beyond your plan, or reselling access without a reseller agreement, can lead to the subscription being closed without a refund.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Refunds</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        If the service does not work and our support team cannot fix it, you can request a refund. See the full <Link href="/refund-policy" className="font-bold text-brand-dark">refund policy</Link> for details.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Fair use and the law</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        You are responsible for using any IPTV service in line with the laws of your country. We are not liable for interruptions caused by your internet provider, your device, or changes made by the service provider.
      </p>
      <p className="mt-6 text-sm text-slate-500">
        Last updated: November 2026. Questions? <Link href="/contact" className="font-bold text-brand-dark">Contact us on WhatsApp</Link>.
      </p>
    </article>
  );
}
