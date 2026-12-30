import Link from 'next/link';
import CopyBankGrid from '@/components/CopyBankGrid';
import { BIODATA_ABOUT_EXAMPLES } from '@/lib/seo-copy-hubs-data';

export const metadata = {
  title: 'About Me & Partner Expectations Examples for Marriage Biodata (Boy & Girl)',
  description:
    'Copy-paste "About Myself", "Partner Expectations", and "Family Background" examples for Indian marriage biodata — tailored for Software Engineers, Doctors, CA/MBA, Govt Officers, Business Families, NRIs & Second Marriage. Insert directly into our free Biodata Maker in 1 click.',
  keywords:
    'about myself in marriage biodata for girl, about me in marriage biodata for boy, partner expectations examples for marriage biodata, family description in marriage biodata, short bio for marriage biodata, marriage biodata self introduction examples, matrimonial profile about me samples india, doctor engineer nri biodata about me',
  alternates: {
    canonical: '/marriage-biodata-about-me-examples',
  },
  openGraph: {
    title: 'Marriage Biodata "About Me" & Partner Expectations Examples (Copy Free)',
    description:
      '14 thoughtful, modern Indian marriage biodata "About Me", "Partner Expectations", and "Family Description" templates — 1-click copy or auto-fill into our free Biodata Maker.',
    type: 'article',
    locale: 'en_IN',
    url: '/marriage-biodata-about-me-examples',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/previews/floral-mandala-bride-biodata-template.webp',
        width: 640,
        height: 906,
        alt: 'Marriage Biodata About Me and Partner Expectations Examples',
      },
    ],
  },
};

const ABOUT_FAQS = [
  {
    q: 'How long should the "About Me" section be in an Indian marriage biodata?',
    a: 'Keep it concise and readable — ideally 3 to 4 crisp sentences (40 to 65 words). That fits neatly on a clean single-page A4 marriage biodata without cramping your personal, career, and family details.',
  },
  {
    q: 'What should a girl or boy write in "Partner Expectations" without sounding rigid?',
    a: 'Focus on shared values rather than a strict checklist: mention mutual respect, open communication, warmth toward both families, career support, and lifestyle compatibility (e.g., vegetarian/non-smoking or relocation preference if essential).',
  },
  {
    q: 'Can I edit these About Me samples and download a PDF or Word biodata?',
    a: 'Yes! Click "Use in Biodata →" on any example above to pre-fill it directly into our free Marriage Biodata Maker, customize your details, pick from 64+ templates & 10 Indian languages, and download PDF, editable Word (.docx), or PNG with zero watermark.',
  },
  {
    q: 'Should parents write the biodata in first person ("I am...") or third person ("He/She is...")?',
    a: 'Both are widely accepted in India. First-person ("I am...") feels warm and personal when the bride or groom is actively involved, while third-person ("My daughter/son is...") works well when parents are sharing biodatas directly in family networks.',
  },
];

export default function MarriageBiodataAboutMePage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.freeshaadibiodata.in' },
      { '@type': 'ListItem', position: 2, name: 'Biodata Samples', item: 'https://www.freeshaadibiodata.in/marriage-biodata-samples' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'About Me & Partner Expectations Examples',
        item: 'https://www.freeshaadibiodata.in/marriage-biodata-about-me-examples',
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ABOUT_FAQS.map((f) => ({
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
              <p className="hidden sm:block text-[10px] text-muted-foreground leading-tight truncate">Biodata Writing Examples</p>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-600">
            <Link href="/" className="text-purple-700 font-semibold hover:underline">Biodata Maker</Link>
            <Link href="/templates" className="hover:text-purple-700 transition-colors">Templates</Link>
            <Link href="/marriage-biodata-samples" className="hover:text-purple-700 transition-colors">Full Samples</Link>
            <Link href="/wedding-invitation-maker" className="hover:text-purple-700 transition-colors">Wedding Invites</Link>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-medium h-9 px-3 sm:px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Create Biodata Free →
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 sm:py-10 space-y-10">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground flex items-center gap-2">
          <Link href="/" className="hover:text-purple-700 hover:underline">Home</Link>
          <span>/</span>
          <Link href="/marriage-biodata-samples" className="hover:text-purple-700 hover:underline">Biodata Samples</Link>
          <span>/</span>
          <span className="text-foreground font-medium">About Me &amp; Partner Expectations</span>
        </nav>

        <section className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-800">
            ✍️ Copy-Paste Matrimonial Bio Examples · Boy &amp; Girl
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold font-playfair gradient-text leading-tight">
            Best &ldquo;About Me&rdquo; &amp; Partner Expectations Examples for Marriage Biodata
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Not sure what to write in your marriage biodata? Copy these warm, modern <strong>About Myself</strong>, <strong>Partner Expectations</strong>, and <strong>Family Description</strong> templates for Software Engineers, Doctors, CA/MBA, Govt Officers, Business Families, NRIs, and Second Marriage — or load any sample directly into our free PDF &amp; Word Biodata Maker.
          </p>
        </section>

        <CopyBankGrid items={BIODATA_ABOUT_EXAMPLES} mode="biodata" />

        {/* Writing Checklist */}
        <section className="bg-white rounded-2xl border p-5 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-xl font-bold font-playfair text-gray-900">
            5 Quick Tips for a Standout Marriage Biodata Summary
          </h2>
          <ul className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-gray-700">
            <li className="rounded-xl bg-purple-50/50 border border-purple-100 p-3.5">
              <strong className="text-gray-900 block mb-0.5">1. Be specific about hobbies</strong>
              Mention real interests (weekend treks, cooking, badminton, reading) instead of generic lines like &ldquo;listening to music&rdquo;.
            </li>
            <li className="rounded-xl bg-purple-50/50 border border-purple-100 p-3.5">
              <strong className="text-gray-900 block mb-0.5">2. Keep tone warm, not resume-like</strong>
              Your degree and company already appear in the Career section — use About Me to show your personality and family values.
            </li>
            <li className="rounded-xl bg-purple-50/50 border border-purple-100 p-3.5">
              <strong className="text-gray-900 block mb-0.5">3. Frame expectations positively</strong>
              Write what you appreciate (kindness, mutual respect, humor) instead of listing negatives (&ldquo;no drama&rdquo;, &ldquo;must not...&rdquo;).
            </li>
            <li className="rounded-xl bg-purple-50/50 border border-purple-100 p-3.5">
              <strong className="text-gray-900 block mb-0.5">4. Protect privacy when sharing in groups</strong>
              Use our built-in <strong>Privacy Mask Mode</strong> to hide phone numbers and home address when forwarding in WhatsApp groups.
            </li>
          </ul>
        </section>

        {/* Cross-Link Hub */}
        <section className="rounded-2xl border border-purple-200 bg-gradient-to-r from-purple-50 via-rose-50/70 to-amber-50/70 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold font-playfair text-gray-900">
              Ready to Build Your Marriage Biodata PDF or Editable Word (.docx)?
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Choose from 64+ templates across 10 Indian languages — 100% free, zero signup, zero watermark.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 text-white gradient-primary hover:opacity-90"
            >
              Open Biodata Maker →
            </Link>
            <Link
              href="/templates"
              className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 bg-white border border-purple-200 text-purple-800 hover:bg-purple-50"
            >
              Browse 64+ Templates
            </Link>
          </div>
        </section>

        <section className="bg-white rounded-2xl border p-5 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold font-playfair text-gray-900 mb-5">
            Frequently Asked Questions — Writing Marriage Biodata
          </h2>
          <div className="space-y-4">
            {ABOUT_FAQS.map((faq) => (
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
          <p>FreeShaadiBiodata &copy; {new Date().getFullYear()} | Free Indian Marriage Biodata Maker Online</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/" className="hover:text-purple-700 hover:underline">Biodata Maker</Link>
            <Link href="/templates" className="hover:text-purple-700 hover:underline">Templates</Link>
            <Link href="/marriage-biodata-samples" className="hover:text-purple-700 hover:underline">Samples</Link>
            <Link href="/wedding-invitation-maker" className="hover:text-purple-700 hover:underline">Wedding Invites</Link>
            <Link href="/vivah-muhurat-2027" className="hover:text-purple-700 hover:underline">2027 Muhurat</Link>
            <Link href="/privacy-policy" className="hover:text-purple-700 hover:underline">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
