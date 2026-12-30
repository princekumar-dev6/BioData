import Link from 'next/link';
import CopyBankGrid from '@/components/CopyBankGrid';
import { WEDDING_WORDING_ITEMS } from '@/lib/seo-copy-hubs-data';

export const metadata = {
  title: 'Indian Wedding Invitation Wording & WhatsApp Card Matter (Hindi, English, Marathi, Gujarati)',
  description:
    'Copy-paste Indian wedding invitation wording and WhatsApp card matter for Hindu Vivah (English & Hindi), Marathi Lagna Patrika, Gujarati Kankotri, Muslim Nikah & Walima, Sikh Anand Karaj, Christian, Save-the-Date, Roka, Haldi, Mehendi & Sangeet. Turn any wording into a free digital card in 1 click.',
  keywords:
    'indian wedding invitation wording, hindu wedding card matter in hindi, wedding invitation message for whatsapp, marathi lagna patrika matter, gujarati kankotri wording, muslim nikah walima invitation wording, sikh anand karaj invitation text, haldi invitation message whatsapp, mehendi invitation wording, roka ceremony invitation message, save the date whatsapp text india',
  alternates: {
    canonical: '/wedding-invitation-wording',
  },
  openGraph: {
    title: 'Indian Wedding Card Matter & WhatsApp Invitation Wording (Copy & Paste Free)',
    description:
      '12 ready-to-copy Indian wedding & ceremony invitation texts across English, Hindi, Marathi & Gujarati — with 1-click WhatsApp share and free digital card design.',
    type: 'article',
    locale: 'en_IN',
    url: '/wedding-invitation-wording',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/previews/hindu-royal-wedding-invitation-card.webp',
        width: 640,
        height: 1138,
        alt: 'Indian Wedding Invitation Card Matter and WhatsApp Wording Samples',
      },
    ],
  },
};

const WORDING_FAQS = [
  {
    q: 'What should I include in an Indian wedding WhatsApp invitation message?',
    a: 'Include an auspicious opening blessing (such as Shri Ganeshay Namah, Bismillah, or Ik Onkar), parents’/hosts’ names, bride and groom names, ceremony date and timing (Muhurat), venue name with city, dress code if any (especially for Haldi/Mehendi/Sangeet), and a family RSVP phone number.',
  },
  {
    q: 'Can I turn these wedding wordings into a free digital card or Animated WhatsApp Video?',
    a: 'Yes! Click "Design Card Free →" under any sample above to open our free Wedding Invitation Studio with that ceremony style and language pre-selected. Export 9:16 Animated WhatsApp Video, HD PNG, or Print PDF with zero watermark.',
  },
  {
    q: 'How should I write a Hindu wedding card matter in Hindi or Marathi?',
    a: 'Traditional Hindi cards open with "|| श्री गणेशाय नमः ||" or a Ganesh Shloka, followed by "आयुष्मती [Bride] परिणय आयुष्मान [Groom]". Marathi Lagna Patrika uses "चि. सौ. का. [Bride] आणि चि. [Groom]" and mentions the Goraj Muhurat timing.',
  },
  {
    q: 'When should we send Save-the-Date vs. formal wedding invitations?',
    a: 'Send a Save-the-Date card 2–4 months ahead (especially for outstation guests and peak 2027 dates like February, May, or November), and share the full Wedding, Haldi, Mehendi, and Sangeet cards 3–5 weeks before the celebration.',
  },
];

export default function WeddingInvitationWordingPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.freeshaadibiodata.in' },
      { '@type': 'ListItem', position: 2, name: 'Wedding Invitation Maker', item: 'https://www.freeshaadibiodata.in/wedding-invitation-maker' },
      { '@type': 'ListItem', position: 3, name: 'Wedding Invitation Wording', item: 'https://www.freeshaadibiodata.in/wedding-invitation-wording' },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: WORDING_FAQS.map((f) => ({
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
              <p className="hidden sm:block text-[10px] text-muted-foreground leading-tight truncate">Wedding Card Matter &amp; Wording</p>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-600">
            <Link href="/wedding-invitation-maker" className="text-purple-700 font-semibold hover:underline">Invite Studio</Link>
            <Link href="/vivah-muhurat-2027" className="hover:text-purple-700 transition-colors">2027 Muhurat</Link>
            <Link href="/indian-wedding-rituals" className="hover:text-purple-700 transition-colors">State Rituals</Link>
            <Link href="/" className="hover:text-purple-700 transition-colors">Biodata Maker</Link>
          </nav>

          <Link
            href="/wedding-invitation-maker"
            className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-medium h-9 px-3 sm:px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Make Card Free →
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 sm:py-10 space-y-10">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground flex items-center gap-2">
          <Link href="/" className="hover:text-purple-700 hover:underline">Home</Link>
          <span>/</span>
          <Link href="/wedding-invitation-maker" className="hover:text-purple-700 hover:underline">Wedding Invites</Link>
          <span>/</span>
          <span className="text-foreground font-medium">Invitation Wording</span>
        </nav>

        <section className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-800">
            💌 Ready-to-Copy Indian Wedding Card Matter · Free
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold font-playfair gradient-text leading-tight">
            Indian Wedding Invitation Wording &amp; WhatsApp Card Matter (2027)
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Copy ready-made wedding invitation messages for <strong>Hindu Vivah (English &amp; Hindi)</strong>, <strong>Marathi Lagna Patrika</strong>, <strong>Gujarati Kankotri</strong>, <strong>Muslim Nikah</strong>, <strong>Sikh Anand Karaj</strong>, <strong>Christian Matrimony</strong>, plus <strong>Save-the-Date, Roka, Haldi, Mehendi &amp; Sangeet</strong> — or turn any wording into a free Animated WhatsApp Card in 1 click.
          </p>
        </section>

        <CopyBankGrid items={WEDDING_WORDING_ITEMS} mode="wording" />

        {/* Cross-link Banner */}
        <section className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50/90 via-rose-50/60 to-purple-50/80 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold font-playfair text-gray-900">
              Planning a 2027 Wedding? Check Shubh Vivah Muhurat Dates
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Explore all 96 auspicious 2027 Hindu marriage dates (including 28 weekend slots) and explore regional wedding rituals across 17 Indian states.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href="/vivah-muhurat-2027"
              className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 text-white gradient-primary hover:opacity-90"
            >
              2027 Muhurat Calendar →
            </Link>
            <Link
              href="/indian-wedding-rituals"
              className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 bg-white border border-purple-200 text-purple-800 hover:bg-purple-50"
            >
              State Rituals Atlas
            </Link>
          </div>
        </section>

        <section className="bg-white rounded-2xl border p-5 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold font-playfair text-gray-900 mb-5">
            Frequently Asked Questions — Wedding Card Wording
          </h2>
          <div className="space-y-4">
            {WORDING_FAQS.map((faq) => (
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
          <p>FreeShaadiBiodata &copy; {new Date().getFullYear()} | Free Wedding Invitation Card Maker &amp; Wording Bank</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="hover:text-purple-700 hover:underline">Biodata Maker</Link>
            <Link href="/wedding-invitation-maker" className="hover:text-purple-700 hover:underline">Wedding Invites</Link>
            <Link href="/vivah-muhurat-2027" className="hover:text-purple-700 hover:underline">2027 Muhurat</Link>
            <Link href="/marriage-biodata-about-me-examples" className="hover:text-purple-700 hover:underline">Biodata About Me</Link>
            <Link href="/privacy-policy" className="hover:text-purple-700 hover:underline">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
