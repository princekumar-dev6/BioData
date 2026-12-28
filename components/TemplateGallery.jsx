'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BIODATA_THEMES, HEADER_INVOCATIONS, SAMPLE_PROFILES } from '@/lib/biodata-i18n';
import { TEMPLATE_COMPONENTS, BiodataPage1Classic } from '@/components/BiodataTemplates';

const GALLERY_PRESETS = [
  {
    id: 'classic-gold-hindu',
    name: 'Classic Gold Hindu',
    tag: 'Traditional',
    categories: ['traditional', 'groom'],
    template: 'classic',
    theme: 'classic',
    header: 'ganesh',
    lang: 'en',
    sample: 'groom',
    badge: 'Most Popular',
  },
  {
    id: 'rose-elegant-bride',
    name: 'Rose Elegance Bride',
    tag: 'Bride Favorite',
    categories: ['bride', 'modern'],
    template: 'elegant',
    theme: 'rose',
    header: 'ganesh',
    lang: 'en',
    sample: 'bride',
    badge: 'Top for Bride',
  },
  {
    id: 'royal-sidebar-groom',
    name: 'Royal Navy Sidebar',
    tag: 'Modern Groom',
    categories: ['modern', 'groom'],
    template: 'sidebar',
    theme: 'royal',
    header: 'none',
    lang: 'en',
    sample: 'groom',
    badge: 'Modern Layout',
  },
  {
    id: 'shubh-vivah-maroon',
    name: 'Shubh Vivah Maroon',
    tag: 'Festive Hindu',
    categories: ['traditional', 'bride', 'groom'],
    template: 'heritage',
    theme: 'maroon',
    header: 'ganesh',
    lang: 'en',
    sample: 'bride',
    badge: 'Festive Border',
  },
  {
    id: 'hindi-vivah-parichay',
    name: 'हिंदी विवाह परिचय पत्र',
    tag: 'Hindi Language',
    categories: ['regional', 'traditional'],
    template: 'heritage',
    theme: 'saffron',
    header: 'ganesh',
    lang: 'hi',
    sample: 'groom',
    badge: 'हिंदी PDF',
  },
  {
    id: 'marathi-biodata-sunset',
    name: 'मराठी लग्नाचा बायोडाटा',
    tag: 'Marathi Language',
    categories: ['regional', 'traditional'],
    template: 'classic',
    theme: 'sunset',
    header: 'ganesh',
    lang: 'mr',
    sample: 'bride',
    badge: 'मराठी PDF',
  },
  {
    id: 'gujarati-lagna-biodata',
    name: 'ગુજરાતી લગ્ન બાયોડેટા',
    tag: 'Gujarati Language',
    categories: ['regional', 'traditional'],
    template: 'heritage',
    theme: 'maroon',
    header: 'ganesh',
    lang: 'gu',
    sample: 'groom',
    badge: 'ગુજરાતી PDF',
  },
  {
    id: 'muslim-nikah-emerald',
    name: 'Emerald Nikah Biodata',
    tag: 'Muslim Community',
    categories: ['traditional', 'modern', 'bride'],
    template: 'elegant',
    theme: 'emerald',
    header: 'bismillah',
    lang: 'en',
    sample: 'bride',
    badge: 'Bismillah Header',
  },
  {
    id: 'sikh-punjabi-royal',
    name: 'Sikh Ik Onkar Classic',
    tag: 'Sikh / Punjabi',
    categories: ['traditional', 'groom'],
    template: 'classic',
    theme: 'royal',
    header: 'ikonkar',
    lang: 'en',
    sample: 'groom',
    badge: 'Ik Onkar Header',
  },
  {
    id: 'jain-namokar-heritage',
    name: 'Jain Heritage Gold',
    tag: 'Jain Community',
    categories: ['traditional', 'bride'],
    template: 'heritage',
    theme: 'classic',
    header: 'jain',
    lang: 'en',
    sample: 'bride',
    badge: 'Namokar Header',
  },
  {
    id: 'christian-sidebar-minimal',
    name: 'Christian Grace Sidebar',
    tag: 'Christian Community',
    categories: ['modern', 'bride', 'groom'],
    template: 'sidebar',
    theme: 'midnight',
    header: 'blessings',
    lang: 'en',
    sample: 'bride',
    badge: 'Modern Minimal',
  },
  {
    id: 'emerald-sidebar-modern',
    name: 'Emerald Editorial Sidebar',
    tag: 'Contemporary',
    categories: ['modern', 'groom'],
    template: 'sidebar',
    theme: 'emerald',
    header: 'om',
    lang: 'en',
    sample: 'groom',
    badge: 'Sleek Two-Tone',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Designs (12)' },
  { id: 'traditional', label: 'Traditional' },
  { id: 'modern', label: 'Modern' },
  { id: 'bride', label: 'For Girl / Bride' },
  { id: 'groom', label: 'For Boy / Groom' },
  { id: 'regional', label: 'Hindi / Marathi / Gujarati' },
];

export default function TemplateGallery() {
  const [filter, setFilter] = useState('all');

  const visible = filter === 'all'
    ? GALLERY_PRESETS
    : GALLERY_PRESETS.filter((p) => p.categories.includes(filter));

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
              filter === f.id
                ? 'text-white gradient-primary shadow-md'
                : 'bg-white border border-purple-200 text-gray-700 hover:bg-purple-50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Live Scaled Miniature Preview Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((preset) => {
          const Comp = TEMPLATE_COMPONENTS[preset.template] || BiodataPage1Classic;
          const theme = BIODATA_THEMES[preset.theme] || BIODATA_THEMES.classic;
          const headerText = HEADER_INVOCATIONS.find((h) => h.id === preset.header)?.text ?? '';
          const formData = SAMPLE_PROFILES[preset.sample] || SAMPLE_PROFILES.groom;
          const href = `/?template=${preset.template}&theme=${preset.theme}&header=${preset.header}&lang=${preset.lang}`;

          return (
            <div
              key={preset.id}
              className="bg-white rounded-2xl border border-purple-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col"
            >
              {/* Miniature Live A4 Preview */}
              <div className="bg-slate-100/80 p-4 flex justify-center border-b border-gray-100">
                <div
                  style={{
                    width: '238px',
                    height: '337px',
                    overflow: 'hidden',
                    position: 'relative',
                    borderRadius: '6px',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
                    backgroundColor: theme.bg,
                  }}
                >
                  <div
                    style={{
                      transform: 'scale(0.4)',
                      transformOrigin: 'top left',
                      width: '595px',
                      height: '842px',
                      pointerEvents: 'none',
                    }}
                  >
                    <Comp
                      formData={formData}
                      theme={theme}
                      dividerSymbol={theme.dividerSymbol}
                      headerText={headerText}
                      language={preset.lang}
                      showPhotoOnPage1={false}
                      elementId={`gallery-${preset.id}`}
                    />
                  </div>
                </div>
              </div>

              {/* Card Info + CTA */}
              <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-bold text-gray-900 text-base">{preset.name}</h2>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-100 shrink-0">
                      {preset.badge}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{preset.tag} · Free PDF &amp; PNG</p>
                </div>
                <Link
                  href={href}
                  className="inline-flex items-center justify-center w-full rounded-lg text-xs sm:text-sm font-semibold h-10 text-white gradient-primary hover:opacity-90 transition-opacity"
                >
                  Use This Template Free →
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
