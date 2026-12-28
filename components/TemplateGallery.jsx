'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BIODATA_THEMES, HEADER_INVOCATIONS, SAMPLE_PROFILES } from '@/lib/biodata-i18n';
import { TEMPLATE_COMPONENTS, BiodataPage1Classic } from '@/components/BiodataTemplates';

const GALLERY_PRESETS = [
  {
    id: 'jharokha-gold-hindu',
    name: 'Royal Jharokha Palace',
    tag: 'Rajasthani Arch SVG',
    categories: ['traditional', 'groom', 'svg'],
    template: 'jharokha',
    theme: 'classic',
    header: 'ganesh',
    lang: 'en',
    sample: 'groom',
    badge: 'New SVG Frame',
  },
  {
    id: 'mandala-rose-bride',
    name: 'Floral Mandala Bride',
    tag: 'Lotus Corner Mandala SVG',
    categories: ['bride', 'traditional', 'svg'],
    template: 'mandala',
    theme: 'rose',
    header: 'ganesh',
    lang: 'en',
    sample: 'bride',
    badge: 'Top for Bride',
  },
  {
    id: 'arabesque-muslim-emerald',
    name: 'Islamic Arabesque Nikah',
    tag: 'Mihrab Arch & Star SVG',
    categories: ['traditional', 'svg', 'bride'],
    template: 'arabesque',
    theme: 'emerald',
    header: 'bismillah',
    lang: 'en',
    sample: 'bride',
    badge: 'Muslim Nikah',
  },
  {
    id: 'temple-gold-south-indian',
    name: 'South Indian Temple Gold',
    tag: 'Silk Border & Toran SVG',
    categories: ['traditional', 'regional', 'svg'],
    template: 'temple',
    theme: 'maroon',
    header: 'ganesh_ta',
    lang: 'ta',
    sample: 'bride',
    badge: 'தமிழ் / Temple',
  },
  {
    id: 'classic-gold-hindu',
    name: 'Classic Gold Hindu',
    tag: 'Ornate Double Border',
    categories: ['traditional', 'groom'],
    template: 'classic',
    theme: 'classic',
    header: 'ganesh',
    lang: 'en',
    sample: 'groom',
    badge: 'Most Popular',
  },
  {
    id: 'royal-sidebar-groom',
    name: 'Royal Navy Sidebar',
    tag: 'Modern Two-Tone Profile',
    categories: ['modern', 'groom'],
    template: 'sidebar',
    theme: 'royal',
    header: 'none',
    lang: 'en',
    sample: 'groom',
    badge: 'IT / Doctor',
  },
  {
    id: 'shubh-vivah-maroon',
    name: 'Shubh Vivah Maroon',
    tag: 'Festive Banner Frame',
    categories: ['traditional', 'bride', 'groom'],
    template: 'heritage',
    theme: 'maroon',
    header: 'ganesh',
    lang: 'en',
    sample: 'bride',
    badge: 'Festive Border',
  },
  {
    id: 'rose-elegant-bride',
    name: 'Rose Elegance Editorial',
    tag: 'Centered Hairline Layout',
    categories: ['bride', 'modern'],
    template: 'elegant',
    theme: 'rose',
    header: 'ganesh',
    lang: 'en',
    sample: 'bride',
    badge: 'Graceful',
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
    badge: 'हिंदी PDF & Word',
  },
  {
    id: 'marathi-biodata-sunset',
    name: 'मराठी लग्नाचा बायोडाटा',
    tag: 'Marathi Language',
    categories: ['regional', 'traditional'],
    template: 'jharokha',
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
    id: 'bengali-biyer-biodata',
    name: 'বাংলা বিবাহের বায়োডাটা',
    tag: 'Bengali Language',
    categories: ['regional', 'traditional', 'svg'],
    template: 'mandala',
    theme: 'maroon',
    header: 'ganesh_bn',
    lang: 'bn',
    sample: 'bride',
    badge: 'বাংলা PDF',
  },
  {
    id: 'telugu-vivaha-biodata',
    name: 'తెలుగు వివాహ బయోడేటా',
    tag: 'Telugu Language',
    categories: ['regional', 'traditional', 'svg'],
    template: 'temple',
    theme: 'saffron',
    header: 'ganesh_te',
    lang: 'te',
    sample: 'groom',
    badge: 'తెలుగు PDF',
  },
  {
    id: 'kannada-maduve-biodata',
    name: 'ಕನ್ನಡ ಮದುವೆ ಬಯೋಡೇಟಾ',
    tag: 'Kannada Language',
    categories: ['regional', 'traditional', 'svg'],
    template: 'temple',
    theme: 'classic',
    header: 'ganesh_kn',
    lang: 'kn',
    sample: 'bride',
    badge: 'ಕನ್ನಡ PDF',
  },
  {
    id: 'punjabi-vyah-biodata',
    name: 'ਪੰਜਾਬੀ ਵਿਆਹ ਬਾਇਓਡਾਟਾ',
    tag: 'Punjabi / Sikh',
    categories: ['regional', 'traditional', 'groom'],
    template: 'jharokha',
    theme: 'royal',
    header: 'ikonkar',
    lang: 'pa',
    sample: 'groom',
    badge: 'ਪੰਜਾਬੀ / Ik Onkar',
  },
  {
    id: 'malayalam-vivaha-biodata',
    name: 'മലയാളം വിവാഹ ബയോഡാറ്റ',
    tag: 'Malayalam Language',
    categories: ['regional', 'modern'],
    template: 'temple',
    theme: 'emerald',
    header: 'blessings',
    lang: 'ml',
    sample: 'bride',
    badge: 'മലയാളം PDF',
  },
  {
    id: 'jain-namokar-heritage',
    name: 'Jain Namokar Jharokha',
    tag: 'Jain Community',
    categories: ['traditional', 'bride', 'svg'],
    template: 'jharokha',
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
];

const FILTERS = [
  { id: 'all', label: 'All Designs (18)' },
  { id: 'svg', label: 'Cultural SVG Motifs' },
  { id: 'regional', label: '10 Indian Languages' },
  { id: 'traditional', label: 'Traditional' },
  { id: 'modern', label: 'Modern' },
  { id: 'bride', label: 'Bride / Girl' },
  { id: 'groom', label: 'Groom / Boy' },
];

export default function TemplateGallery() {
  const [filter, setFilter] = useState('all');

  const visible =
    filter === 'all'
      ? GALLERY_PRESETS
      : GALLERY_PRESETS.filter((p) => p.categories.includes(filter));

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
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
              <div className="bg-slate-100/80 p-3 sm:p-4 flex justify-center border-b border-gray-100 overflow-hidden">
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
                  <p className="text-xs text-muted-foreground mt-0.5">{preset.tag} · Free PDF, Word &amp; PNG</p>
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
