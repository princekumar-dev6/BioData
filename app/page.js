import BiodataApp from '@/components/BiodataApp';
import Link from 'next/link';

export const metadata = {
  title: 'Free Shaadi Biodata Maker Online | Create Marriage Biodata PDF Free',
  description:
    'Learn how to create a free marriage biodata online in 2 minutes. Fill personal, horoscope, education, career & family details, upload up to 4 photos, and download a print-ready PDF with no signup or watermark.',
  alternates: {
    canonical: '/',
  },
};

const HOME_FAQS = [
  {
    q: 'How can I create a free bio data for marriage online?',
    a: 'Enter your personal, horoscope, education, career, family, and contact details in the form above, pick a template and color theme, optionally upload up to 4 photos, and click Download PDF. No registration or payment is required.',
  },
  {
    q: 'Is FreeShaadiBiodata really 100% free with no watermark?',
    a: 'Yes — FreeShaadiBiodata is completely free forever. There are no hidden charges, no watermarks on your PDF, and no signup required. You can edit and download unlimited biodata PDFs.',
  },
  {
    q: 'Is my personal information and photo data safe?',
    a: 'Yes. Your details and photos never leave your browser. We do not use a backend database or store your personal biodata on any server — everything is generated locally on your device.',
  },
  {
    q: 'What details should I include in a marriage biodata?',
    a: 'An ideal Indian marriage biodata includes Personal Details (name, date/time/place of birth, height, religion, caste, gotra, rashi, manglik), Education & Career (degree, occupation, company, income, work city), Family Background (parents and siblings), Hobbies, Partner Preferences, Contact Information, and 1 to 4 recent photos.',
  },
  {
    q: 'Does it work for Hindu, Muslim, Sikh, Christian, and Jain communities?',
    a: 'Yes. You can switch the top header blessing between Shri Ganeshay Namah, Om, Bismillah, Ik Onkar, With God\'s Grace, or None, and customize or leave out any optional field such as Gotra, Rashi, or Manglik.',
  },
  {
    q: 'Can I share my downloaded biodata PDF on WhatsApp?',
    a: 'Yes. The downloaded A4 PDF is formatted for crisp viewing on mobile screens, WhatsApp document sharing, email attachments, matrimonial portals (Shaadi.com, Jeevansathi, BharatMatrimony), and A4 color printing.',
  },
];

export default function Home() {
  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FreeShaadiBiodata',
    description:
      'Free online shaadi biodata maker to create Indian marriage biodata PDFs with modern templates, horoscope fields, photo gallery, and instant watermark-free download.',
    url: 'https://www.freeshaadibiodata.in',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  };

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Create a Free Marriage Biodata Online',
    description:
      'Step-by-step guide to creating and downloading a free marriage biodata PDF online without signup or watermarks.',
    totalTime: 'PT3M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Fill Personal, Horoscope, Career & Family Details',
        text: 'Enter your name, date and time of birth, height, education, occupation, family details, and contact information in the guided tabs. Leave any optional field blank.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Choose a Template, Color Theme & Header Blessing',
        text: 'Select Classic or Elegant layout, pick from 6 color themes, choose your community header blessing, and watch the live preview update instantly.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Upload Photos & Download Free PDF',
        text: 'Optionally add up to 4 clear photos for Page 2, then click Download PDF to save your print-ready, watermark-free marriage biodata.',
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <BiodataApp>
        {/* Server-rendered informational SEO content inside <main>, above <footer> */}
        <section className="border-t bg-gradient-to-b from-white to-purple-50/40">
          <div className="max-w-5xl mx-auto px-4 py-14 space-y-14">

            {/* How to Create Free Biodata */}
            <div>
              <h2 className="text-2xl font-bold text-center mb-3 text-gray-900">
                How to Create a Free Marriage Biodata in 3 Easy Steps
              </h2>
              <p className="text-sm text-muted-foreground text-center max-w-2xl mx-auto mb-8">
                Wondering how to create free bio data for marriage without Word formatting headaches or paid apps? Follow these three quick steps to make a clean PDF right in your browser.
              </p>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    step: '1',
                    title: 'Fill Your Details',
                    desc: 'Enter personal, horoscope (DOB, time, rashi, gotra, manglik), education, career, and family details. Every field is optional.',
                  },
                  {
                    step: '2',
                    title: 'Customize & Live Preview',
                    desc: 'Pick Classic or Elegant layout, choose from 6 color themes and community header blessings, and upload up to 4 photos.',
                  },
                  {
                    step: '3',
                    title: 'Download Free PDF',
                    desc: 'Click Download PDF to save a crisp A4 biodata — zero watermark, no signup, ready for WhatsApp sharing or printing.',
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

            {/* What to Include in a Marriage Biodata */}
            <div className="bg-white rounded-2xl border p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold mb-3 text-gray-900">
                What Should Be Included in an Indian Marriage Biodata?
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                A marriage biodata (also called a <em>shaadi biodata</em> or <em>vivah parichay patra</em>) is the first introduction shared between prospective families on WhatsApp or matrimonial portals. Keeping it structured into clear sections on 1–2 pages makes it easy for parents and elders to read:
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="rounded-lg bg-purple-50/50 border border-purple-100 p-4">
                  <h3 className="font-semibold text-purple-900 mb-1.5">1. Personal &amp; Horoscope</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Full name, date/time/place of birth, height, marital status, mother tongue, religion, caste, gotra, rashi, nakshatra, and manglik status.
                  </p>
                </div>
                <div className="rounded-lg bg-purple-50/50 border border-purple-100 p-4">
                  <h3 className="font-semibold text-purple-900 mb-1.5">2. Education &amp; Career</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Highest qualification, university/college, current designation, company or business name, work city, experience, and optional annual income.
                  </p>
                </div>
                <div className="rounded-lg bg-purple-50/50 border border-purple-100 p-4">
                  <h3 className="font-semibold text-purple-900 mb-1.5">3. Family Background</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Father&apos;s and mother&apos;s names and occupations, number of brothers and sisters (with marital status), and joint or nuclear family type.
                  </p>
                </div>
                <div className="rounded-lg bg-purple-50/50 border border-purple-100 p-4">
                  <h3 className="font-semibold text-purple-900 mb-1.5">4. Contact &amp; Photos</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Parent or personal phone number, city/locality (skip full PIN for privacy), brief About Me, partner expectations, and 1–4 well-lit recent photos.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3 text-sm">
                <Link
                  href="/how-to-create-marriage-biodata"
                  className="font-semibold text-purple-700 hover:underline"
                >
                  Read Complete Step-by-Step Guide →
                </Link>
                <span className="text-gray-300">|</span>
                <Link
                  href="/marriage-biodata-samples"
                  className="font-semibold text-purple-700 hover:underline"
                >
                  View Copy-Paste Biodata Samples →
                </Link>
                <span className="text-gray-300">|</span>
                <Link
                  href="/biodata-kaise-banaye"
                  className="font-semibold text-purple-700 hover:underline"
                >
                  शादी का बायोडाटा कैसे बनाएं (Hindi Guide) →
                </Link>
              </div>
            </div>

            {/* Why FreeShaadiBiodata + Guides */}
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <h2 className="text-xl font-bold mb-4 text-gray-900">Why Choose FreeShaadiBiodata?</h2>
                <div className="space-y-3">
                  {[
                    '100% free forever — no hidden charges, subscriptions, or watermarks',
                    'No signup or phone OTP required — start creating immediately',
                    'Privacy first — your personal details and photos never leave your browser',
                    'Horoscope & community fields included — Gotra, Rashi, Nakshatra, Manglik & custom fields',
                    'Works for all communities — customizable header blessings for Hindu, Muslim, Sikh & Christian families',
                    'Dedicated 2nd-page photo gallery with up to 4 high-resolution photos',
                  ].map((text) => (
                    <div key={text} className="flex items-start gap-2.5">
                      <span className="text-purple-600 font-bold text-xs mt-1">✓</span>
                      <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border p-6 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-gray-900">Helpful Guides &amp; Resources</h2>
                <div className="space-y-3">
                  <Link
                    href="/how-to-create-marriage-biodata"
                    className="block p-3 rounded-lg border border-purple-100 hover:border-purple-300 hover:bg-purple-50/40 transition-colors"
                  >
                    <h3 className="text-sm font-semibold text-purple-800">How to Create a Marriage Biodata (2026 Guide)</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Complete checklist, section-by-section writing tips, photo advice, and common mistakes to avoid.
                    </p>
                  </Link>
                  <Link
                    href="/biodata-kaise-banaye"
                    className="block p-3 rounded-lg border border-purple-100 hover:border-purple-300 hover:bg-purple-50/40 transition-colors"
                  >
                    <h3 className="text-sm font-semibold text-purple-800">Shaadi Ka Biodata Kaise Banaye (Hindi / Hinglish)</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Mobile se 2 minute mein free shaadi biodata PDF banane ka aasan tarika aur tips.
                    </p>
                  </Link>
                  <Link
                    href="/marriage-biodata-samples"
                    className="block p-3 rounded-lg border border-purple-100 hover:border-purple-300 hover:bg-purple-50/40 transition-colors"
                  >
                    <h3 className="text-sm font-semibold text-purple-800">Ready-to-Use Marriage Biodata Samples</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Filled examples for boy (groom), girl (bride), software engineer, doctor, and business profiles.
                    </p>
                  </Link>
                </div>
              </div>
            </div>

            {/* Formats + FAQ */}
            <div className="grid md:grid-cols-5 gap-8">
              <div className="md:col-span-2">
                <h2 className="text-lg font-bold mb-4 text-gray-900">Popular Biodata Formats</h2>
                <nav aria-label="Biodata Format Pages" className="grid grid-cols-1 gap-2">
                  {[
                    { href: '/marriage-biodata-format', label: 'Marriage Biodata Format (PDF)' },
                    { href: '/hindu-biodata-format', label: 'Hindu Marriage Biodata Format' },
                    { href: '/biodata-for-boy', label: 'Marriage Biodata for Boy (Groom)' },
                    { href: '/biodata-for-girl', label: 'Marriage Biodata for Girl (Bride)' },
                    { href: '/simple-biodata-format', label: 'Simple & Clean Biodata Format' },
                    { href: '/modern-biodata-design', label: 'Modern Biodata Design Templates' },
                    { href: '/marathi-biodata-format', label: 'Marathi Marriage Biodata Format' },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-purple-700 hover:underline transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="md:col-span-3">
                <h2 className="text-lg font-bold mb-4 text-gray-900">Frequently Asked Questions</h2>
                <div className="space-y-2.5">
                  {HOME_FAQS.map((faq) => (
                    <details
                      key={faq.q}
                      className="group border border-gray-200 bg-white rounded-lg px-4 py-3"
                    >
                      <summary className="text-sm font-medium cursor-pointer hover:text-purple-700 transition-colors list-none flex items-center gap-2 text-gray-900">
                        <span className="text-purple-500 text-xs group-open:rotate-90 transition-transform">▶</span>
                        {faq.q}
                      </summary>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-2 ml-5 leading-relaxed">
                        {faq.a}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>
      </BiodataApp>
    </>
  );
}
