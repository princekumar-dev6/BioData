import Link from 'next/link';

export const metadata = {
  title: 'Marriage Biodata Samples (Boy, Girl, Hindu, Muslim, Sikh)',
  description:
    'Browse ready-to-use Indian marriage biodata samples for boy, girl, software engineer, doctor, Hindu, Muslim, and Sikh profiles. Copy the About Me wording and create your own free PDF, Word (.docx) & PNG online.',
  keywords:
    'marriage biodata samples, biodata example for marriage, shaadi biodata sample for boy, marriage biodata example for girl, about me for marriage biodata, partner expectations for marriage biodata, marriage biodata sample pdf word, indian matrimonial biodata examples',
  alternates: {
    canonical: '/marriage-biodata-samples',
  },
  openGraph: {
    title: 'Marriage Biodata Samples & Copy-Paste Examples (2026)',
    description:
      'Filled marriage biodata examples for groom, bride, Hindu, Muslim, and Sikh communities plus About Me templates.',
    type: 'article',
    locale: 'en_IN',
    url: '/marriage-biodata-samples',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Indian Marriage Biodata Samples',
      },
    ],
  },
};

const SAMPLES = [
  {
    title: '1. Hindu Groom Sample (Software Engineer)',
    cta: '/?template=classic&theme=royal&header=ganesh',
    accent: '#1E3A5F',
    bg: '#F8FAFC',
    border: '#1E3A5F',
    header: '|| श्री गणेशाय नमः ||',
    name: 'Aarav Kulkarni',
    fields: [
      ['Date, Time & Place of Birth', '17 Apr 1996 · 09:10 AM · Pune, Maharashtra'],
      ['Height / Marital Status', '5\'10" · Never Married'],
      ['Religion / Caste / Gotra', 'Hindu · Deshastha Brahmin · Gargya · Marathi'],
      ['Rashi / Manglik', 'Meen (Pisces) · Non-Manglik'],
      ['Education', 'B.Tech (IIT Bombay), Computer Science'],
      ['Occupation & Income', 'Lead Software Engineer, Bengaluru · ₹28 LPA'],
      ['Family', 'Father: Retd. DGM (SBI) · Mother: Homemaker · 1 Elder Sister (Married, USA)'],
      ['About Me', 'Warm, grounded, and family-oriented. Enjoys long-distance cycling, reading history, and cooking on weekends.'],
      ['Contact', '+91 98XXX XXXXX (Father) · Kothrud, Pune'],
    ],
  },
  {
    title: '2. Hindu Bride Sample (Doctor / Working Professional)',
    cta: '/?template=elegant&theme=rose&header=ganesh',
    accent: '#831843',
    bg: '#FFF9FB',
    border: '#E8A0BF',
    header: '|| श्री गणेशाय नमः ||',
    name: 'Dr. Kavya Iyer',
    fields: [
      ['Date, Time & Place of Birth', '03 Sep 1998 · 02:30 PM · Chennai, Tamil Nadu'],
      ['Height / Marital Status', '5\'4" · Never Married'],
      ['Religion / Caste / Mother Tongue', 'Hindu · Iyer · Tamil'],
      ['Education', 'MBBS, MD (Dermatology), CMC Vellore'],
      ['Occupation', 'Consultant Dermatologist · Hyderabad'],
      ['Family', 'Father: Chief Architect · Mother: Carnatic Vocalist & Teacher · 1 Younger Brother (MBA)'],
      ['About Me', 'Cheerful, empathetic, and values both career growth and close family bonds. Loves Carnatic music, yoga, and travel.'],
      ['Partner Preferences', 'Well-educated, respectful, and progressive partner from a warm family background.'],
      ['Contact', '+91 94XXX XXXXX (Parents) · Adyar, Chennai'],
    ],
  },
  {
    title: '3. Muslim Nikah Biodata Sample (Boy / Girl)',
    cta: '/?template=elegant&theme=emerald&header=bismillah',
    accent: '#065F46',
    bg: '#F7FDFA',
    border: '#059669',
    header: 'Bismillah-ir-Rahman-ir-Rahim',
    name: 'Zoya Siddiqui',
    fields: [
      ['Date of Birth / Height', '12 Dec 1998 · 5\'5"'],
      ['Religion / Sect / Mother Tongue', 'Islam · Sunni · Urdu / Hindi'],
      ['Education', 'MBA (Finance), Jamia Millia Islamia, New Delhi'],
      ['Occupation', 'Financial Analyst, Gurugram'],
      ['Family', 'Father: Senior Civil Engineer · Mother: School Teacher · 1 Elder Brother (Married) · 1 Younger Sister'],
      ['About Me', 'Balances modern professional outlook with strong Islamic and family values. Enjoys calligraphy, baking, and reading.'],
      ['Contact', '+91 97XXX XXXXX (Father) · South Delhi'],
    ],
  },
  {
    title: '4. Sikh / Punjabi Marriage Biodata Sample',
    cta: '/?template=classic&theme=classic&header=ikonkar',
    accent: '#6B2D3A',
    bg: '#FDFBF7',
    border: '#C9A96E',
    header: 'ੴ ਸਤਿ ਨਾਮੁ',
    name: 'Harpreet Singh Gill',
    fields: [
      ['Date of Birth / Height', '25 Jan 1995 · 6\'0"'],
      ['Religion / Community / Language', 'Sikh · Jat Sikh · Punjabi'],
      ['Education', 'B.Com (Hons), Panjab University · PGDM'],
      ['Occupation', 'Director, Family Agro-Exports Business · Chandigarh'],
      ['Family', 'Father: Businessman · Mother: Homemaker · 1 Younger Brother (Architect, Unmarried)'],
      ['About Me', 'Outgoing, respectful, and deeply attached to family traditions. Loves fitness, cricket, and exploring Himachal.'],
      ['Contact', '+91 98XXX XXXXX (Parents) · Sector 18, Chandigarh'],
    ],
  },
];

const ABOUT_ME_EXAMPLES = [
  {
    label: 'For Working Groom',
    text: 'I am an easy-going, ambitious, and family-oriented person currently working in Bengaluru. Outside of work, I enjoy badminton, road trips, and trying new cuisines. Looking for a warm, understanding partner who values mutual respect and laughter.',
  },
  {
    label: 'For Working Bride',
    text: 'I am a cheerful and independent professional who believes in balancing career aspirations with warm family relationships. I love reading, classical music, and weekend coffee walks. Seeking a kind, communicative, and supportive life partner.',
  },
  {
    label: 'For Business Family Profile',
    text: 'Grounded in traditional values with a modern outlook, I manage our family business based in Jaipur. I value honesty, family togetherness, and active living. Looking for a caring, well-educated partner to build a joyful home together.',
  },
];

export default function MarriageBiodataSamplesPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.freeshaadibiodata.in' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Marriage Biodata Samples',
        item: 'https://www.freeshaadibiodata.in/marriage-biodata-samples',
      },
    ],
  };

  return (
    <div className="min-h-screen gradient-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center gradient-primary shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
            </div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg font-bold font-playfair gradient-text block leading-tight truncate">FreeShaadiBiodata</span>
              <p className="hidden sm:block text-[10px] text-muted-foreground leading-tight truncate">Free Marriage Biodata Creator</p>
            </div>
          </Link>
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <Link href="/templates" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              Templates
            </Link>
            <Link href="/wedding-invitation-maker" className="hidden sm:inline text-sm font-semibold text-purple-700 hover:underline">
              Wedding Invites
            </Link>
            <Link href="/how-to-create-marriage-biodata" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              How to Create
            </Link>
            <Link href="/biodata-kaise-banaye" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              Hindi Guide
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-medium h-9 px-3 sm:px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Create Yours Free →
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-5 flex items-center gap-2">
          <Link href="/" className="hover:text-purple-700 hover:underline">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">Marriage Biodata Samples</span>
        </nav>

        <article className="space-y-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-playfair mb-4 gradient-text">
              Indian Marriage Biodata Samples &amp; Ready-to-Use Examples
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Not sure how to phrase your details or write an &ldquo;About Me&rdquo; paragraph? Browse these realistic marriage biodata examples across communities and professions, then click any sample to open that exact theme in our free PDF builder.
            </p>
          </div>

          {/* Sample Cards */}
          <div className="space-y-8">
            {SAMPLES.map((sample) => (
              <section key={sample.title} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl font-bold text-gray-900">{sample.title}</h2>
                  <Link
                    href={sample.cta}
                    rel="nofollow"
                    className="text-xs sm:text-sm font-semibold text-purple-700 hover:underline"
                  >
                    Use This Style Free →
                  </Link>
                </div>
                <div
                  className="rounded-xl p-6 shadow-sm border-2"
                  style={{ backgroundColor: sample.bg, borderColor: sample.border }}
                >
                  <div className="text-center pb-3 mb-3 border-b" style={{ borderColor: `${sample.border}66` }}>
                    <p className="text-xs font-serif mb-1" style={{ color: sample.accent }}>{sample.header}</p>
                    <p className="text-xl font-bold font-playfair" style={{ color: sample.accent }}>{sample.name}</p>
                  </div>
                  <dl className="divide-y divide-gray-200/70 text-sm">
                    {sample.fields.map(([label, val]) => (
                      <div key={label} className="py-2 grid sm:grid-cols-3 gap-1 sm:gap-4">
                        <dt className="font-medium text-gray-600">{label}</dt>
                        <dd className="sm:col-span-2 text-gray-900">{val}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>
            ))}
          </div>

          {/* About Me Copy-Paste Templates */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-bold text-gray-900">
                Ready-to-Copy &ldquo;About Me&rdquo; Examples for Marriage Biodata
              </h2>
              <Link
                href="/marriage-biodata-about-me-examples"
                className="text-xs sm:text-sm font-semibold text-purple-700 hover:underline"
              >
                View All 14 Copy-Paste Examples →
              </Link>
            </div>
            <div className="grid gap-4">
              {ABOUT_ME_EXAMPLES.map((item) => (
                <div key={item.label} className="bg-white rounded-xl border p-5 shadow-sm">
                  <h3 className="text-sm font-bold text-purple-800 mb-1.5">{item.label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed italic">&ldquo;{item.text}&rdquo;</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <div className="rounded-2xl bg-purple-50/70 border border-purple-200 p-6 sm:p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Turn Your Details Into a Clean Biodata PDF
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              Pick a template, enter your details, add up to 4 photos, and download instantly — 100% free.
            </p>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md text-base font-semibold h-12 px-8 text-white gradient-primary hover:opacity-90 transition-opacity"
            >
              Create Your Free Biodata Now →
            </Link>
          </div>
        </article>
      </main>

      <footer className="border-t py-8 px-4 bg-white/70 mt-10">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-3">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-purple-700 hover:underline">Biodata Maker</Link>
            <Link href="/wedding-invitation-maker" className="font-semibold text-purple-700 hover:underline">Wedding &amp; WhatsApp Invites</Link>
            <Link href="/how-to-create-marriage-biodata" className="hover:text-purple-700 hover:underline">How to Create Guide</Link>
            <Link href="/biodata-kaise-banaye" className="hover:text-purple-700 hover:underline">Biodata Kaise Banaye (Hindi)</Link>
            <Link href="/marriage-biodata-format" className="hover:text-purple-700 hover:underline">Biodata Formats</Link>
            <Link href="/privacy-policy" className="hover:text-purple-700 hover:underline">Privacy Policy</Link>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            FreeShaadiBiodata &copy; {new Date().getFullYear()} | Free Shaadi Biodata &amp; Wedding Invitation Maker
          </p>
        </div>
      </footer>
    </div>
  );
}
