import Link from 'next/link';

export const metadata = {
  title: 'How to Create Free Bio Data for Marriage (2026 Guide)',
  description:
    'Learn how to create a free bio data for marriage step by step in 10 Indian languages. Complete checklist of personal, horoscope, education, career & family sections, photo crop & privacy tips, and free PDF, editable Word (.docx) & PNG maker.',
  keywords:
    'how to create free bio data, how to create marriage biodata, how to make biodata for marriage free, marriage biodata writing tips, shaadi biodata guide, marriage biodata format pdf word, biodata maker 10 indian languages, privacy mask biodata',
  alternates: {
    canonical: '/how-to-create-marriage-biodata',
  },
  openGraph: {
    title: 'How to Create Free Bio Data for Marriage Online (2026 Guide)',
    description:
      'Step-by-step guide on how to write and create a free marriage biodata PDF, editable Word (.docx) & PNG — includes checklist, photo tips, and mistakes to avoid.',
    type: 'article',
    locale: 'en_IN',
    url: '/how-to-create-marriage-biodata',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'How to Create Free Marriage Biodata Online',
      },
    ],
  },
};

const GUIDE_FAQS = [
  {
    q: 'How can I create a bio data for free on my phone?',
    a: 'Open FreeShaadiBiodata.in in Chrome or Safari on your phone, enter your details across the 5 tabs (Personal, Career, Family, About, Photos), pick from 10 Indian languages and 64+ designs, and tap Download PDF, Word (.docx), or PNG. No app download or login is needed.',
  },
  {
    q: 'What is the difference between a job resume and a marriage biodata?',
    a: 'A job resume focuses on technical projects, work history, and skills for recruiters. A marriage biodata introduces the person and their family to prospective matches — covering birth/horoscope details, height, brief education and career highlights, parents and siblings, hobbies, and recent photographs.',
  },
  {
    q: 'Should I put my full home address and personal phone number in a marriage biodata?',
    a: 'For initial sharing on WhatsApp or family groups, it is safer to enable our built-in Privacy Mask Mode or mention only your city and area (e.g., "Kothrud, Pune") and a parent\'s contact number. You can share full address details once both families connect.',
  },
  {
    q: 'How long should a marriage biodata be?',
    a: 'Keep all text details on 1 clean A4 page so families can scan it in 30 seconds. If you include 2 to 4 photographs, put them on a dedicated Page 2 gallery.',
  },
];

export default function HowToCreateMarriageBiodataPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.freeshaadibiodata.in' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'How to Create Free Marriage Biodata',
        item: 'https://www.freeshaadibiodata.in/how-to-create-marriage-biodata',
      },
    ],
  };

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Create Free Bio Data for Marriage Online',
    description:
      'Complete 5-step process to write, format, and download a free Indian marriage biodata PDF.',
    totalTime: 'PT5M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Gather Essential Personal, Horoscope & Family Details',
        text: 'Collect accurate Date, Time, and Place of Birth, height, qualification, job details, parents\' occupations, sibling marital status, and a contact phone number.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Open the Free Online Biodata Maker',
        text: 'Visit FreeShaadiBiodata.in — no account signup, OTP, or payment is required, and all information stays private inside your browser.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Fill Each Section Concisely',
        text: 'Enter Personal, Career, Family, and About/Contact details. Leave optional fields blank so they stay hidden, and add custom fields like Diet or Native Place if needed.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Select Template, Color Theme & Upload 1–4 Photos',
        text: 'Choose Classic or Elegant layout, select your community header blessing and color palette, and upload well-lit recent solo photos.',
      },
      {
        '@type': 'HowToStep',
        position: 5,
        name: 'Proofread Preview & Download Watermark-Free PDF',
        text: 'Verify spellings, dates, and phone numbers in the live preview, then download the print-ready A4 PDF to share via WhatsApp or email.',
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GUIDE_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="min-h-screen gradient-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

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
            <Link href="/marriage-biodata-samples" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              Samples
            </Link>
            <Link href="/biodata-kaise-banaye" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              Hindi Guide
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-medium h-9 px-3 sm:px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Create Free Biodata →
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-5 flex items-center gap-2">
          <Link href="/" className="hover:text-purple-700 hover:underline">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">How to Create Free Marriage Biodata</span>
        </nav>

        <article className="space-y-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-purple-700 mb-2">
              Complete 2026 Guide
            </p>
            <h1 className="text-3xl md:text-4xl font-bold font-playfair mb-4 gradient-text">
              How to Create Free Bio Data for Marriage Online (Step-by-Step)
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Creating a marriage biodata does not require graphic designers, MS Word formatting struggles, or paid apps that lock downloads behind a watermark. In this step-by-step guide, you will learn exactly what information to write, how to choose the right photos, what mistakes to avoid, and how to download a clean, print-ready biodata PDF for free in under 3 minutes.
            </p>
          </div>

          {/* Quick Jump / CTA */}
          <div className="rounded-xl border border-purple-200 bg-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Want to create yours right now?</h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                Use our free browser-only maker — no signup, no watermark, instant A4 PDF download.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md text-sm font-semibold h-11 px-6 text-white gradient-primary hover:opacity-90 transition-opacity shrink-0"
            >
              Open Free Biodata Maker →
            </Link>
          </div>

          {/* 5 Step Walkthrough */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">
              5 Simple Steps to Make a Marriage Biodata Free Online
            </h2>
            <div className="space-y-4">
              {[
                {
                  num: 'Step 1',
                  title: 'Write Down Your Core Details First',
                  body: 'Before opening any template, keep accurate details handy: Date of Birth, exact Time & Place of Birth (if your family matches horoscopes), Height, Degrees & College, Current Role & Company, Parents\' names and occupations, Siblings\' marital status, and the preferred contact number.',
                },
                {
                  num: 'Step 2',
                  title: 'Choose a Clean, Mobile-Friendly Online Builder',
                  body: 'Avoid editing raw MS Word templates that break alignment on phones. With FreeShaadiBiodata, you fill simple tabs and watch a properly proportioned A4 page update live. Because everything runs locally in your browser, your phone number and family photos are never uploaded to any third-party server.',
                },
                {
                  num: 'Step 3',
                  title: 'Fill the 4 Core Sections (Skip Optional Fields)',
                  body: 'Complete Personal & Horoscope, Education & Career, Family Background, and About/Contact. Every field is optional — if you don\'t want to mention Weight, Complexion, Gotra, or Annual Income, simply leave them blank and they disappear cleanly from the PDF.',
                },
                {
                  num: 'Step 4',
                  title: 'Pick Your Theme, Header Blessing & Upload 1–4 Photos',
                  body: 'Choose Classic or Elegant layout, select a community header (Shri Ganeshay Namah, Om, Bismillah, Ik Onkar, With God\'s Grace, or None), and upload up to 4 recent photos. Photos are arranged neatly on Page 2 so Page 1 remains crisp and uncluttered.',
                },
                {
                  num: 'Step 5',
                  title: 'Proofread and Download Your Free PDF',
                  body: 'Check every spelling, birth year, and phone digit in the Live Preview. Click Download PDF to save a crisp A4 file ready for WhatsApp Document sharing, email, matrimonial portals, or ₹10–₹15 color printing.',
                },
              ].map((s) => (
                <div key={s.num} className="bg-white rounded-xl border p-5 shadow-sm">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full mb-2">
                    {s.num}
                  </span>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1.5">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Complete Section Checklist */}
          <section className="bg-white rounded-2xl border p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-2xl font-bold text-gray-900">
              Complete Checklist: What to Write in Each Section
            </h2>
            <div className="grid sm:grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="font-bold text-purple-900 mb-2">Personal &amp; Horoscope Details</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                  <li>Full Name &amp; Gender</li>
                  <li>Date of Birth, Time of Birth, Place of Birth</li>
                  <li>Height (e.g., 5&apos;8&quot;) &amp; Marital Status</li>
                  <li>Religion, Caste, Sub-Caste &amp; Mother Tongue</li>
                  <li>Gotra, Rashi, Nakshatra &amp; Manglik (optional)</li>
                  <li>Dietary habit (Vegetarian / Non-Veg) via Custom Field</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-purple-900 mb-2">Education &amp; Professional Details</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                  <li>Highest Degree &amp; Specialization (e.g., B.Tech CSE, MBA)</li>
                  <li>College or University Name</li>
                  <li>Occupation / Job Title or Business Description</li>
                  <li>Company / Organization Name &amp; Work City</li>
                  <li>Work Experience &amp; Annual Income Range (optional)</li>
                  <li>Specific Hobbies (e.g., Trekking, Baking, Badminton)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-purple-900 mb-2">Family Background</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                  <li>Father&apos;s Name &amp; Occupation (or Retired post)</li>
                  <li>Mother&apos;s Name &amp; Occupation (Homemaker / Profession)</li>
                  <li>Brothers &amp; Sisters (mention married/unmarried status)</li>
                  <li>Family Type (Joint or Nuclear)</li>
                  <li>Native Place / Maternal Uncle (Mama) via Custom Fields</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-purple-900 mb-2">About Me, Preferences &amp; Contact</h3>
                <ul className="list-disc pl-5 space-y-1.5 text-muted-foreground">
                  <li>2–3 warm lines describing personality &amp; values</li>
                  <li>Brief, respectful Partner Preferences (optional)</li>
                  <li>Parent&apos;s or personal Contact Number</li>
                  <li>Email Address (optional)</li>
                  <li>Area + City (skip full house number/PIN for privacy)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Common Mistakes */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">
              7 Common Marriage Biodata Mistakes to Avoid
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                ['Making it 3–4 pages long', 'Most relatives scan a biodata on WhatsApp in 30 seconds. Stick to 1 page of details plus 1 photo page.'],
                ['Sharing unformatted Word files on WhatsApp', 'Download editable Word (.docx) if you want offline tweaks, but always share the locked PDF on WhatsApp so fonts and margins never break on smartphones.'],
                ['Using group photos or heavy filters', 'Use 1–3 clear, natural-light solo photos (one traditional, one formal/smart-casual). Skip sunglasses and cropped party pics.'],
                ['Writing generic hobbies', 'Replace "music, movies, travelling" with real interests like "playing badminton, South Indian cooking, weekend trekking".'],
                ['Exaggerating salary or height', 'Honest, accurate numbers build long-term trust and prevent awkwardness when families meet.'],
                ['Sharing full residential address publicly', 'Write neighborhood + city (e.g., "Indiranagar, Bengaluru") or enable our Privacy Mask Mode instead of exposing your full street address and PIN code.'],
                ['Uploading personal data to shady apps', 'Many free sites store your phone number and photos on their servers to sell leads. Prefer a browser-only tool.'],
              ].map(([mistake, fix]) => (
                <div key={mistake} className="bg-white rounded-xl border p-4 shadow-sm">
                  <h3 className="font-semibold text-sm text-red-700 mb-1">✕ {mistake}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{fix}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {GUIDE_FAQS.map((faq) => (
                <div key={faq.q} className="bg-white rounded-xl border p-5">
                  <h3 className="font-semibold text-gray-900 mb-1.5">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Links + CTA */}
          <section className="rounded-2xl bg-purple-50/70 border border-purple-200 p-6 sm:p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Create Your Free Marriage Biodata PDF Now
            </h2>
            <p className="text-sm text-muted-foreground max-w-xl mx-auto mb-5">
              Start filling in your details with instant live preview and download a clean, watermark-free PDF, Word (.docx) or PNG in 2 minutes.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-md text-sm font-semibold h-11 px-6 text-white gradient-primary hover:opacity-90 transition-opacity"
              >
                Start Creating Biodata Free →
              </Link>
              <Link
                href="/marriage-biodata-samples"
                className="inline-flex items-center justify-center rounded-md text-sm font-semibold h-11 px-6 bg-white border border-purple-200 text-purple-700 hover:bg-purple-50 transition-colors"
              >
                Browse Biodata Samples
              </Link>
            </div>
          </section>
        </article>
      </main>

      <footer className="border-t py-8 px-4 bg-white/70 mt-10">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-3">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-purple-700 hover:underline">Biodata Maker</Link>
            <Link href="/wedding-invitation-maker" className="font-semibold text-purple-700 hover:underline">Wedding &amp; WhatsApp Invites</Link>
            <Link href="/biodata-kaise-banaye" className="hover:text-purple-700 hover:underline">Biodata Kaise Banaye (Hindi)</Link>
            <Link href="/marriage-biodata-samples" className="hover:text-purple-700 hover:underline">Biodata Samples</Link>
            <Link href="/marriage-biodata-format" className="hover:text-purple-700 hover:underline">Marriage Biodata Format</Link>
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
