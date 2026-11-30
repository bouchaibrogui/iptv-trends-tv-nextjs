import Image from 'next/image';
import Link from 'next/link';
import CtaPair from '@/components/CtaPair';
import { BUY_LINK, EMAIL, TRIAL_LINK, WHATSAPP_DISPLAY, waLink } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-[#150829] text-purple-100">
      {/* Footer CTA band — Buy on top, Free Trial directly underneath. */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-4 py-12 text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-fuchsia-300">↗ TRENDING NOW — USA</p>
          <h2 className="font-display text-3xl font-bold text-white">Ready to watch tonight?</h2>
          <p className="max-w-xl text-sm leading-relaxed text-purple-200">
            Buy your plan in one WhatsApp message, or test everything free for 24 hours first — no card details needed, pay only when you are 100% convinced.
          </p>
          <CtaPair className="w-full max-w-xs" />
          <p className="text-xs text-purple-300">✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Cancel anytime</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/logo-trends-tv.svg" alt="IPTV Trends TV logo" width={190} height={43} className="h-10 w-auto" loading="lazy" />
          <p className="mt-3 text-sm leading-relaxed text-purple-200/80">
            Independent IPTV Trends review and setup guide for viewers in the USA — honest prices, channel list, Firestick setup and buffering fixes, with a free 24-hour trial. Not affiliated with IPTV Trends.
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm text-purple-200/80">
            <li><Link href="/about" className="hover:text-white">About IPTV Trends TV</Link></li>
            <li><Link href="/plans" className="hover:text-white">Plans &amp; pricing</Link></li>
            <li><Link href="/reseller" className="hover:text-white">Reseller program</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/4kmedia-tv" className="hover:text-white">4K IPTV TV</Link></li>
          </ul>
        </nav>
        <nav aria-label="Support">
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Support</h2>
          <ul className="mt-3 space-y-2 text-sm text-purple-200/80">
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href={TRIAL_LINK} className="hover:text-white">24h free trial — no card needed</a></li>
            <li><Link href="/installation-help" className="hover:text-white">Installation help</Link></li>
            <li><Link href="/refund-policy" className="hover:text-white">Refund policy</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white">Disclaimer</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of service</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Contact us</h2>
          <ul className="mt-3 space-y-2 text-sm text-purple-200/80">
            <li><a href={waLink('Hello IPTV Trends TV, I need help.')} className="hover:text-white">WhatsApp support</a></li>
            <li>{WHATSAPP_DISPLAY}</li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
          </ul>
          <div className="mt-4 flex flex-col gap-2" data-cta-pair>
            <a href={BUY_LINK} className="grad-btn block rounded-full px-4 py-2.5 text-center text-sm font-bold">
              BUY NOW
            </a>
            <a href={TRIAL_LINK} className="btn-trial block rounded-full px-4 py-2.5 text-center text-sm font-bold">
              START FREE 24-HOUR TRIAL
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-purple-300">
        © 2026 IPTV Trends TV. All rights reserved.
      </div>
    </footer>
  );
}
