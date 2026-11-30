import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy policy for IPTV Trends TV: what information we collect when you contact us on WhatsApp or by email, and how it is used. No accounts, no tracking profiles.',
  alternates: { canonical: 'https://iptv-trends-tv.com/privacy', languages: { en: 'https://iptv-trends-tv.com/privacy' } },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={breadcrumbJsonLd('Privacy Policy', '/privacy')} />
      <h1 className="text-4xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        IPTV Trends TV is a review and setup guide. You can read every page on this site without creating an account and without giving us your name, email address or payment details.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">What we collect</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-600">
        <li><strong className="text-slate-900">Messages you send us.</strong> When you contact us on WhatsApp or by email at info@iptv-trends-tv.com, we receive the information you choose to share — usually your phone number or email address, your device details and your question — so we can answer you and activate a trial or subscription.</li>
        <li><strong className="text-slate-900">Basic visit data.</strong> Like most websites, our hosting may record standard server logs (pages visited, browser type, approximate location from the IP address) to keep the site running and to spot errors. We do not build advertising profiles from this data.</li>
      </ul>
      <h2 className="mt-8 text-2xl text-slate-900">How we use it</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        We use your messages only to reply, to set up the trial or subscription you asked for, and to fix problems you report. We do not sell your information, and we do not share it with advertisers.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">WhatsApp and email</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Messages you send on WhatsApp are handled by WhatsApp under its own privacy policy, and emails are handled by your email provider. Do not send passwords or full card details in a message — activation never needs them.
      </p>
      <h2 className="mt-8 text-2xl text-slate-900">Your choices</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        You can ask us to delete the messages you sent us by writing to info@iptv-trends-tv.com. If this policy changes, the updated version will be published on this page.
      </p>
      <p className="mt-6 text-sm text-slate-500">
        Last updated: November 2026. See also our <Link href="/terms" className="font-bold text-brand-dark">terms of service</Link> and <Link href="/disclaimer" className="font-bold text-brand-dark">disclaimer</Link>.
      </p>
    </article>
  );
}
