import { BUY_LINK, TRIAL_LINK, waLink } from '@/lib/site';

/**
 * Stacked CTA pair — the site-wide rule: every CTA button group shows BOTH,
 * Buy on top and Free Trial directly underneath. Never a lone button.
 * Buy opens WhatsApp with "hello iptv-trends-tv.com, I want to buy a
 * subscription." Trial opens "hello iptv-trends-tv.com, I want to start my
 * 24-hour free trial." buyMessage overrides the generic buy message
 * (plan-specific messages on pricing cards).
 */
export default function CtaPair({
  buyLabel = 'BUY NOW — SUBSCRIBE',
  trialLabel = 'START FREE 24-HOUR TRIAL',
  buyMessage,
  className = '',
  align = 'center',
}: {
  buyLabel?: string;
  trialLabel?: string;
  buyMessage?: string;
  className?: string;
  align?: 'center' | 'left';
}) {
  const buyHref = buyMessage ? waLink(buyMessage) : BUY_LINK;
  return (
    <div
      data-cta-pair
      className={`cta-pair flex flex-col gap-2.5 ${align === 'center' ? 'items-center' : 'items-stretch'} ${className}`}
    >
      <a href={buyHref} className="grad-btn w-full rounded-full px-6 py-3 text-center text-sm font-bold">
        {buyLabel}
      </a>
      <a
        href={TRIAL_LINK}
        className="btn-trial w-full rounded-full px-6 py-3 text-center text-sm font-bold"
      >
        {trialLabel}
      </a>
    </div>
  );
}
