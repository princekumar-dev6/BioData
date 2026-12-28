import Link from 'next/link';
import { notFound } from 'next/navigation';
import { STATE_WEDDING_RITUALS, getStateRitualBySlug } from '@/lib/wedding-rituals-data';

export function generateStaticParams() {
  return STATE_WEDDING_RITUALS.map((st) => ({ state: st.slug }));
}

export function generateMetadata({ params }) {
  const st = getStateRitualBySlug(params.state);
  if (!st) return {};

  const title = `${st.state} Wedding Rituals (${st.traditionName}) — Complete Step-by-Step Guide`;
  const description = `Discover authentic ${st.state} (${st.traditionName}) wedding rituals in order: ${st.preWedding.map((r) => r.name).slice(0, 2).join(', ')}, ${st.weddingDay.map((r) => r.name).slice(0, 3).join(', ')}, attire, traditional feast & post-wedding customs.`;

  return {
    title,
    description,
    keywords: `${st.state.toLowerCase()} wedding rituals, ${st.traditionName.toLowerCase()}, ${st.state.toLowerCase()} marriage traditions, ${st.state.toLowerCase()} bridal attire, ${st.state.toLowerCase()} wedding food, indian wedding rituals by state`,
    alternates: {
      canonical: `/indian-wedding-rituals/${st.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      locale: 'en_IN',
      url: `/indian-wedding-rituals/${st.slug}`,
      siteName: 'FreeShaadiBiodata',
      images: [
        {
          url: 'https://www.freeshaadibiodata.in/og-image.jpg',
          width: 1200,
          height: 630,
          alt: `${st.state} Wedding Rituals — ${st.traditionName}`,
        },
      ],
    },
  };
}

export default function StateWeddingRitualsPage({ params }) {
  const st = getStateRitualBySlug(params.state);
  if (!st) notFound();

  const faqs = [
    {
      q: `What are the main rituals in a traditional ${st.state} (${st.traditionName}) wedding?`,
      a: `A traditional ${st.state} wedding flows through Pre-Wedding ceremonies (${st.preWedding.map((r) => r.name).join(', ')}), Main Wedding Day rites (${st.weddingDay.map((r) => r.name).join(', ')}), and Post-Wedding customs (${st.postWedding.map((r) => r.name).join(', ')}).`,
    },
    {
      q: `What do the bride and groom traditionally wear in a ${st.state} wedding?`,
      a: `Bride: ${st.brideAttire} Groom: ${st.groomAttire}`,
    },
    {
      q: `What food is traditionally served at a ${st.state} wedding feast?`,
      a: st.feast,
    },
  ];

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.freeshaadibiodata.in' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Indian Wedding Rituals',
        item: 'https://www.freeshaadibiodata.in/indian-wedding-rituals',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${st.state} Wedding Rituals`,
        item: `https://www.freeshaadibiodata.in/indian-wedding-rituals/${st.slug}`,
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const relatedStates = STATE_WEDDING_RITUALS.filter((s) => s.slug !== st.slug).slice(0, 6);

  return (
    <div className="min-h-screen gradient-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center gradient-primary shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
            </div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg font-bold font-playfair gradient-text block leading-tight truncate">FreeShaadiBiodata</span>
              <p className="hidden sm:block text-[10px] text-muted-foreground leading-tight truncate">Indian Wedding Rituals Atlas</p>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-600">
            <Link href="/indian-wedding-rituals" className="text-purple-700 font-semibold hover:underline">
              All 17 States
            </Link>
            <Link href="/" className="hover:text-purple-700 transition-colors">
              Biodata Maker
            </Link>
            <Link href="/wedding-invitation-maker" className="hover:text-purple-700 transition-colors">
              Wedding Invites
            </Link>
          </nav>

          <Link
            href={st.inviteHref}
            className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-semibold h-9 px-3 sm:px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Make Free Card →
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 sm:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground flex flex-wrap items-center gap-2 mb-6">
          <Link href="/" className="hover:text-purple-700 hover:underline">Home</Link>
          <span>/</span>
          <Link href="/indian-wedding-rituals" className="hover:text-purple-700 hover:underline">Indian Wedding Rituals</Link>
          <span>/</span>
          <span className="text-foreground font-medium">{st.state}</span>
        </nav>

        <article className="space-y-8">
          {/* Hero Banner */}
          <div
            className="rounded-2xl border p-6 sm:p-8 shadow-sm space-y-4"
            style={{ background: st.softBg, borderColor: st.border }}
          >
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white"
              style={{ color: st.accent, border: `1px solid ${st.border}` }}
            >
              {st.emoji} {st.region} India · {st.traditionName}
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold font-playfair text-gray-900 leading-tight">
              {st.state} Wedding Rituals — {st.traditionName} Step-by-Step Guide
            </h1>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{st.tagline}</p>

            <div className="rounded-xl bg-white/95 border p-4" style={{ borderColor: st.border }}>
              <p className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: st.accent }}>
                Signature Sacred Moment
              </p>
              <p className="text-sm text-gray-800 leading-relaxed">{st.sacredMoment}</p>
            </div>
          </div>

          {/* Cultural Snapshot */}
          <section className="grid sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-purple-100 p-5 shadow-sm space-y-1.5">
              <h2 className="text-sm font-bold text-gray-900">⏰ Ceremony Timing &amp; Rhythm</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{st.timing}</p>
            </div>
            <div className="bg-white rounded-xl border border-purple-100 p-5 shadow-sm space-y-1.5">
              <h2 className="text-sm font-bold text-gray-900">🍽️ Iconic Wedding Feast</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{st.feast}</p>
            </div>
            <div className="bg-white rounded-xl border border-purple-100 p-5 shadow-sm space-y-1.5">
              <h2 className="text-sm font-bold text-gray-900">👘 Traditional Bridal Attire</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{st.brideAttire}</p>
            </div>
            <div className="bg-white rounded-xl border border-purple-100 p-5 shadow-sm space-y-1.5">
              <h2 className="text-sm font-bold text-gray-900">🧥 Traditional Groom Attire</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{st.groomAttire}</p>
            </div>
          </section>

          {/* 3-Stage Detailed Ritual Timelines */}
          {[
            { stage: 'Stage 1', title: `Pre-Wedding Rituals in ${st.state}`, items: st.preWedding },
            { stage: 'Stage 2', title: `Wedding Day Ceremonies (${st.traditionName})`, items: st.weddingDay },
            { stage: 'Stage 3', title: `Post-Wedding Customs & Celebrations`, items: st.postWedding },
          ].map((group) => (
            <section key={group.stage} className="bg-white rounded-2xl border border-purple-100 p-5 sm:p-7 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5">
                <span
                  className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                  style={{ background: st.softBg, color: st.accent, border: `1px solid ${st.border}` }}
                >
                  {group.stage}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">{group.title}</h2>
              </div>
              <ol className="relative border-l-2 ml-3 pl-6 space-y-4" style={{ borderColor: st.border }}>
                {group.items.map((item, idx) => (
                  <li key={item.name} className="relative">
                    <span
                      className="absolute -left-[35px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm"
                      style={{ background: st.accent }}
                    >
                      {idx + 1}
                    </span>
                    <h3 className="font-bold text-base text-gray-900">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{item.meaning}</p>
                  </li>
                ))}
              </ol>
            </section>
          ))}

          {/* Did You Know Box */}
          <section
            className="rounded-2xl border p-5 sm:p-6"
            style={{ background: st.softBg, borderColor: st.border }}
          >
            <h2 className="text-sm font-bold uppercase tracking-wider mb-1.5" style={{ color: st.accent }}>
              ✨ Cultural Spotlight — Did You Know?
            </h2>
            <p className="text-sm sm:text-base text-gray-800 leading-relaxed">{st.funFact}</p>
          </section>

          {/* Planning CTA */}
          <section className="rounded-2xl bg-purple-50/80 border border-purple-200 p-6 sm:p-7 text-center space-y-3">
            <h2 className="text-xl font-bold text-gray-900">
              Planning a {st.state} Wedding or Marriage Proposal?
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto">
              Create a free watermark-free Marriage Biodata (PDF, Word &amp; PNG) or a matching Animated WhatsApp Wedding, Haldi, Mehendi &amp; Save-the-Date Card in 2 minutes.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <Link
                href={st.biodataHref}
                className="inline-flex items-center justify-center rounded-lg text-sm font-semibold h-11 px-5 bg-white border border-purple-200 text-purple-800 hover:bg-purple-50"
              >
                Create Matching Biodata →
              </Link>
              <Link
                href={st.inviteHref}
                className="inline-flex items-center justify-center rounded-lg text-sm font-semibold h-11 px-5 text-white gradient-primary hover:opacity-90"
              >
                Create Free Wedding Card →
              </Link>
            </div>
          </section>

          {/* FAQs */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 mb-1.5">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </section>

          {/* Explore Other States */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-gray-900">Explore Other Indian State Weddings</h2>
              <Link href="/indian-wedding-rituals" className="text-xs sm:text-sm font-semibold text-purple-700 hover:underline">
                View All 17 States →
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {relatedStates.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/indian-wedding-rituals/${rel.slug}`}
                  className="bg-white rounded-xl border border-purple-100 p-4 hover:border-purple-300 hover:shadow-sm transition-all"
                >
                  <p className="font-bold text-sm text-gray-900">
                    {rel.emoji} {rel.state} →
                  </p>
                  <p className="text-xs font-medium mt-0.5" style={{ color: rel.accent }}>{rel.traditionName}</p>
                  <p className="text-[11px] text-muted-foreground mt-1 line-clamp-2">{rel.tagline}</p>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 px-4 bg-white/85 mt-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-3 text-xs text-muted-foreground">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link href="/indian-wedding-rituals" className="font-semibold text-purple-700 hover:underline">
              All 17 Indian State Wedding Rituals
            </Link>
            <Link href="/" className="hover:text-purple-700 hover:underline">Marriage Biodata Maker</Link>
            <Link href="/wedding-invitation-maker" className="hover:text-purple-700 hover:underline">Wedding &amp; WhatsApp Invites</Link>
            <Link href="/templates" className="hover:text-purple-700 hover:underline">64+ Biodata Templates</Link>
            <Link href="/privacy-policy" className="hover:text-purple-700 hover:underline">Privacy Policy</Link>
          </div>
          <p className="text-center">
            FreeShaadiBiodata &copy; {new Date().getFullYear()} | Free Indian Marriage Biodata &amp; Wedding Invitation Maker
          </p>
        </div>
      </footer>
    </div>
  );
}
