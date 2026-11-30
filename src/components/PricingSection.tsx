'use client';

import { useState } from 'react';
import { BASIC_FEATURES, BASIC_PLANS, PREMIUM_FEATURES, PREMIUM_PLANS, TRIAL_LINK, buyLinkForPlan } from '@/lib/site';

function TrendArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M3 17l6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </svg>
  );
}

function planBadge(name: string): string | undefined {
  if (name === '3 months') return 'Save 17%';
  if (name === '6 months') return 'Best value';
  if (name === '12 months') return 'MOST POPULAR';
  return undefined;
}

function PlanCard({ tier, name, price, perMonth, baseMonthly, features, badge }: {
  tier: string; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string;
}) {
  const [whole, cents] = price.toFixed(2).split('.');
  return (
    <article className={`card relative flex flex-col overflow-hidden p-6 pt-7 ${badge === 'MOST POPULAR' ? 'pulse-glow ring-2 ring-fuchsia-500' : ''}`}>
      <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#7c3aed] via-[#c026d3] to-[#d946ef]" aria-hidden="true" />
      {badge === 'MOST POPULAR' ? (
        <span className="grad-btn absolute right-4 top-4 flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold">
          <TrendArrow />MOST POPULAR
        </span>
      ) : badge ? (
        <span className="absolute right-4 top-4 rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-brand-dark">{badge}</span>
      ) : null}
      <h3 className="font-display text-xl font-bold uppercase tracking-wide text-slate-900">{name}</h3>
      {perMonth && <p className="mt-1 text-xs text-slate-500">{perMonth} (instead of {'$'}{baseMonthly}/mo)</p>}
      <p className="mt-3 flex items-start text-slate-900">
        <span className="mt-2 text-lg font-bold">$</span>
        <span className="font-display text-5xl font-bold leading-none">{whole}</span>
        <span className="mt-2 text-lg font-bold">.{cents}</span>
      </p>
      <ul className="mt-5 flex-1 space-y-1.5 text-sm text-slate-600">
        {features.map((f) => <li key={f}>✓ {f}</li>)}
      </ul>
      {/* Stacked pair — Buy on top, Free Trial directly underneath. */}
      <div className="mt-5 flex flex-col gap-2.5" data-cta-pair>
        <a href={buyLinkForPlan(tier, name, price)} className="grad-btn rounded-full px-4 py-3 text-center text-sm font-bold">
          BUY NOW — SUBSCRIBE
        </a>
        <a href={TRIAL_LINK} className="btn-trial rounded-full px-4 py-3 text-center text-sm font-bold">
          START FREE TRIAL
        </a>
      </div>
      <p className="mt-3 text-center text-xs text-slate-500">
        Trial: 24h free, no card needed, full access. Or buy now — one click, WhatsApp activation.
      </p>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // prices; the inactive tier is CSS-hidden + aria-hidden (same fix as 4kmediatv.com).
  const tierGrid = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {plans.map((p) => (
          <PlanCard key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} />
        ))}
      </div>
    );
  };
  return (
    <section aria-label="Pricing plans">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex w-full max-w-md rounded-full border border-purple-200 bg-purple-50 p-1.5">
          <button onClick={() => setPremium(false)} className={`flex-1 rounded-full px-5 py-2.5 text-sm font-bold ${!premium ? 'grad-btn' : 'text-slate-600'}`} aria-pressed={!premium}>BASIC</button>
          <button onClick={() => setPremium(true)} className={`flex flex-1 items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold ${premium ? 'grad-btn' : 'text-slate-600'}`} aria-pressed={premium}><TrendArrow />PREMIUM</button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierGrid(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierGrid(false)}
      </div>
    </section>
  );
}
