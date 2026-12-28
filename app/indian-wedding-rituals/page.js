import Link from 'next/link';
import WeddingRitualsExplorer from '@/components/WeddingRitualsExplorer';
import { STATE_WEDDING_RITUALS } from '@/lib/wedding-rituals-data';

export const metadata = {
  title: 'Indian Wedding Rituals by State — 17 Regional Traditions Explained',
  description:
    'Explore authentic Indian wedding rituals across 17 states — Maharashtra, Punjab, Gujarat, Rajasthan, West Bengal, Tamil Nadu, Kerala, Andhra & Telangana, Karnataka, Kashmir, Himachal, UP, Bihar, Assam, Odisha, Goa & Manipur. Interactive timelines, attire, feasts & fusion-wedding comparator.',
  keywords:
    'indian wedding rituals by state, regional indian wedding traditions, maharashtrian wedding rituals, punjabi sikh wedding rituals, gujarati wedding rituals, bengali wedding rituals, tamil wedding rituals, kerala wedding rituals, telugu wedding rituals, kannada wedding rituals, rajasthani marwari wedding rituals, kashmiri pandit wedding rituals, assamese biya rituals, odia bahaghara rituals, bihari maithil wedding rituals, goan wedding rituals, manipuri luhongba rituals',
  alternates: {
    canonical: '/indian-wedding-rituals',
  },
  openGraph: {
    title: 'Indian Wedding Rituals by State — Interactive Cultural Guide (17 States)',
    description:
      'Discover pre-wedding, wedding-day, and post-wedding rituals, attire, feasts, and fun facts across 17 Indian states — plus compare any 2 states side-by-side.',
    type: 'website',
    locale: 'en_IN',
    url: '/indian-wedding-rituals',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Indian Wedding Rituals by State — Interactive Cultural Atlas',
      },
    ],
  },
};

const RITUALS_FAQS = [
  {
    q: 'Why do Indian wedding rituals differ so much from state to state?',
    a: 'While many Indian weddings share timeless Vedic roots like Kanyadaan and Saptapadi, each state’s local geography, harvest traditions, folk music, temple heritage, and family customs shaped unique ceremonies — from Maharashtra’s Antarpat and Bengal’s Shubho Drishti to Tamil Nadu’s Kashi Yatra and Punjab’s Jaggo.',
  },
  {
    q: 'Which Indian states hold morning weddings vs. night weddings?',
    a: 'South Indian weddings (Tamil Nadu, Kerala, Karnataka), Maharashtrian Lagnas, and Sikh Anand Karaj ceremonies are traditionally held in the morning at an auspicious daytime Muhurtham. North and East Indian weddings (Uttar Pradesh, Bihar, Rajasthan, West Bengal, Assam, Odisha, Kashmir) commonly take place in the evening or late night.',
  },
  {
    q: 'How many pheras are performed in different Indian states?',
    a: 'Most North Indian Hindu weddings perform 7 pheras (or 7 steps of Saptapadi) around the sacred fire. Gujarati weddings perform 4 Mangal Pheras (representing Dharma, Artha, Kama, and Moksha), while Sikh Anand Karaj performs 4 Laavan around the Guru Granth Sahib.',
  },
  {
    q: 'How can inter-state couples plan a fusion Indian wedding?',
    a: 'Use our Compare 2 States tool above to line up both families’ timings, attire, and key rites side-by-side! Many fusion couples celebrate one side’s pre-wedding festivities (e.g., Punjabi Jaggo or Gujarati Garba) and blend key wedding-day highlights (e.g., morning South Indian Thali + evening North Indian Pheras or Reception).',
  },
];

export default function IndianWeddingRitualsPage() {
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Indian Wedding Rituals by State — 17 Regional Traditions',
    description:
      'Comprehensive interactive guide to traditional Indian wedding rituals across 17 states covering pre-wedding, wedding-day, and post-wedding ceremonies, attire, and regional feasts.',
    url: 'https://www.freeshaadibiodata.in/indian-wedding-rituals',
    hasPart: STATE_WEDDING_RITUALS.map((st) => ({
      '@type': 'Article',
      name: `${st.state} Wedding Rituals (${st.traditionName})`,
      url: `https://www.freeshaadibiodata.in/indian-wedding-rituals/${st.slug}`,
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.freeshaadibiodata.in' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Indian Wedding Rituals by State',
        item: 'https://www.freeshaadibiodata.in/indian-wedding-rituals',
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: RITUALS_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="min-h-screen gradient-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center gradient-primary shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
            </div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg font-bold font-playfair gradient-text block leading-tight truncate">FreeShaadiBiodata</span>
              <p className="hidden sm:block text-[10px] text-muted-foreground leading-tight truncate">Indian Wedding Rituals &amp; Biodata</p>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-600">
            <Link href="/" className="hover:text-purple-700 transition-colors">
              Biodata Maker
            </Link>
            <Link href="/wedding-invitation-maker" className="hover:text-purple-700 transition-colors">
              Wedding Invites
            </Link>
            <Link href="/indian-wedding-rituals" className="text-purple-700 font-semibold">
              State Rituals
            </Link>
            <Link href="/templates" className="hover:text-purple-700 transition-colors">
              Templates
            </Link>
          </nav>

          <Link
            href="/wedding-invitation-maker"
            className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-semibold h-9 px-3 sm:px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Make Free Card →
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-8 sm:py-10 space-y-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground flex items-center gap-2">
          <Link href="/" className="hover:text-purple-700 hover:underline">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">Indian Wedding Rituals by State</span>
        </nav>

        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-200">
            🇮🇳 Cultural Wedding Atlas · 17 Indian States &amp; Regions
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-playfair gradient-text leading-tight">
            Indian Wedding Rituals by State — Traditions, Attire &amp; Feasts
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Every Indian state celebrates marriage with its own poetry, music, attire, and sacred customs. Explore step-by-step Pre-Wedding, Wedding Day, and Post-Wedding rituals across North, West, South, East, and Northeast India — or compare any two states side-by-side for fusion weddings.
          </p>
        </div>

        {/* Interactive Explorer */}
        <WeddingRitualsExplorer />

        {/* Server-Rendered All 17 States Directory for Crawlability */}
        <section className="bg-white rounded-2xl border border-purple-100 p-5 sm:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              Browse Dedicated State-by-State Wedding Guides
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Open any state’s complete guide to share with guests, photographers, or relatives attending your wedding.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {STATE_WEDDING_RITUALS.map((st) => (
              <Link
                key={st.slug}
                href={`/indian-wedding-rituals/${st.slug}`}
                className="rounded-xl border border-purple-100 p-4 hover:border-purple-300 hover:shadow-sm transition-all flex items-start gap-3"
              >
                <span
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-lg shrink-0"
                  style={{ background: st.softBg, border: `1px solid ${st.border}` }}
                >
                  {st.emoji}
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-purple-950">{st.state} Wedding Rituals →</h3>
                  <p className="text-xs font-medium mt-0.5" style={{ color: st.accent }}>{st.traditionName}</p>
                  <p className="text-[11px] text-muted-foreground mt-1 line-clamp-2">{st.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Cross-Link CTA Banner */}
        <section className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50/90 via-rose-50/60 to-purple-50/80 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <h2 className="text-xl font-bold font-playfair text-gray-900">
              Planning a Wedding or Match? Create Free Biodata &amp; Animated WhatsApp Invites
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Design watermark-free Marriage Biodata in 10 Indian languages (PDF, Word &amp; PNG) or 9:16 Animated WhatsApp Wedding, Haldi, Mehendi, Roka &amp; Save-the-Date Invites.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 bg-white border border-purple-200 text-purple-800 hover:bg-purple-50"
            >
              Biodata Maker
            </Link>
            <Link
              href="/wedding-invitation-maker"
              className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 text-white gradient-primary hover:opacity-90"
            >
              Wedding Invite Studio →
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-900">
            Frequently Asked Questions About Indian Wedding Rituals
          </h2>
          <div className="space-y-3">
            {RITUALS_FAQS.map((faq) => (
              <details key={faq.q} className="group bg-white rounded-xl border border-gray-200 px-5 py-4">
                <summary className="text-sm font-semibold text-gray-900 cursor-pointer list-none flex items-center gap-2">
                  <span className="text-purple-500 text-xs group-open:rotate-90 transition-transform">▶</span>
                  {faq.q}
                </summary>
                <p className="text-xs sm:text-sm text-muted-foreground mt-2 ml-5 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 px-4 bg-white/85 mt-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-3 text-xs text-muted-foreground">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link href="/" className="hover:text-purple-700 hover:underline">Marriage Biodata Maker</Link>
            <Link href="/wedding-invitation-maker" className="hover:text-purple-700 hover:underline">Wedding &amp; WhatsApp Invites</Link>
            <Link href="/templates" className="hover:text-purple-700 hover:underline">64+ Biodata Templates</Link>
            <Link href="/how-to-create-marriage-biodata" className="hover:text-purple-700 hover:underline">How to Create Biodata</Link>
            <Link href="/privacy-policy" className="hover:text-purple-700 hover:underline">Privacy Policy</Link>
          </div>
          <p className="text-center">
            FreeShaadiBiodata &copy; {new Date().getFullYear()} | Free Indian Marriage Biodata, Wedding Invites &amp; Cultural Guide
          </p>
        </div>
      </footer>
    </div>
  );
}
