'use client';

import { useState, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  Search, Sparkles, Clock, Utensils, Shirt, Heart,
  ArrowLeftRight, BookOpen, ChevronRight, MapPin, X
} from 'lucide-react';
import { REGIONS, STATE_WEDDING_RITUALS } from '@/lib/wedding-rituals-data';

const STAGE_TABS = [
  { id: 'all', label: 'All Stages' },
  { id: 'preWedding', label: '1. Pre-Wedding' },
  { id: 'weddingDay', label: '2. Wedding Day' },
  { id: 'postWedding', label: '3. Post-Wedding' },
];

function RitualStageBlock({ title, badge, items, accent, softBg, border }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span
          className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
          style={{ background: softBg, color: accent, border: `1px solid ${border}` }}
        >
          {badge}
        </span>
        <h4 className="text-sm sm:text-base font-bold text-gray-900">{title}</h4>
      </div>

      <ol className="relative border-l-2 ml-2.5 pl-5 space-y-3.5" style={{ borderColor: border }}>
        {items.map((item, idx) => (
          <li key={item.name} className="relative">
            <span
              className="absolute -left-[29px] top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-sm"
              style={{ background: accent }}
            >
              {idx + 1}
            </span>
            <div className="rounded-xl bg-white border border-gray-100 p-3.5 shadow-sm hover:border-purple-200 transition-colors">
              <p className="font-bold text-sm text-gray-900">{item.name}</p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                {item.meaning}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function WeddingRitualsExplorer() {
  const [mode, setMode] = useState('explore'); // 'explore' | 'compare'
  const [region, setRegion] = useState('all');
  const [query, setQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState('maharashtra');
  const [stageFilter, setStageFilter] = useState('all');

  // Fusion / Inter-state comparison selectors
  const [compareA, setCompareA] = useState('maharashtra');
  const [compareB, setCompareB] = useState('punjab');

  const detailRef = useRef(null);

  const filteredStates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STATE_WEDDING_RITUALS.filter((st) => {
      if (region !== 'all' && st.region !== region) return false;
      if (!q) return true;
      const haystack = [
        st.state,
        st.traditionName,
        st.region,
        st.tagline,
        st.brideAttire,
        st.feast,
        ...st.preWedding.map((r) => `${r.name} ${r.meaning}`),
        ...st.weddingDay.map((r) => `${r.name} ${r.meaning}`),
        ...st.postWedding.map((r) => `${r.name} ${r.meaning}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [region, query]);

  const activeState = useMemo(() => {
    const found = filteredStates.find((s) => s.slug === selectedSlug);
    return found || filteredStates[0] || STATE_WEDDING_RITUALS[0];
  }, [filteredStates, selectedSlug]);

  const stateA = STATE_WEDDING_RITUALS.find((s) => s.slug === compareA) || STATE_WEDDING_RITUALS[0];
  const stateB = STATE_WEDDING_RITUALS.find((s) => s.slug === compareB) || STATE_WEDDING_RITUALS[1];

  const handleSelectState = (slug) => {
    setSelectedSlug(slug);
    setStageFilter('all');
    if (typeof window !== 'undefined' && window.innerWidth < 1024 && detailRef.current) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher: Explore Atlas vs Compare Two States */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setMode('explore')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
            mode === 'explore'
              ? 'text-white gradient-primary shadow-md'
              : 'bg-white border border-purple-200 text-gray-700 hover:bg-purple-50'
          }`}
        >
          <BookOpen size={14} /> Explore 17 States
        </button>
        <button
          type="button"
          onClick={() => setMode('compare')}
          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
            mode === 'compare'
              ? 'text-white gradient-primary shadow-md'
              : 'bg-white border border-purple-200 text-gray-700 hover:bg-purple-50'
          }`}
        >
          <ArrowLeftRight size={14} /> Compare 2 States (Fusion Wedding)
        </button>
      </div>

      {mode === 'explore' ? (
        <>
          {/* Search + Region Filter Card */}
          <div className="bg-white rounded-2xl border border-purple-100 p-4 sm:p-5 shadow-sm space-y-4">
            <div className="relative max-w-xl mx-auto">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search state or ritual (e.g., Kashi Yatra, Antarpat, Gaye Holud, Sadya, Toran...)"
                aria-label="Search Indian state or wedding ritual"
                className="w-full h-11 pl-10 pr-9 rounded-xl border border-purple-200 bg-purple-50/30 text-sm focus:bg-white focus:border-purple-500 focus:outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-gray-800"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRegion(r.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    region === r.id
                      ? 'bg-purple-700 text-white shadow-sm'
                      : 'bg-purple-50/60 text-purple-900 border border-purple-100 hover:bg-purple-100'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {filteredStates.length === 0 ? (
            <div className="bg-white rounded-2xl border p-8 text-center space-y-2">
              <p className="text-base font-semibold text-gray-900">No state or ritual matched &ldquo;{query}&rdquo;</p>
              <p className="text-sm text-muted-foreground">Try searching for &ldquo;Haldi&rdquo;, &ldquo;Saptapadi&rdquo;, &ldquo;Kashi Yatra&rdquo;, &ldquo;Sadya&rdquo;, or &ldquo;Anand Karaj&rdquo;.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setRegion('all');
                }}
                className="mt-2 inline-flex items-center px-4 py-2 rounded-lg text-xs font-semibold text-white gradient-primary"
              >
                Show All 17 States
              </button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Left State Selector List */}
              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-1">
                  Select a State ({filteredStates.length})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 lg:max-h-[820px] lg:overflow-y-auto scrollbar-thin pr-0.5">
                  {filteredStates.map((st) => {
                    const isSelected = activeState.slug === st.slug;
                    return (
                      <button
                        key={st.slug}
                        type="button"
                        onClick={() => handleSelectState(st.slug)}
                        className={`w-full text-left rounded-xl p-3.5 border transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'bg-white shadow-md ring-2 ring-purple-300'
                            : 'bg-white/90 border-gray-200/80 hover:border-purple-300 hover:bg-white'
                        }`}
                        style={isSelected ? { borderColor: st.accent } : undefined}
                      >
                        <span
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                          style={{ background: st.softBg, border: `1px solid ${st.border}` }}
                        >
                          {st.emoji}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <p className="font-bold text-sm text-gray-900 truncate">{st.state}</p>
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-gray-100 text-gray-600 shrink-0">
                              {st.region}
                            </span>
                          </div>
                          <p className="text-xs font-medium mt-0.5 truncate" style={{ color: st.accent }}>
                            {st.traditionName}
                          </p>
                          <p className="text-[11px] text-muted-foreground mt-1 line-clamp-1">
                            {st.preWedding.length + st.weddingDay.length + st.postWedding.length} rituals · {st.timing.split('(')[0].trim()}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Detailed State Story & Timeline */}
              <div ref={detailRef} className="lg:col-span-8 scroll-mt-20">
                <article
                  className="rounded-2xl border bg-white shadow-sm overflow-hidden"
                  style={{ borderColor: activeState.border }}
                >
                  {/* Banner Header */}
                  <div
                    className="p-5 sm:p-7 border-b"
                    style={{ background: activeState.softBg, borderColor: activeState.border }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span
                        className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white"
                        style={{ color: activeState.accent, border: `1px solid ${activeState.border}` }}
                      >
                        <MapPin size={11} /> {activeState.region} India · {activeState.traditionName}
                      </span>
                      <Link
                        href={`/indian-wedding-rituals/${activeState.slug}`}
                        className="text-xs font-semibold inline-flex items-center gap-0.5 hover:underline"
                        style={{ color: activeState.accent }}
                      >
                        Full State Page <ChevronRight size={13} />
                      </Link>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold font-playfair text-gray-900 flex items-center gap-2.5">
                      <span>{activeState.emoji}</span>
                      <span>{activeState.state} Wedding Rituals</span>
                    </h2>
                    <p className="text-sm text-gray-700 mt-1.5 leading-relaxed">{activeState.tagline}</p>

                    {/* Sacred Centerpiece Callout */}
                    <div className="mt-4 rounded-xl bg-white/90 border p-3.5 flex items-start gap-2.5" style={{ borderColor: activeState.border }}>
                      <Heart size={16} className="mt-0.5 shrink-0" style={{ color: activeState.accent }} />
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: activeState.accent }}>
                          Signature Sacred Moment
                        </p>
                        <p className="text-xs sm:text-sm text-gray-800 mt-0.5 leading-relaxed">
                          {activeState.sacredMoment}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-7 space-y-6">
                    {/* 3-Card Cultural Snapshot */}
                    <div className="grid sm:grid-cols-3 gap-3">
                      <div className="rounded-xl bg-gray-50 border border-gray-100 p-3.5 space-y-1">
                        <p className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                          <Clock size={13} style={{ color: activeState.accent }} /> Ceremony Timing
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{activeState.timing}</p>
                      </div>
                      <div className="rounded-xl bg-gray-50 border border-gray-100 p-3.5 space-y-1">
                        <p className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                          <Shirt size={13} style={{ color: activeState.accent }} /> Traditional Attire
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          <strong>Bride:</strong> {activeState.brideAttire}
                        </p>
                      </div>
                      <div className="rounded-xl bg-gray-50 border border-gray-100 p-3.5 space-y-1">
                        <p className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                          <Utensils size={13} style={{ color: activeState.accent }} /> Iconic Wedding Feast
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">{activeState.feast}</p>
                      </div>
                    </div>

                    {/* Stage Filter Tabs */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
                      <h3 className="text-base sm:text-lg font-bold text-gray-900">
                        Step-by-Step Ritual Sequence
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {STAGE_TABS.map((tab) => (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setStageFilter(tab.id)}
                            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                              stageFilter === tab.id
                                ? 'text-white shadow-sm'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                            style={stageFilter === tab.id ? { background: activeState.accent } : undefined}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Timelines */}
                    <div className="space-y-6">
                      {(stageFilter === 'all' || stageFilter === 'preWedding') && (
                        <RitualStageBlock
                          title="Pre-Wedding Ceremonies"
                          badge="Stage 1"
                          items={activeState.preWedding}
                          accent={activeState.accent}
                          softBg={activeState.softBg}
                          border={activeState.border}
                        />
                      )}
                      {(stageFilter === 'all' || stageFilter === 'weddingDay') && (
                        <RitualStageBlock
                          title="Main Wedding Day Rituals"
                          badge="Stage 2"
                          items={activeState.weddingDay}
                          accent={activeState.accent}
                          softBg={activeState.softBg}
                          border={activeState.border}
                        />
                      )}
                      {(stageFilter === 'all' || stageFilter === 'postWedding') && (
                        <RitualStageBlock
                          title="Post-Wedding Customs & Games"
                          badge="Stage 3"
                          items={activeState.postWedding}
                          accent={activeState.accent}
                          softBg={activeState.softBg}
                          border={activeState.border}
                        />
                      )}
                    </div>

                    {/* Fun Fact Spotlight */}
                    <div
                      className="rounded-xl p-4 border flex items-start gap-3"
                      style={{ background: activeState.softBg, borderColor: activeState.border }}
                    >
                      <Sparkles size={16} className="mt-0.5 shrink-0" style={{ color: activeState.accent }} />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: activeState.accent }}>
                          Did You Know?
                        </p>
                        <p className="text-xs sm:text-sm text-gray-800 mt-0.5 leading-relaxed">
                          {activeState.funFact}
                        </p>
                      </div>
                    </div>

                    {/* Contextual CTAs */}
                    <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                      <Link
                        href={`/indian-wedding-rituals/${activeState.slug}`}
                        className="text-xs sm:text-sm font-semibold text-purple-700 hover:underline"
                      >
                        Open Dedicated {activeState.state} Guide →
                      </Link>
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href={activeState.biodataHref}
                          className="inline-flex items-center justify-center rounded-lg text-xs font-semibold h-9 px-3.5 bg-purple-50 text-purple-800 border border-purple-200 hover:bg-purple-100 transition-colors"
                        >
                          Make Matching Biodata
                        </Link>
                        <Link
                          href={activeState.inviteHref}
                          className="inline-flex items-center justify-center rounded-lg text-xs font-semibold h-9 px-3.5 text-white gradient-primary hover:opacity-90 transition-opacity"
                        >
                          Make Wedding Card →
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          )}
        </>
      ) : (
        /* Compare Two States Side-by-Side (Fusion Wedding Planner View) */
        <div className="bg-white rounded-2xl border border-purple-100 p-5 sm:p-7 shadow-sm space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-1.5">
            <h2 className="text-xl sm:text-2xl font-bold font-playfair text-gray-900">
              Compare Two Indian State Wedding Traditions Side-by-Side
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Planning an inter-state fusion wedding (like Punjabi + Tamil or Bengali + Marathi) or simply curious? Compare timings, attire, feasts, and key ceremonies side by side.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <div className="space-y-1">
              <label htmlFor="compare-state-a" className="text-xs font-semibold text-purple-900">
                First State Tradition
              </label>
              <select
                id="compare-state-a"
                value={compareA}
                onChange={(e) => setCompareA(e.target.value)}
                className="w-full h-10 rounded-lg border border-purple-200 bg-white px-3 text-sm font-medium text-gray-800"
              >
                {STATE_WEDDING_RITUALS.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.emoji} {s.state} ({s.traditionName})
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="compare-state-b" className="text-xs font-semibold text-pink-900">
                Second State Tradition
              </label>
              <select
                id="compare-state-b"
                value={compareB}
                onChange={(e) => setCompareB(e.target.value)}
                className="w-full h-10 rounded-lg border border-pink-200 bg-white px-3 text-sm font-medium text-gray-800"
              >
                {STATE_WEDDING_RITUALS.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.emoji} {s.state} ({s.traditionName})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left border-collapse">
              <thead>
                <tr className="border-b bg-purple-50/60">
                  <th className="py-3 px-4 font-bold text-gray-700 w-36">Aspect</th>
                  <th className="py-3 px-4 font-bold text-purple-900">
                    {stateA.emoji} {stateA.state} ({stateA.traditionName})
                  </th>
                  <th className="py-3 px-4 font-bold text-pink-900">
                    {stateB.emoji} {stateB.state} ({stateB.traditionName})
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y text-muted-foreground">
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-900">Timing</td>
                  <td className="py-3 px-4">{stateA.timing}</td>
                  <td className="py-3 px-4">{stateB.timing}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-900">Sacred Centerpiece</td>
                  <td className="py-3 px-4 text-gray-800">{stateA.sacredMoment}</td>
                  <td className="py-3 px-4 text-gray-800">{stateB.sacredMoment}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-900">Bride’s Attire</td>
                  <td className="py-3 px-4">{stateA.brideAttire}</td>
                  <td className="py-3 px-4">{stateB.brideAttire}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-900">Groom’s Attire</td>
                  <td className="py-3 px-4">{stateA.groomAttire}</td>
                  <td className="py-3 px-4">{stateB.groomAttire}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-900">Signature Feast</td>
                  <td className="py-3 px-4">{stateA.feast}</td>
                  <td className="py-3 px-4">{stateB.feast}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-900">Pre-Wedding</td>
                  <td className="py-3 px-4">{stateA.preWedding.map((r) => r.name).join(' → ')}</td>
                  <td className="py-3 px-4">{stateB.preWedding.map((r) => r.name).join(' → ')}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-900">Wedding Day</td>
                  <td className="py-3 px-4">{stateA.weddingDay.map((r) => r.name).join(' → ')}</td>
                  <td className="py-3 px-4">{stateB.weddingDay.map((r) => r.name).join(' → ')}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-900">Post-Wedding</td>
                  <td className="py-3 px-4">{stateA.postWedding.map((r) => r.name).join(' → ')}</td>
                  <td className="py-3 px-4">{stateB.postWedding.map((r) => r.name).join(' → ')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
