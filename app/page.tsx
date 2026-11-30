import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import Counter, { Particles } from '@/components/Effects';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import CtaPair from '@/components/CtaPair';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'IPTV Trends TV Review 2026 | 4K Guide',
  },
  description:
    'IPTV Trends TV is the independent IPTV Trends review and setup guide for the USA: honest prices, the full channel list, Firestick setup, buffering fixes and a free 24-hour trial. Not affiliated with IPTV Trends.',
  alternates: { canonical: 'https://iptv-trends-tv.com/', languages: { en: 'https://iptv-trends-tv.com/' } },
};

const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'IPTV Trends TV Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://iptv-trends-tv.com/hero-trends-tv.jpg',
  brand: { '@type': 'Brand', name: 'IPTV Trends TV' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'IPTV Trends TV',
  url: 'https://iptv-trends-tv.com/',
  logo: 'https://iptv-trends-tv.com/logo-trends-tv.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@iptv-trends-tv.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@iptv-trends-tv.com',
    availableLanguage: ['English'],
  },
};

const TONIGHT = [
  { time: '1:00 PM', ch: 'FOX', show: 'NFL Sunday — early games' },
  { time: '4:25 PM', ch: 'CBS', show: 'NFL Sunday — late games' },
  { time: '8:20 PM', ch: 'NBC', show: 'Sunday Night Football' },
  { time: '9:00 PM', ch: 'HBO', show: 'Sunday night premiere' },
];

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  const [topGuide, ...restGuides] = featured;
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — centred editorial hero on lavender, image framed below the copy */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#f5f3ff] via-[#fdfaff] to-white">
        <Particles />
        <div className="relative mx-auto max-w-4xl px-4 pb-10 pt-14 text-center sm:pt-20">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-1.5 text-xs font-bold tracking-[0.2em] text-brand-dark shadow-sm">
            <span aria-hidden="true">↗</span> TRENDING NOW IN THE USA — MORE THAN 185,000+ STREAMS
          </p>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            IPTV Trends TV
            <span className="grad-text mt-1 block">reviewed &amp; explained</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
            The independent review &amp; setup guide for IPTV Trends — what it costs, which channels it carries, how it performs on Firestick and Smart TV, and how to fix buffering. The service itself offers 57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription.
          </p>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-slate-600">
            Worried it might be a scam, or that you will pay before seeing the quality? You do not have to take our word for it: try it free, no risk, no card, no pressure — test the real service for 24 hours, see the channels and the picture quality with your own eyes, and pay only when you are 100% convinced. If it is not for you, just walk away.
          </p>
          <CtaPair className="mx-auto mt-8 w-full max-w-sm" />
          <p className="mt-4 text-sm text-slate-500">✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Cancel anytime</p>
          <p className="mt-3 text-sm"><Link href="/plans" className="font-bold text-brand-dark">or see all plans &amp; prices →</Link></p>
        </div>
        <div className="relative mx-auto max-w-5xl px-4 pb-14">
          <figure className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-purple-900/25">
            <Image
              src="/hero-trends-tv.jpg"
              alt="IPTV Trends TV — 4K sports and movies at home"
              width={1600}
              height={900}
              className="h-[300px] w-full object-cover sm:h-[420px]"
              priority
            />
            <figcaption className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#d946ef] px-4 py-2 text-xs font-bold text-white shadow-lg">
              <span aria-hidden="true">↗</span> LIVE NOW — 57,000+ CHANNELS
            </figcaption>
          </figure>
          {/* Tonight on TV — horizontal schedule strip under the hero image */}
          <div className="card mt-5 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between" aria-label="Tonight on TV">
            <p className="shrink-0 text-xs font-bold tracking-[0.25em] text-brand-dark">↗ TONIGHT ON TV</p>
            <ul className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {TONIGHT.map((t) => (
                <li key={t.ch + t.time} className="border-l-2 border-fuchsia-300 pl-3">
                  <span className="block font-display text-sm font-bold text-slate-900">{t.time} · {t.ch}</span>
                  <span className="block text-xs text-slate-500">{t.show}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TRENDING TICKER — purple band, channels scrolling with ↗ */}
      <section className="overflow-hidden bg-gradient-to-r from-[#5b21b6] via-[#7c3aed] to-[#c026d3] py-3" aria-label="Trending channels">
        <div className="marquee-track items-center gap-8">
          {[...CHANNELS, ...CHANNELS].map((c, i) => (
            <span key={i} className="flex items-center gap-2 whitespace-nowrap text-sm font-bold text-white">
              <span className="text-fuchsia-200" aria-hidden="true">↗</span> {c}
            </span>
          ))}
        </div>
      </section>

      {/* PRICING — first after the hero */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-brand-dark">↗ OUR IPTV PLANS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold text-slate-900">Simple prices, <span className="grad-text">no surprises</span></h2>
        <p className="mt-2 text-center text-slate-500">Pick a plan — every Buy button opens WhatsApp for instant activation, or try free first.</p>
        <div className="mt-10"><PricingSection /></div>
      </section>

      {/* STATS — full-width purple gradient band */}
      <section className="bg-gradient-to-r from-[#5b21b6] via-[#7c3aed] to-[#c026d3] py-12" aria-label="Service statistics">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 lg:grid-cols-4">
          <Counter value={57000} suffix="+" label="Live channels" tone="dark" />
          <Counter value={185000} suffix="+" label="Movies &amp; series" tone="dark" />
          <Counter value={49000} suffix="+" label="Series in the library" tone="dark" />
          <Counter value={24} suffix="h" label="Free trial, no card needed" tone="dark" />
        </div>
      </section>

      {/* WHY US — numbered editorial rows */}
      <section className="mx-auto max-w-4xl px-4 py-16">
        <p className="text-sm font-bold tracking-[0.25em] text-brand-dark">↗ WHY IPTV TRENDS TV</p>
        <h2 className="mt-2 font-display text-4xl font-bold text-slate-900">Why IPTV Trends TV</h2>
        <ol className="mt-8 divide-y divide-purple-100 border-y border-purple-100">
          {[
            ['01', 'Premium sports & PPV', 'NFL Sunday Ticket games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees.'],
            ['02', 'True 4K & 8K', 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.'],
            ['03', 'Free 24-hour trial', 'Test every channel, sport and movie for 24 hours before you pay — no card details needed.'],
          ].map(([n, t, d]) => (
            <li key={n} className="flex items-start gap-5 py-6">
              <span className="font-display text-4xl font-bold grad-text">{n}</span>
              <span>
                <span className="block font-display text-xl font-bold text-slate-900">{t}</span>
                <span className="mt-1 block leading-relaxed text-slate-500">{d}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* TRUST — TRY BEFORE YOU PAY, split layout with image */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold tracking-[0.25em] text-brand-dark">↗ TRY BEFORE YOU PAY</p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">Try it free. No risk, no card, no pressure — see it with your own eyes, and pay only when you are 100% convinced.</h2>
            <p className="mt-3 leading-relaxed text-slate-500">Get a completely free 24-hour trial — every channel, every movie, every game. No card details needed.</p>
            <ul className="mt-6 space-y-3">
              {[
                ['No card details needed', 'Start the free trial with no payment information.'],
                ['Free 24-hour trial', 'Test every channel, sport and movie for 24 hours before you pay — no card details needed.'],
                ['WhatsApp support', 'Message us on WhatsApp for activation, installation help and answers to your questions.'],
                ['Cancel anytime', 'No lock-in. Your plan ends when you say so.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-100 font-bold text-brand-dark" aria-hidden="true">✓</span>
                  <span><strong className="text-slate-900">{t}</strong> — <span className="text-slate-500">{d}</span></span>
                </li>
              ))}
            </ul>
            <CtaPair className="mt-8 w-full max-w-sm" align="left" />
          </div>
          <figure className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-purple-900/25">
            <Image src="/hero-trends-tv.jpg" alt="Watching IPTV Trends TV in 4K at home" width={1600} height={900} className="h-[320px] w-full object-cover sm:h-[420px]" loading="lazy" />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-brand-dark shadow-lg">↗ 185,000+ movies &amp; series in 4K / 8K</figcaption>
          </figure>
        </div>
      </section>

      {/* FAQ — two columns: heading + CTA left, accordion right */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="text-sm font-bold tracking-[0.25em] text-brand-dark">↗ GOOD TO KNOW</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-900 sm:text-4xl">Frequently asked questions</h2>
            <p className="mt-3 leading-relaxed text-slate-500">Straight answers on prices, the free trial, devices and refunds — before you pay anything.</p>
            <CtaPair className="mt-8 w-full max-w-sm" align="left" />
          </div>
          <div className="space-y-4">
            {HOME_FAQ.map((f) => (
              <details key={f.q} className="card p-5">
                <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* LATEST GUIDES — featured guide first, then a 2-column grid */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <p className="text-sm font-bold tracking-[0.25em] text-brand-dark">↗ PREMIUM IPTV GUIDES</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-slate-900">Latest premium guides</h2>
        <p className="mt-2 text-slate-500">{ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
        {topGuide && (
          <article className="card group mt-8 grid overflow-hidden md:grid-cols-2">
            <Link href={`/blog/${topGuide.slug}`} className="relative block overflow-hidden">
              <Image src={topGuide.image} alt={topGuide.title} width={960} height={540} loading="lazy" className="h-full min-h-[240px] w-full object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute left-4 top-4 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#d946ef] px-3 py-1 text-xs font-bold text-white shadow-lg">↗ FEATURED GUIDE</span>
            </Link>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="inline-block w-fit rounded-full bg-purple-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-dark">{topGuide.keyword || 'IPTV'}</p>
              <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-slate-900">
                <Link href={`/blog/${topGuide.slug}`} className="hover:text-brand-dark">{topGuide.title}</Link>
              </h3>
              <p className="mt-3 leading-relaxed text-slate-500">{topGuide.metaDescription}</p>
              <Link href={`/blog/${topGuide.slug}`} className="mt-5 inline-flex items-center gap-1 font-bold text-brand-dark">
                Read the guide <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        )}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {restGuides.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <p className="mt-8 text-center"><Link href="/blog" className="font-bold text-brand-dark">See all guides →</Link></p>
      </section>
    </>
  );
}
