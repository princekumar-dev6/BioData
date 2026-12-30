'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, Sparkles, Search, Filter, HeartHandshake } from 'lucide-react';
import { VIVAH_MUHURAT_2027, BLOCKED_PERIODS_2027 } from '@/lib/vivah-muhurat-2027';

export default function VivahMuhurat2027Explorer() {
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [weekendsOnly, setWeekendsOnly] = useState(false);
  const [query, setQuery] = useState('');

  const filteredMonths = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VIVAH_MUHURAT_2027.filter((m) => selectedMonth === 'all' || m.id === selectedMonth)
      .map((m) => {
        const dates = m.dates.filter((d) => {
          if (weekendsOnly && !d.isWeekend) return false;
          if (!q) return true;
          return (
            d.label.toLowerCase().includes(q) ||
            d.day.toLowerCase().includes(q) ||
            d.nakshatra.toLowerCase().includes(q) ||
            d.tithi.toLowerCase().includes(q) ||
            (d.badge && d.badge.toLowerCase().includes(q)) ||
            m.month.toLowerCase().includes(q)
          );
        });
        return { ...m, dates };
      })
      .filter((m) => {
        if (selectedMonth !== 'all') return true;
        if (q || weekendsOnly) return m.dates.length > 0;
        return true;
      });
  }, [selectedMonth, weekendsOnly, query]);

  const totalVisibleDates = useMemo(
    () => filteredMonths.reduce((sum, m) => sum + m.dates.length, 0),
    [filteredMonths]
  );

  return (
    <div className="space-y-8">
      {/* Quick Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: 'Total 2027 Muhurats', value: '96 Dates', sub: 'Jan 15 – Dec 14, 2027' },
          { label: 'Weekend Dates', value: '28 Sat/Sun', sub: 'Book venues 6–12 mo ahead' },
          { label: 'Busiest Months', value: 'May (18) · Jun (16)', sub: 'Feb (13) · Nov (11)' },
          { label: 'Chaturmas Pause', value: 'Aug · Sep · Oct', sub: 'Jul 14 – Nov 9, 2027' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-purple-100 p-3.5 sm:p-4 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-purple-700">{stat.label}</p>
            <p className="text-base sm:text-lg font-bold text-gray-900 mt-0.5">{stat.value}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl border border-purple-100 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search date, Nakshatra (Rohini, Hasta), Tithi, or Akshaya Tritiya..."
              aria-label="Search 2027 wedding muhurat dates"
              className="w-full h-10 pl-9 pr-3 rounded-lg border border-purple-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30"
            />
          </div>
          <button
            type="button"
            onClick={() => setWeekendsOnly((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg text-xs sm:text-sm font-semibold border transition-all whitespace-nowrap ${
              weekendsOnly
                ? 'gradient-primary text-white border-transparent shadow-sm'
                : 'bg-purple-50/60 border-purple-200 text-purple-900 hover:bg-purple-100/70'
            }`}
          >
            <Filter size={14} />
            {weekendsOnly ? 'Showing Weekends Only (Sat/Sun)' : 'Filter: Weekends Only (28)'}
          </button>
        </div>

        {/* Month Selector Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedMonth('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
              selectedMonth === 'all'
                ? 'gradient-primary text-white shadow-sm'
                : 'bg-slate-100 text-gray-700 hover:bg-purple-50'
            }`}
          >
            All Months (96)
          </button>
          {VIVAH_MUHURAT_2027.map((m) => {
            const isEmpty = m.dates.length === 0;
            const active = selectedMonth === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMonth(m.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  active
                    ? 'gradient-primary text-white shadow-sm'
                    : isEmpty
                    ? 'bg-amber-50/80 text-amber-800 border border-amber-200/80 hover:bg-amber-100/70'
                    : 'bg-white border border-purple-100 text-gray-700 hover:bg-purple-50'
                }`}
              >
                {m.shortMonth} ({m.dates.length})
              </button>
            );
          })}
        </div>

        <p className="text-xs text-muted-foreground">
          Showing <strong className="text-gray-900">{totalVisibleDates}</strong> auspicious Hindu wedding dates (Drik Panchang · New Delhi IST). Click any date to pre-fill a free Save-the-Date WhatsApp card.
        </p>
      </div>

      {/* Month-by-Month Schedule Cards */}
      <div className="space-y-6">
        {filteredMonths.map((monthObj) => (
          <section
            key={monthObj.id}
            id={monthObj.id}
            className="bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden"
          >
            <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-purple-50 via-rose-50/60 to-amber-50/60 border-b border-purple-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-lg sm:text-xl font-bold font-playfair text-gray-900">
                    {monthObj.month} Vivah Muhurat
                  </h2>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                      monthObj.dates.length > 0
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {monthObj.dates.length > 0 ? `${monthObj.dates.length} Shubh Dates` : '0 Traditional Dates'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{monthObj.seasonNote}</p>
              </div>
              <span className="text-xs font-medium text-purple-800 bg-white/80 px-2.5 py-1 rounded-md border border-purple-100 self-start sm:self-auto shrink-0">
                {monthObj.season}
              </span>
            </div>

            {monthObj.dates.length === 0 ? (
              <div className="p-5 sm:p-6 bg-amber-50/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-amber-950">No Traditional Hindu Vivah Muhurat</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {monthObj.blockedReason || 'No dates match your current filter for this month.'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  <Link
                    href="/wedding-invitation-maker/roka-ceremony"
                    className="inline-flex items-center justify-center rounded-lg text-xs font-semibold h-9 px-3.5 bg-white border border-purple-200 text-purple-800 hover:bg-purple-50"
                  >
                    Make Roka / Engagement Invite →
                  </Link>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center rounded-lg text-xs font-semibold h-9 px-3.5 text-white gradient-primary hover:opacity-90"
                  >
                    Create Marriage Biodata
                  </Link>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {monthObj.dates.map((d) => {
                  const saveTheDateHref = `/wedding-invitation-maker?event=save-the-date&date=${encodeURIComponent(
                    d.inviteDate
                  )}`;
                  const isShort = d.badge && d.badge.toLowerCase().includes('short');

                  return (
                    <div
                      key={d.iso}
                      className="px-4 sm:px-6 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-purple-50/25 transition-colors"
                    >
                      <div className="flex items-start sm:items-center gap-3 min-w-0">
                        <div
                          className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 border ${
                            d.isWeekend
                              ? 'bg-rose-50 border-rose-200 text-rose-800'
                              : 'bg-purple-50 border-purple-100 text-purple-900'
                          }`}
                        >
                          <span className="text-sm font-bold leading-none">{d.label.split(' ')[0]}</span>
                          <span className="text-[10px] font-semibold uppercase mt-0.5">{d.label.split(' ')[1]}</span>
                        </div>
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-sm sm:text-base text-gray-900">
                              {d.label} ({d.day})
                            </span>
                            {d.isWeekend && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
                                Weekend
                              </span>
                            )}
                            {d.badge && (
                              <span
                                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                  isShort
                                    ? 'bg-amber-100 text-amber-900'
                                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                }`}
                              >
                                {d.badge}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1 text-gray-700 font-medium">
                              <Clock size={12} className="text-purple-600 shrink-0" />
                              {d.window} IST
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Sparkles size={12} className="text-amber-500 shrink-0" />
                              Nakshatra: <strong className="text-gray-800 font-medium">{d.nakshatra}</strong>
                            </span>
                            <span>
                              Tithi: <strong className="text-gray-800 font-medium">{d.tithi}</strong>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 pl-15 md:pl-0">
                        <Link
                          href={saveTheDateHref}
                          rel="nofollow"
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg text-xs font-semibold h-8 px-3 bg-purple-50 text-purple-800 border border-purple-200 hover:bg-purple-100 transition-colors whitespace-nowrap"
                        >
                          <Calendar size={12} />
                          Make Save-the-Date Card →
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        ))}

        {filteredMonths.length === 0 && (
          <div className="bg-white rounded-2xl border p-8 text-center space-y-2">
            <p className="font-semibold text-gray-900">No 2027 dates matched &ldquo;{query}&rdquo;</p>
            <p className="text-xs text-muted-foreground">Try clearing your search or turning off the Weekends Only filter.</p>
          </div>
        )}
      </div>

      {/* Blocked Periods Guide */}
      <section className="bg-white rounded-2xl border border-amber-200/80 p-5 sm:p-7 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <HeartHandshake size={18} className="text-amber-700" />
          <h2 className="text-lg sm:text-xl font-bold font-playfair text-gray-900">
            Why Some 2027 Months Have No Traditional Hindu Wedding Dates
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-3.5">
          {BLOCKED_PERIODS_2027.map((item) => (
            <div key={item.title} className="rounded-xl border border-amber-100 bg-amber-50/40 p-4 space-y-1">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h3 className="font-bold text-sm text-gray-900">{item.title}</h3>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white text-amber-900 border border-amber-200">
                  {item.dates}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.reason}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
