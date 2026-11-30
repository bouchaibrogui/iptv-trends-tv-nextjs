import type { Block } from '@/lib/articles';
import CtaPair from '@/components/CtaPair';
import Link from 'next/link';
import type { ReactNode } from 'react';

/** Render [anchor text](/blog/slug) (or any [text](url)) as a real link. */
function renderRich(text: string): ReactNode {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let k = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const href = m[2];
    const cls =
      'font-semibold text-brand-dark underline underline-offset-2 hover:text-slate-900';
    parts.push(
      href.startsWith('/') ? (
        <Link key={k++} href={href} className={cls}>
          {m[1]}
        </Link>
      ) : (
        <a key={k++} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {m[1]}
        </a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="article-body">
      {blocks.map((b, i) => {
        if (b.type === 'h') {
          return b.level === 2 ? (
            <h2 key={i}>{renderRich(b.text)}</h2>
          ) : (
            <h3 key={i}>{renderRich(b.text)}</h3>
          );
        }
        if (b.type === 'trial') {
          return (
            <aside key={i} className="card my-8 flex flex-col gap-5 border-l-4 border-l-fuchsia-500 bg-gradient-to-r from-purple-50 via-white to-white p-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-bold tracking-[0.25em] text-brand-dark">↗ TRY BEFORE YOU PAY</p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900">Try it free for 24 hours</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.text}</p>
                <p className="mt-3 text-xs text-slate-500">No card needed &nbsp;•&nbsp; 24h full access, all channels &nbsp;•&nbsp; Cancel anytime &nbsp;•&nbsp; Pay only if convinced</p>
              </div>
              <CtaPair className="w-full shrink-0 md:w-64" />
            </aside>
          );
        }
        if (b.type === 'list') {
          return (
            <ul key={i}>
              {b.items.map((it, j) => (
                <li key={j}>{renderRich(it)}</li>
              ))}
            </ul>
          );
        }
        if (b.type === 'table') {
          const [head, ...rows] = b.rows;
          return (
            <table key={i}>
              <thead><tr>{head.map((c, j) => <th key={j}>{c}</th>)}</tr></thead>
              <tbody>
                {rows.map((r, j) => (
                  <tr key={j}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)
                )}
              </tbody>
            </table>
          );
        }
        return <p key={i}>{renderRich(b.text)}</p>;
      })}
    </div>
  );
}
