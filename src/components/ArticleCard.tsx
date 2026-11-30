import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/articles';

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/20">
      <Link href={`/blog/${article.slug}`} className="relative block overflow-hidden">
        <Image src={article.image} alt={article.title} width={960} height={540} loading="lazy" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#7c3aed] to-[#d946ef] text-lg font-bold text-white shadow-lg" aria-hidden="true">↗</span>
      </Link>
      <div className="p-5">
        <p className="inline-block rounded-full bg-purple-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-dark">{article.keyword || 'IPTV'}</p>
        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900">
          <Link href={`/blog/${article.slug}`} className="hover:text-brand-dark">{article.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">{article.metaDescription}</p>
        <Link href={`/blog/${article.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-dark">
          Read the guide <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
