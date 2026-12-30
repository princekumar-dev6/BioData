import Link from 'next/link';
import VivahMuhurat2027Explorer from '@/components/VivahMuhurat2027Explorer';
import { MUHURAT_FAQS_2027 } from '@/lib/vivah-muhurat-2027';

export const metadata = {
  title: 'Shubh Vivah Muhurat 2027: All 96 Hindu Wedding Dates, Timings & Weekends',
  description:
    'Complete month-by-month 2027 Shubh Vivah Muhurat calendar (Jan–Dec 2027) with all 96 auspicious Hindu marriage dates, IST timings, Nakshatra, Tithi, 28 weekend wedding dates, and Chaturmas/Kharmas pauses. Pre-fill free Save-the-Date WhatsApp invites in 1 click.',
  keywords:
    'vivah muhurat 2027, shubh vivah muhurat 2027, hindu wedding dates 2027, marriage dates in 2027, shaadi muhurat 2027, wedding dates january february may november december 2027, weekend wedding dates 2027 india, akshaya tritiya 2027 marriage date, devutthana ekadashi 2027 wedding date, kharmas chaturmas 2027 dates',
  alternates: {
    canonical: '/vivah-muhurat-2027',
  },
  openGraph: {
    title: 'Shubh Vivah Muhurat 2027 — All 96 Auspicious Hindu Wedding Dates & Timings',
    description:
      'Explore all 96 auspicious 2027 Hindu marriage dates (28 weekends) with IST timings, Nakshatra, Tithi & 1-click free Save-the-Date WhatsApp card maker.',
    type: 'article',
    locale: 'en_IN',
    url: '/vivah-muhurat-2027',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/previews/save-the-date-wedding-card-india.webp',
        width: 640,
        height: 1138,
        alt: 'Shubh Vivah Muhurat 2027 Auspicious Hindu Wedding Dates & Save the Date Card',
      },
    ],
  },
};

export default function VivahMuhurat2027Page() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.freeshaadibiodata.in' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Shubh Vivah Muhurat 2027',
        item: 'https://www.freeshaadibiodata.in/vivah-muhurat-2027',
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: MUHURAT_FAQS_2027.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="min-h-screen gradient-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center gradient-primary shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
            </div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg font-bold font-playfair gradient-text block leading-tight truncate">FreeShaadiBiodata</span>
              <p className="hidden sm:block text-[10px] text-muted-foreground leading-tight truncate">2027 Vivah Muhurat Calendar</p>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-600">
            <Link href="/" className="hover:text-purple-700 transition-colors">Biodata Maker</Link>
            <Link href="/wedding-invitation-maker" className="text-purple-700 font-semibold hover:underline">Wedding Invites</Link>
            <Link href="/indian-wedding-rituals" className="hover:text-purple-700 transition-colors">State Rituals</Link>
            <Link href="/wedding-invitation-wording" className="hover:text-purple-700 transition-colors">Card Wording</Link>
          </nav>

          <Link
            href="/wedding-invitation-maker/save-the-date"
            className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-medium h-9 px-3 sm:px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Save-the-Date Maker →
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 sm:py-10 space-y-10">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground flex items-center gap-2">
          <Link href="/" className="hover:text-purple-700 hover:underline">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">Shubh Vivah Muhurat 2027</span>
        </nav>

        <section className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
            🪔 Hindu Panchang Calendar · Updated for 2027
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold font-playfair gradient-text leading-tight">
            Shubh Vivah Muhurat 2027: All 96 Hindu Marriage Dates &amp; Timings
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Browse every auspicious Hindu wedding date from <strong>January 15 to December 14, 2027</strong> with IST timings, Nakshatra, Tithi, and a one-click <strong>Weekends Only</strong> filter — then click any date to design a free Save-the-Date or Animated WhatsApp Wedding Invite.
          </p>
        </section>

        <VivahMuhurat2027Explorer />

        {/* Regional & Pandit Confirmation Note */}
        <section className="bg-white rounded-2xl border p-5 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-bold font-playfair text-gray-900">
            How to Finalize Your 2027 Wedding Date (Regional Calendars &amp; Venue Tips)
          </h2>
          <div className="grid md:grid-cols-2 gap-5 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <div className="space-y-2">
              <h3 className="font-bold text-gray-900">1. North vs. South &amp; Regional Panchangs</h3>
              <p>
                This master table follows standard North Indian Drik Panchang (New Delhi IST). Because sunrise times shift by 15–45 minutes between Kolkata, Mumbai, Delhi, and Bengaluru, and Tamil, Telugu, Marathi, Gujarati &amp; Bengali almanacs follow regional lunar months (Amanta vs. Purnimanta), always verify your shortlisted 2–3 dates with your family Purohit using both birth horoscopes (<em>Chandra Bala</em> &amp; <em>Tara Bala</em>).
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-bold text-gray-900">2. Watch Short Muhurat Windows &amp; Weekday Savings</h3>
              <p>
                Not every listed date offers an evening phera window — for example, <strong>Jan 18</strong> (7 mins), <strong>Apr 24</strong> (69 mins at dawn), <strong>Jun 5</strong> (35 mins), and <strong>Nov 29</strong> (18 mins pre-dawn) are tight. For comfortable full-day windows without weekend venue surcharges, strong weekday picks include <strong>Wed Jan 20</strong>, <strong>Thu Feb 11</strong>, <strong>Wed Apr 21</strong>, <strong>Wed Nov 24</strong>, and <strong>Mon Dec 13</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* Cross-Link Hub */}
        <section className="rounded-2xl border border-purple-200 bg-gradient-to-r from-purple-50 via-rose-50/70 to-amber-50/70 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <h2 className="text-lg sm:text-xl font-bold font-playfair text-gray-900">
              Date Shortlisted? Design Your Free Wedding Cards &amp; Biodata Next
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
              Explore our 17-State Indian Wedding Rituals Atlas, copy ready-made Wedding Card Matter, or create watermark-free Animated WhatsApp Invites and Marriage Biodatas.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/wedding-invitation-maker"
              className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 text-white gradient-primary hover:opacity-90"
            >
              Wedding Invite Studio →
            </Link>
            <Link
              href="/wedding-invitation-wording"
              className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 bg-white border border-purple-200 text-purple-800 hover:bg-purple-50"
            >
              Card Wording Bank
            </Link>
            <Link
              href="/indian-wedding-rituals"
              className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 bg-white border border-purple-200 text-purple-800 hover:bg-purple-50"
            >
              State Wedding Rituals
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-white rounded-2xl border p-5 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold font-playfair text-gray-900 mb-5">
            Frequently Asked Questions — Vivah Muhurat 2027
          </h2>
          <div className="space-y-4">
            {MUHURAT_FAQS_2027.map((faq) => (
              <div key={faq.q} className="border-b last:border-b-0 pb-4 last:pb-0">
                <h3 className="font-semibold text-sm sm:text-base text-gray-900 mb-1">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t bg-white/80 py-6 mt-10">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>FreeShaadiBiodata &copy; {new Date().getFullYear()} | Free Indian Marriage Biodata, Wedding Invites &amp; 2027 Vivah Muhurat</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="hover:text-purple-700 hover:underline">Biodata Maker</Link>
            <Link href="/wedding-invitation-maker" className="hover:text-purple-700 hover:underline">Wedding Invites</Link>
            <Link href="/wedding-invitation-wording" className="hover:text-purple-700 hover:underline">Card Wording</Link>
            <Link href="/marriage-biodata-about-me-examples" className="hover:text-purple-700 hover:underline">About Me Examples</Link>
            <Link href="/indian-wedding-rituals" className="hover:text-purple-700 hover:underline">State Rituals</Link>
            <Link href="/privacy-policy" className="hover:text-purple-700 hover:underline">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
