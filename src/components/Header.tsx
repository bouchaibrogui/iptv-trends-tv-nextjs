'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

const NAV = [
  { href: '/', label: 'HOME' },
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/reseller', label: 'RESELLER' },
  { href: '/installation-help', label: 'INSTALL HELP' },
  { href: '/blog', label: 'BLOG' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50">
      {/* Sticky trial banner — trial-only by design (a banner, not a CTA group). */}
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#ffc93c] via-[#ffa51f] to-[#e07b00] px-4 py-2 text-center text-xs font-bold tracking-wide text-black sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      {/* Floating pill nav — Buy stacked on top of Free Trial. */}
      <div className="px-3 pt-3">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-purple-200/70 bg-white/95 px-3 py-2 shadow-lg shadow-purple-900/10 backdrop-blur sm:px-4">
          <Link href="/" className="flex shrink-0 items-center" aria-label="IPTV Trends TV home">
            <Image src="/logo-trends-tv.svg" alt="IPTV Trends TV logo" width={190} height={43} className="h-9 w-auto" priority />
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-full px-3 py-1.5 text-[13px] font-semibold tracking-wide ${pathname === n.href ? 'bg-purple-100 text-brand-dark' : 'text-slate-700 hover:bg-purple-50 hover:text-slate-900'}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden w-36 shrink-0 flex-col gap-1.5 sm:flex" data-cta-pair>
            <a href={BUY_LINK} className="grad-btn rounded-full px-3 py-1.5 text-center text-xs font-bold">
              BUY NOW
            </a>
            <a href={TRIAL_LINK} className="btn-trial rounded-full px-3 py-1.5 text-center text-xs font-bold">
              FREE TRIAL
            </a>
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-full border border-purple-200 px-3 py-2 text-sm font-bold text-slate-900 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            ☰
          </button>
        </div>
        {open && (
          <nav className="mx-auto mt-2 max-w-6xl rounded-3xl border border-purple-200/70 bg-white/95 px-5 py-4 shadow-lg shadow-purple-900/10 lg:hidden" aria-label="Mobile navigation">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-semibold text-slate-800">
                {n.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2" data-cta-pair>
              <a href={BUY_LINK} className="grad-btn block rounded-full px-4 py-2.5 text-center text-sm font-bold">
                BUY NOW
              </a>
              <a href={TRIAL_LINK} className="btn-trial block rounded-full px-4 py-2.5 text-center text-sm font-bold">
                FREE TRIAL
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
