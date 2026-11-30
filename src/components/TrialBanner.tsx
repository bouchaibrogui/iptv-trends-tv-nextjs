import CtaPair from '@/components/CtaPair';

export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Try it free, no risk, no card, no pressure — 24 hours of full access to every channel, every movie, every game. See it with your own eyes, then pay only when you are 100% convinced. Walk away anytime.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10" aria-label="Free trial">
      <div className="card flex flex-col gap-6 border-l-4 border-l-fuchsia-500 bg-gradient-to-r from-purple-50 via-white to-white p-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-bold tracking-[0.25em] text-brand-dark">↗ TRY BEFORE YOU PAY</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h2>
          <p className="mt-2 text-slate-600">{text}</p>
          <p className="mt-3 text-xs text-slate-500">
            ✓ No card details needed &nbsp;•&nbsp; ✓ No risk, no pressure &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Walk away anytime
          </p>
        </div>
        <CtaPair className="w-full shrink-0 md:w-72" />
      </div>
    </section>
  );
}
