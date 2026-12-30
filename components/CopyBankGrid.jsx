'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Search, Sparkles, Share2 } from 'lucide-react';

export default function CopyBankGrid({ items, mode = 'wording' }) {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((i) => i.category)))],
    [items]
  );
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.language && item.language.toLowerCase().includes(q)) ||
        (item.badge && item.badge.toLowerCase().includes(q))
      );
    });
  }, [items, activeCategory, query]);

  const handleCopy = async (item) => {
    try {
      await navigator.clipboard.writeText(item.text);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-purple-100 p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              mode === 'wording'
                ? 'Search Hindu, Hindi, Marathi, Gujarati, Nikah, Haldi, Roka, Mehendi...'
                : 'Search Software Engineer, Doctor, NRI, Bride, Groom, Partner, Second Marriage...'
            }
            aria-label="Search copy-paste templates"
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-purple-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeCategory === cat
                  ? 'gradient-primary text-white shadow-sm'
                  : 'bg-slate-100 text-gray-700 hover:bg-purple-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {visible.map((item) => {
          const isCopied = copiedId === item.id;
          const builderHref =
            mode === 'wording'
              ? item.builderHref
              : item.field === 'partner'
              ? `/?partner=${encodeURIComponent(item.text)}`
              : `/?about=${encodeURIComponent(item.text)}`;

          return (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-purple-100 shadow-sm p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-700">
                      {item.category}
                      {item.language ? ` · ${item.language}` : ''}
                    </p>
                    <h2 className="text-base font-bold text-gray-900 mt-0.5 leading-snug">{item.title}</h2>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-100 shrink-0">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="rounded-xl bg-amber-50/40 border border-amber-100/90 p-3.5 text-xs sm:text-sm text-gray-800 whitespace-pre-line leading-relaxed font-normal">
                  {item.text}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold h-9 px-3.5 border transition-all ${
                    isCopied
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white border-purple-200 text-purple-800 hover:bg-purple-50'
                  }`}
                >
                  {isCopied ? <Check size={13} /> : <Copy size={13} />}
                  {isCopied ? 'Copied!' : 'Copy Text'}
                </button>

                {mode === 'wording' && (
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(item.text)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold h-9 px-3 bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors"
                  >
                    <Share2 size={12} />
                    WhatsApp
                  </a>
                )}

                <Link
                  href={builderHref}
                  rel="nofollow"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold h-9 px-3.5 text-white gradient-primary hover:opacity-90 transition-opacity ml-auto"
                >
                  <Sparkles size={12} />
                  {mode === 'wording' ? 'Design Card Free →' : 'Use in Biodata →'}
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {visible.length === 0 && (
        <div className="bg-white rounded-2xl border p-8 text-center text-sm text-muted-foreground">
          No examples matched &ldquo;{query}&rdquo;. Try another keyword or switch category to All.
        </div>
      )}
    </div>
  );
}
