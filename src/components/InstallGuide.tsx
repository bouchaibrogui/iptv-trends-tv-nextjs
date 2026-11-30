'use client';

import { useState } from 'react';
import CtaPair from '@/components/CtaPair';
import { DEVICES, waLink } from '@/lib/site';

export default function InstallGuide() {
  const [selected, setSelected] = useState(DEVICES[0]);
  return (
    <>
      <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3" role="tablist" aria-label="Choose your device">
        {DEVICES.map((d) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={selected.id === d.id}
            onClick={() => setSelected(d)}
            className={`rounded-2xl px-4 py-3 text-left text-sm font-semibold ${selected.id === d.id ? 'grad-btn' : 'border border-purple-200 bg-white text-slate-600 hover:border-brand'}`}
          >
            ↗ {d.name}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <section className="card overflow-hidden p-0" aria-label="Step-by-step guide">
          <div className="bg-gradient-to-r from-[#7c3aed] to-[#c026d3] px-6 py-4">
            <p className="text-xs font-bold tracking-widest text-white/90">RECOMMENDED APP: {selected.app.toUpperCase()}</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">{selected.name}</h2>
            <p className="mt-1 text-sm text-purple-100">{selected.note}</p>
          </div>
          <ol className="space-y-3 p-6">
            {selected.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#7c3aed] to-[#d946ef] font-display text-sm font-bold text-white">{i + 1}</span>
                <span className="pt-1 text-sm leading-relaxed text-slate-700">{s}</span>
              </li>
            ))}
          </ol>
          <div className="border-t border-purple-100 p-6">
            <a href={waLink(`Hello IPTV Trends TV, I need free help installing IPTV on my ${selected.name}.`)} className="grad-btn block rounded-full px-4 py-3 text-center font-bold">
              GET FREE HELP ON WHATSAPP
            </a>
            <p className="mt-2 text-center text-xs text-slate-500">Free remote installation — message us on WhatsApp and we walk you through it.</p>
          </div>
        </section>
      </div>

      <section className="mt-14">
        <h2 className="text-center font-display text-3xl font-bold text-slate-900">Installation — easier than ever</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="card p-6"><h3 className="font-display text-lg font-bold text-slate-900">Free remote installation</h3><p className="mt-2 text-sm text-slate-500">Send your MAC address or device IP — we set everything up for you in a few minutes.</p></div>
          <div className="card p-6"><h3 className="font-display text-lg font-bold text-slate-900">Works on all devices</h3><p className="mt-2 text-sm text-slate-500">Firestick, Smart TV, Android, iOS, MAG, Enigma2, Windows, Mac, Roku — all supported.</p></div>
          <div className="card p-6"><h3 className="font-display text-lg font-bold text-slate-900">WhatsApp support</h3><p className="mt-2 text-sm text-slate-500">Stuck on a step? Send a message and we help you get it working.</p></div>
        </div>
        <div className="mx-auto mt-8 max-w-sm">
          <CtaPair />
        </div>
      </section>
    </>
  );
}
