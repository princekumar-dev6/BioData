import Link from 'next/link';
import InviteMakerApp from '@/components/InviteMakerApp';
import { BASE_URL, INVITE_PREVIEW_IMAGES } from '@/lib/preview-images';

export const metadata = {
  title: 'Free Wedding Invitation & Animated WhatsApp Invite Maker Online',
  description:
    'Create free Indian Wedding, Save-the-Date, Engagement, Roka, Haldi, Mehendi, Sangeet & Nikah invitation cards online. Download 9:16 Animated WhatsApp Video Invites, HD 1080×1920 PNG & Print PDF with zero watermark and no signup.',
  keywords:
    'free wedding invitation maker india, animated whatsapp wedding invite free, indian wedding video invitation maker free, save the date card maker free, roka ceremony invitation maker, haldi ceremony invitation card free, mehendi invitation maker online, engagement invitation card maker free, sangeet cocktail invitation card free, digital shaadi card maker no watermark, hindu wedding card maker online, muslim nikah invitation card maker, digital lagna patrika maker, whatsapp status wedding invite',
  alternates: {
    canonical: '/wedding-invitation-maker',
  },
  openGraph: {
    title: 'Free Indian Wedding & Animated WhatsApp Invitation Card Maker',
    description:
      'Design free Wedding, Save-the-Date, Roka, Haldi, Mehendi, Sangeet, Nikah & Engagement cards and Animated WhatsApp Videos in 2 minutes. Zero watermark, no login.',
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
    q: 'Can I create matching Roka, Haldi, Mehendi, Sangeet, Engagement, and Shaadi cards together?',
    a: 'Yes! Once you enter the bride and groom names and RSVP details, simply click any ceremony pill at the top (Haldi, Mehendi, Roka, Save the Date, Engagement, Wedding) — your couple names carry over automatically while the colors, motifs, and wording adapt to that ceremony.',
  },
  {
    q: 'Are there any watermarks or fees when downloading HD PNG, PDF, or Animated Video?',
    a: 'No. Every template, color theme, couple photo frame, HD 1080×1920 PNG, Print PDF, and Animated Video export is 100% free with zero watermarks and no account login.',
  },
  {
    q: 'Can I make Hindu Vivah Nimantran, Marathi Lagna Patrika, Gujarati Kankotri, or Muslim Nikah cards?',
    a: 'Yes! Pick Royal Jharokha, Floral Mandala, or Islamic Arabesque frames, switch card labels across English, हिंदी (Hindi), मराठी (Marathi), and ગુજરાતી (Gujarati), and type any custom blessing like || श्री गणेशाय नमः ||, ੴ Ek Onkar, or Bismillah-ir-Rahman-ir-Rahim.',
  },
  {
    q: 'Can I add a couple photo to my Save-the-Date or Engagement card?',
    a: 'Yes! Upload your photo in the Couple tab — our built-in Crop, Drag & Zoom tool lets you center the photo cleanly inside the card\'s Editorial Arch frame.',
  },
  {
    q: 'Are my couple photos and wedding details uploaded to any server?',
    a: 'Never. Everything — including image cropping and 6-second Animated WhatsApp Video rendering — runs 100% locally inside your browser.',
  },
];

export default function WeddingInvitationMakerPage() {
  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FreeShaadiBiodata — Free Wedding & Animated WhatsApp Invite Maker',
    description:
      'Free online Indian Wedding, Save-the-Date, Engagement, Roka, Haldi, Mehendi, Sangeet & Nikah digital invitation card and Animated WhatsApp Video maker with zero watermark.',
    url: 'https://www.freeshaadibiodata.in/wedding-invitation-maker',
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Any',
    inLanguage: ['en-IN', 'hi-IN', 'mr-IN', 'gu-IN'],
    browserRequirements: 'Requires JavaScript',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  };

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Create a Free Indian Wedding Card & Animated WhatsApp Video Invite',
    description:
      'Step-by-step instructions to create and download a free 9:16 Indian wedding invitation card, HD PNG, Print PDF, or Animated WhatsApp Video without signup or watermark.',
    totalTime: 'PT2M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Select Your Ceremony (Wedding, Save-the-Date, Roka, Haldi, Mehendi or Engagement)',
        text: 'Pick a ceremony preset at the top of the studio — matching wedding colors, motifs, and sample wording load automatically.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Customize Couple Names, Date, Venue, Schedule & Optional Photo',
        text: 'Enter the bride and groom names, parents\' host line, ceremony timings, venue address, dress code, and optionally crop a couple photo inside the arch frame.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Pick Frame, Language & Particle Animation, Then Export Free',
        text: 'Choose from 5 vertical SVG frames, 8 wedding palettes, 4 languages, and 4 festive particle animations, then download Animated WhatsApp Video, HD 1080×1920 PNG, or Print PDF with zero watermark.',
      },
    ],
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

  const imageGalleryJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'Free Indian Wedding, Save-the-Date, Roka, Haldi & Mehendi Invitation Card Designs',
    url: `${BASE_URL}/wedding-invitation-maker`,
    image: INVITE_PREVIEW_IMAGES.map((img) => ({
      '@type': 'ImageObject',
      contentUrl: `${BASE_URL}${img.src}`,
      url: `${BASE_URL}${img.pagePath}`,
      name: img.title,
      description: img.alt,
      width: img.width,
      height: img.height,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGalleryJsonLd) }} />

      <InviteMakerApp initialEvent="wedding">
        <section className="border-t bg-gradient-to-b from-white to-purple-50/40">
          <div className="max-w-5xl mx-auto px-4 py-14 space-y-14">
            {/* Crawlable Visual Preview Gallery for Google Image Search */}
            <div>
              <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
                Free Indian Wedding &amp; Ceremony Invitation Card Designs
              </h2>
              <p className="text-sm text-muted-foreground text-center max-w-2xl mx-auto mb-8">
                Preview our 9:16 vertical WhatsApp wedding cards — click any design to customize couple names, date, venue, photo &amp; animation free.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
                {INVITE_PREVIEW_IMAGES.map((img) => (
                  <div key={img.id} className="bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden flex flex-col">
                    <Link
                      href={img.pagePath}
                      className="block bg-slate-100/70 p-2.5 sm:p-3 flex justify-center border-b border-gray-100"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        width={640}
                        height={1138}
                        loading="lazy"
                        decoding="async"
                        className="w-full max-w-[180px] h-auto rounded-lg shadow-sm hover:scale-[1.02] transition-transform"
                      />
                    </Link>
                    <div className="p-3 flex flex-col gap-2 flex-1 justify-between">
                      <h3 className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">{img.title}</h3>
                      <Link
                        href={img.ctaHref}
                        rel="nofollow"
                        className="inline-flex items-center justify-center rounded-lg text-xs font-semibold h-8 px-3 text-white gradient-primary hover:opacity-90"
                      >
                        Customize Free →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* How to Create a Free Wedding Card in 3 Steps */}
            <div>
              <h2 className="text-2xl font-bold text-center text-gray-900 mb-3">
                How to Create a Free Digital Wedding Card &amp; Animated WhatsApp Video
              </h2>
              <p className="text-sm text-muted-foreground text-center max-w-2xl mx-auto mb-8">
                Whether you need a traditional <strong>Hindu Vivah Nimantran</strong>, <strong>Marathi Lagna Patrika</strong>, <strong>Gujarati Kankotri</strong>, <strong>Muslim Nikah Invite</strong>, or trendy <strong>Save-the-Date / Haldi / Mehendi WhatsApp Video</strong> — design and download in 3 easy steps.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    step: '1',
                    title: 'Pick Your Ceremony Preset',
                    desc: 'Choose Wedding, Save the Date, Engagement, Roka, Haldi, or Mehendi. Switch ceremonies anytime — couple names and RSVP stay filled in.',
                  },
                  {
                    step: '2',
                    title: 'Customize Details, Frame & Motion',
                    desc: 'Edit couple names, venue, multi-event schedule, dress code, optional cropped photo, 5 SVG frames, 8 palettes, and 4 festive particle animations.',
                  },
                  {
                    step: '3',
                    title: 'Download Video, HD PNG or PDF',
                    desc: 'Export a 6-second 9:16 Animated WhatsApp Video, crisp 1080×1920 HD PNG, Print PDF, or formatted WhatsApp text — 100% free with zero watermark.',
                  },
                ].map((item) => (
                  <div key={item.step} className="bg-white rounded-xl border p-5 shadow-sm flex flex-col items-center text-center gap-2">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold gradient-primary shadow-md">
                      {item.step}
                    </div>
                    <h3 className="font-semibold text-base text-gray-900">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Dedicated Ceremony & Style SEO Pages Hub */}
            <div>
              <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">
                Free Digital Invites &amp; Wording Guides for Every Indian Wedding Event
              </h2>
              <p className="text-sm text-muted-foreground text-center max-w-2xl mx-auto mb-7">
                Pick a dedicated ceremony or style guide below for copy-paste English &amp; Hinglish WhatsApp wording, etiquette tips, and pre-styled cards.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    href: '/wedding-invitation-maker/animated-whatsapp-invite',
                    title: 'Animated WhatsApp Video Invites',
                    desc: '6-second 9:16 video invitations with floating petals, gold sparkles & marigold animations.',
                  },
                  {
                    href: '/wedding-invitation-maker/hindu-wedding-card',
                    title: 'Hindu Wedding Card / Vivah Patrika',
                    desc: 'Shri Ganeshay Namah, Royal Jharokha & Floral Mandala frames in English, Hindi, Marathi & Gujarati.',
                  },
                  {
                    href: '/wedding-invitation-maker/muslim-nikah-invitation',
                    title: 'Muslim Nikah & Walima Invites',
                    desc: 'Dedicated Islamic Arabesque Mihrab arch & geometric star cards in Emerald & Royal Navy.',
                  },
                  {
                    href: '/wedding-invitation-maker/save-the-date',
                    title: 'Save the Date Card Maker',
                    desc: 'Romantic Editorial Arch cards with cropped couple photo and gold sparkle video export.',
                  },
                  {
                    href: '/wedding-invitation-maker/engagement-invitation',
                    title: 'Engagement / Sagai Invites',
                    desc: 'Champagne rose templates with Ring Exchange & Gala Dinner schedule blocks.',
                  },
                  {
                    href: '/wedding-invitation-maker/roka-ceremony',
                    title: 'Roka Ceremony Card Maker',
                    desc: 'Auspicious saffron & gold invites for intimate family Roka, Shagun & Tilak celebrations.',
                  },
                  {
                    href: '/wedding-invitation-maker/haldi-ceremony',
                    title: 'Haldi Ceremony Card Maker',
                    desc: 'Vibrant yellow marigold themes with falling marigold animation & yellow dress code badge.',
                  },
                  {
                    href: '/wedding-invitation-maker/mehendi-ceremony',
                    title: 'Mehendi Ceremony Card Maker',
                    desc: 'Lush emerald green mandala frames with henna, folk music & green dress code blocks.',
                  },
                  {
                    href: '/wedding-invitation-maker/sangeet-cocktail-invite',
                    title: 'Sangeet & Cocktail Night Invites',
                    desc: 'Glamorous Midnight Velvet & Gold Sparkle invites for DJ nights & dance performances.',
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

            {/* Comparison Table */}
            <div className="bg-white rounded-2xl border p-5 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold mb-2 text-gray-900">
                Why Choose FreeShaadiBiodata Over Paid Wedding Card Apps?
              </h2>
              <p className="text-sm text-muted-foreground mb-5">
                Most digital wedding card websites let you design for free, then charge ₹199–₹999 to remove watermarks or unlock Animated Video downloads. Compare before you start:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b bg-purple-50/60">
                      <th className="py-3 px-4 font-semibold text-gray-900">Feature</th>
                      <th className="py-3 px-4 font-semibold text-purple-800">FreeShaadiBiodata</th>
                      <th className="py-3 px-4 font-semibold text-gray-600">Typical Invite Apps</th>
                      <th className="py-3 px-4 font-semibold text-gray-600">Freelance Video Designer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-xs sm:text-sm text-muted-foreground">
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-gray-800">Animated 9:16 WhatsApp Video</td>
                      <td className="py-2.5 px-4 text-green-700 font-semibold">✓ Free · Instant</td>
                      <td className="py-2.5 px-4">₹299–₹999 / watermark</td>
                      <td className="py-2.5 px-4">₹1,500+ · 2–3 days</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-gray-800">HD 1080×1920 PNG &amp; Print PDF</td>
                      <td className="py-2.5 px-4 text-green-700 font-semibold">✓ Always Free</td>
                      <td className="py-2.5 px-4">Paid HD unlock</td>
                      <td className="py-2.5 px-4">Extra revision fees</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-gray-800">No Login / No Phone OTP</td>
                      <td className="py-2.5 px-4 text-green-700 font-semibold">✓ Zero Signup</td>
                      <td className="py-2.5 px-4">Account &amp; phone required</td>
                      <td className="py-2.5 px-4">Manual WhatsApp back-and-forth</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-gray-800">Matching Suite (Roka/Haldi/Mehendi/Shaadi)</td>
                      <td className="py-2.5 px-4 text-green-700 font-semibold">✓ 1-Click Auto Carryover</td>
                      <td className="py-2.5 px-4">Pay per card</td>
                      <td className="py-2.5 px-4">Separate package charge</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Cross-link to 2027 Muhurat, Card Wording, State Rituals & Biodata Maker */}
            <div className="rounded-2xl border border-purple-200 bg-purple-50/70 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Plan Your 2027 Wedding Dates, Card Wording &amp; Rituals</h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Check all 96 Shubh Vivah Muhurat 2027 dates, copy ready-made Hindi/English/Marathi/Gujarati card matter, explore 17-state rituals, or create a free Marriage Biodata.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Link
                  href="/vivah-muhurat-2027"
                  className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 bg-white border border-amber-300 text-amber-900 hover:bg-amber-50 whitespace-nowrap"
                >
                  🪔 2027 Muhurat
                </Link>
                <Link
                  href="/wedding-invitation-wording"
                  className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 bg-white border border-purple-200 text-purple-800 hover:bg-purple-50 whitespace-nowrap"
                >
                  💌 Card Wording
                </Link>
                <Link
                  href="/indian-wedding-rituals"
                  className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 bg-white border border-purple-200 text-purple-800 hover:bg-purple-50 whitespace-nowrap"
                >
                  🇮🇳 State Rituals
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-lg text-xs sm:text-sm font-semibold h-10 px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Biodata Maker →
                </Link>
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
