import Link from 'next/link';
import InviteMakerApp from '@/components/InviteMakerApp';

export const metadata = {
  title: 'Free Wedding Invitation & Animated WhatsApp Invite Maker Online',
  description:
    'Create free Indian Wedding, Save-the-Date, Engagement, Roka, Haldi & Mehendi invitation cards online. Download 9:16 Animated WhatsApp Video Invites, HD 1080×1920 PNG & PDF with zero watermark and no signup.',
  keywords:
    'free wedding invitation maker india, animated whatsapp wedding invite free, indian wedding video invitation maker free, save the date card maker free, roka ceremony invitation maker, haldi ceremony invitation card free, mehendi invitation maker online, engagement invitation card maker free, digital shaadi card maker no watermark, hindu wedding card maker online, muslim nikah invitation card maker, digital lagna patrika maker, sangeet invitation card free, whatsapp status wedding invite',
  alternates: {
    canonical: '/wedding-invitation-maker',
  },
  openGraph: {
    title: 'Free Indian Wedding & Animated WhatsApp Invitation Card Maker',
    description:
      'Design free Wedding, Save-the-Date, Roka, Haldi, Mehendi & Engagement cards and Animated WhatsApp Videos in 2 minutes. Zero watermark, no login.',
    type: 'website',
    locale: 'en_IN',
    url: '/wedding-invitation-maker',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Free Indian Wedding & Animated WhatsApp Invitation Card Maker',
      },
    ],
  },
};

const INVITE_FAQS = [
  {
    q: 'How do I create an Animated WhatsApp Wedding Invite for free?',
    a: 'Choose your ceremony (Wedding, Save the Date, Engagement, Roka, Haldi, or Mehendi), enter the couple names, date, time, and venue, pick a frame and particle animation (Floating Petals, Gold Sparkles, Haldi Marigolds, or Floral Confetti), and click Animated Video to download a 6-second 9:16 video ready for WhatsApp & Status.',
  },
  {
    q: 'Can I create matching Roka, Haldi, Mehendi, Engagement, and Shaadi cards together?',
    a: 'Yes! Once you enter the bride and groom names and RSVP details, simply click any ceremony pill at the top (Haldi, Mehendi, Roka, Save the Date, Engagement, Wedding) — your couple names carry over automatically while the colors, motifs, and wording adapt to that ceremony.',
  },
  {
    q: 'Are there any watermarks or fees when downloading HD PNG, PDF, or Animated Video?',
    a: 'No. Every template, color theme, couple photo frame, HD 1080×1920 PNG, Print PDF, and Animated Video export is 100% free with zero watermarks and no account login.',
  },
  {
    q: 'Can I add a couple photo to my Save-the-Date or Engagement card?',
    a: 'Yes! Upload your photo in the Couple tab — our built-in Crop, Drag & Zoom tool lets you center the photo cleanly inside the card\'s arch frame.',
  },
];

export default function WeddingInvitationMakerPage() {
  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FreeShaadiBiodata — Free Wedding & Animated WhatsApp Invite Maker',
    description:
      'Free online Indian Wedding, Save-the-Date, Engagement, Roka, Haldi & Mehendi digital invitation card and Animated WhatsApp Video maker with zero watermark.',
    url: 'https://www.freeshaadibiodata.in/wedding-invitation-maker',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.freeshaadibiodata.in' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Wedding Invitation Card Maker',
        item: 'https://www.freeshaadibiodata.in/wedding-invitation-maker',
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: INVITE_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <InviteMakerApp initialEvent="wedding">
        <section className="border-t bg-gradient-to-b from-white to-purple-50/40">
          <div className="max-w-5xl mx-auto px-4 py-14 space-y-12">
            {/* Dedicated Ceremony Pages Grid */}
            <div>
              <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
                Create Free Digital Invites for Every Indian Wedding Ceremony
              </h2>
              <p className="text-sm text-muted-foreground text-center max-w-2xl mx-auto mb-7">
                Pick a ceremony guide below for wording ideas, WhatsApp message templates, and pre-styled cards.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    href: '/wedding-invitation-maker/save-the-date',
                    title: 'Save the Date Card Maker',
                    desc: 'Romantic editorial arch cards with couple photo and gold sparkle animation.',
                  },
                  {
                    href: '/wedding-invitation-maker/engagement-invitation',
                    title: 'Engagement / Sagai Invites',
                    desc: 'Champagne rose & interlocking rings templates for Ring Ceremony invitations.',
                  },
                  {
                    href: '/wedding-invitation-maker/roka-ceremony',
                    title: 'Roka Ceremony Card Maker',
                    desc: 'Auspicious saffron & gold invites for intimate family Roka & Shagun celebrations.',
                  },
                  {
                    href: '/wedding-invitation-maker/haldi-ceremony',
                    title: 'Haldi Ceremony Card Maker',
                    desc: 'Vibrant yellow marigold themes with falling marigold animation & dress code badge.',
                  },
                  {
                    href: '/wedding-invitation-maker/mehendi-ceremony',
                    title: 'Mehendi Ceremony Card Maker',
                    desc: 'Lush emerald green mandala frames with henna & music itinerary blocks.',
                  },
                  {
                    href: '/',
                    title: 'Need a Marriage Biodata Too?',
                    desc: 'Switch to our free 10-language Marriage Biodata Maker (PDF, Word & PNG).',
                  },
                ].map((card) => (
                  <Link
                    key={card.href}
                    href={card.href}
                    className="bg-white rounded-xl border border-purple-100 p-5 shadow-sm hover:border-purple-300 hover:shadow-md transition-all"
                  >
                    <h3 className="font-bold text-base text-purple-900 mb-1">{card.title} →</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="max-w-3xl mx-auto">
              <h2 className="text-xl font-bold text-center text-gray-900 mb-5">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {INVITE_FAQS.map((faq) => (
                  <details key={faq.q} className="group bg-white rounded-xl border border-gray-200 px-4 py-3.5">
                    <summary className="text-sm font-semibold text-gray-900 cursor-pointer list-none flex items-center gap-2">
                      <span className="text-purple-500 text-xs group-open:rotate-90 transition-transform">▶</span>
                      {faq.q}
                    </summary>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-2 ml-5 leading-relaxed">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </InviteMakerApp>
    </>
  );
}
