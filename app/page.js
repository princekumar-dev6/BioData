import BiodataApp from '@/components/BiodataApp';
import Link from 'next/link';

export const metadata = {
  title: 'Free Marriage Biodata Maker Online | PDF, Word & PNG Download',
  description:
    'Create a free marriage biodata online in 2 minutes. 64+ Indian shaadi biodata designs in 10 Indian languages (English, Hindi, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Punjabi & Malayalam) with photo crop, smart bio writer, privacy mask, instant PDF, editable Word (.docx) & PNG — plus free Animated WhatsApp Wedding & Ceremony Invites.',
  keywords:
    'free marriage biodata maker, how to create free bio data, marriage biodata format pdf, marriage biodata format in word docx, shaadi biodata maker online, indian matrimonial biodata maker, marriage biodata in hindi marathi gujarati bengali tamil telugu kannada punjabi malayalam, free wedding invitation card maker, animated whatsapp wedding invite free, save the date roka haldi mehendi card maker',
  alternates: {
    canonical: '/',
  },
};

const HOME_FAQS = [
  {
    q: 'How can I create a free marriage biodata online in PDF and Word format?',
    a: 'Fill in your personal, horoscope, education, career, family, and contact details in the form above (or click Load Groom/Bride Sample), pick your language, template, and color theme, crop and add up to 4 photos, and click Download PDF, Word (.docx), or PNG Image. Zero signup, zero watermark.',
  },
  {
    q: 'Which Indian languages are supported in the Marriage Biodata Maker?',
    a: 'All 10 major Indian languages are built in: English, हिंदी (Hindi), मराठी (Marathi), ગુજરાતી (Gujarati), বাংলা (Bengali), தமிழ் (Tamil), తెలుగు (Telugu), ಕನ್ನಡ (Kannada), ਪੰਜਾਬੀ (Punjabi), and മലയാളം (Malayalam) — working cleanly across PDF, editable Word (.docx), and PNG exports.',
  },
  {
    q: 'Can I hide my phone number and address before sharing in WhatsApp groups?',
    a: 'Yes! Enable Privacy Mask Mode in the About tab or preview header to replace your phone, email, and address with "Available on request" without deleting your saved details. Turn it off anytime to export a direct family copy.',
  },
  {
    q: 'Is my personal information, family phone number, and photo data safe?',
    a: '100% safe. Unlike apps that require phone OTP and upload your photos to cloud servers, FreeShaadiBiodata runs entirely inside your browser. You can also save a portable .json draft backup on your own device to edit later.',
  },
  {
    q: 'Does this marriage biodata maker work for Hindu, Muslim, Sikh, Christian, and Jain families?',
    a: 'Yes. Pick from 8 layouts including Royal Jharokha, Floral Mandala, Islamic Arabesque, and South Indian Temple Gold SVG frames, switch headers between Shri Ganeshay Namah, Om, Bismillah, Ik Onkar, Namokar (Jain), or With God\'s Grace, and leave any optional field blank.',
  },
  {
    q: 'Can I download an editable Microsoft Word (.docx) file as well as PDF and PNG?',
    a: 'Yes! Click Word (.docx) to generate a formatted, fully editable Word document right in your browser, or download a compact A4 PDF or HD PNG image for instant WhatsApp sharing and printing.',
  },
  {
    q: 'Can I also make free Wedding, Save-the-Date, Roka, Haldi, Mehendi & Animated WhatsApp Invites here?',
    a: 'Yes! Open our dedicated Wedding Invite Studio (/wedding-invitation-maker) to create 9:16 vertical digital cards and 6-second Animated WhatsApp Video Invites with floating petals, gold sparkles, or falling marigolds — 100% free with zero watermark.',
  },
];

export default function Home() {
  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'FreeShaadiBiodata — Free Marriage Biodata & Wedding Invite Maker',
    description:
      'Free online Indian marriage biodata maker in 10 Indian languages (8 layouts including Jharokha, Mandala, Arabesque & Temple SVG frames, 8 color themes, photo crop, privacy mask, PDF, Word .docx & PNG) plus a separate Wedding & Animated WhatsApp Invitation Card Studio.',
    url: 'https://www.freeshaadibiodata.in',
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    inLanguage: ['en-IN', 'hi-IN', 'mr-IN', 'gu-IN', 'bn-IN', 'ta-IN', 'te-IN', 'kn-IN', 'pa-IN', 'ml-IN'],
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
    name: 'How to Create a Free Marriage Biodata Online (PDF, Word & PNG)',
    description:
      'Step-by-step instructions to create and download a free Indian marriage biodata PDF, editable Word (.docx), or PNG image in 2 minutes without signup or watermarks.',
    totalTime: 'PT3M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Enter Personal, Horoscope, Career & Family Details',
        text: 'Fill in your name, DOB (age auto-calculates), time & place of birth, height, diet, education, job/business, family background, and contact info. Leave optional fields blank.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Choose from 10 Indian Languages, 8 Templates & 8 Themes',
        text: 'Select English, Hindi, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Punjabi, or Malayalam, pick a Classic, Elegant, Royal Sidebar, Shubh Vivah, Jharokha, Floral Mandala, Arabesque, or Temple Gold frame, and select your community header.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Crop Photos & Download Watermark-Free PDF, Word or PNG',
        text: 'Upload and crop up to 4 photos (Photo #1 appears on Page 1 with customizable frame + Page 2 gallery), optionally toggle Privacy Mask Mode, and click Download PDF, Word (.docx), or PNG Image.',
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

            {/* Separate Section Showcase: Wedding, Save-the-Date, Roka, Haldi, Mehendi & Animated WhatsApp Invites */}
            <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/90 via-rose-50/60 to-purple-50/80 p-5 sm:p-8 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div className="space-y-1.5 max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
                    ✨ New Separate Studio · 100% Free &amp; Zero Watermark
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold font-playfair text-gray-900">
                    Free Digital Wedding, Ceremony &amp; Animated WhatsApp Invite Maker
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Match fixed? Switch to our dedicated Invitation Studio to design 9:16 vertical WhatsApp cards and 6-second <strong>Animated WhatsApp Video Invites</strong> with floating petals, gold sparkles, or falling marigolds — plus HD 1080×1920 PNG &amp; Print PDF.
                  </p>
                </div>
                <Link
                  href="/wedding-invitation-maker"
                  className="inline-flex items-center justify-center rounded-lg text-sm font-semibold h-11 px-5 text-white gradient-primary shadow-md hover:opacity-90 transition-opacity flex-shrink-0"
                >
                  Open Wedding Invite Studio →
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {[
                  { href: '/wedding-invitation-maker/animated-whatsapp-invite', label: 'Animated Video', sub: '6-sec 9:16 WhatsApp' },
                  { href: '/wedding-invitation-maker/hindu-wedding-card', label: 'Hindu Shaadi Card', sub: 'Vivah & Lagna Patrika' },
                  { href: '/wedding-invitation-maker/muslim-nikah-invitation', label: 'Muslim Nikah Card', sub: 'Arabesque & Walima' },
                  { href: '/wedding-invitation-maker/save-the-date', label: 'Save the Date', sub: 'Photo Arch + Video' },
                  { href: '/wedding-invitation-maker/engagement-invitation', label: 'Engagement / Sagai', sub: 'Ring Ceremony' },
                  { href: '/wedding-invitation-maker/roka-ceremony', label: 'Roka Ceremony', sub: 'Shagun & Tilak' },
                  { href: '/wedding-invitation-maker/haldi-ceremony', label: 'Haldi Ceremony', sub: 'Marigold Animation' },
                  { href: '/wedding-invitation-maker/mehendi-ceremony', label: 'Mehendi Card', sub: 'Emerald & Henna' },
                  { href: '/wedding-invitation-maker/sangeet-cocktail-invite', label: 'Sangeet & Cocktail', sub: 'Midnight Velvet' },
                  { href: '/wedding-invitation-maker', label: 'All Wedding Cards', sub: 'Open Full Studio' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl bg-white/95 border border-purple-100 p-3 hover:border-purple-300 hover:shadow-sm transition-all"
                  >
                    <p className="text-xs sm:text-sm font-bold text-purple-900">{item.label} →</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">{item.sub}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Cultural Atlas Showcase: Indian Wedding Rituals by State */}
            <div className="rounded-2xl border border-purple-100 bg-white p-5 sm:p-8 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
                <div className="space-y-1 max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-purple-100 text-purple-800">
                    🇮🇳 Cultural Atlas · 17 Indian States
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold font-playfair text-gray-900">
                    Explore Indian Wedding Rituals by State
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Discover authentic Pre-Wedding, Wedding Day, and Post-Wedding rituals, attire, and feasts across India — plus compare any two states side-by-side for inter-state fusion weddings.
                  </p>
                </div>
                <Link
                  href="/indian-wedding-rituals"
                  className="inline-flex items-center justify-center rounded-lg text-sm font-semibold h-10 px-5 bg-purple-50 text-purple-800 border border-purple-200 hover:bg-purple-100 transition-colors flex-shrink-0"
                >
                  Explore All 17 States →
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { href: '/indian-wedding-rituals/maharashtra', label: '🪔 Maharashtra (Antarpat)' },
                  { href: '/indian-wedding-rituals/punjab', label: '🥁 Punjab (Anand Karaj)' },
                  { href: '/indian-wedding-rituals/gujarat', label: '💃 Gujarat (Mangal Phera)' },
                  { href: '/indian-wedding-rituals/rajasthan', label: '🏰 Rajasthan (Toran)' },
                  { href: '/indian-wedding-rituals/west-bengal', label: '🐚 West Bengal (Shubho Drishti)' },
                  { href: '/indian-wedding-rituals/tamil-nadu', label: '🌺 Tamil Nadu (Kashi Yatra)' },
                  { href: '/indian-wedding-rituals/kerala', label: '🥥 Kerala (Thalikettu & Sadya)' },
                  { href: '/indian-wedding-rituals/andhra-telangana', label: '✨ Andhra & Telangana (Jeelakarra Bellam)' },
                  { href: '/indian-wedding-rituals/karnataka', label: '🪷 Karnataka (Dhare Herdu)' },
                  { href: '/indian-wedding-rituals/jammu-kashmir', label: '🏔️ Kashmir (Posh Puza)' },
                  { href: '/indian-wedding-rituals/assam', label: '🎋 Assam (Biya & Pani Tola)' },
                  { href: '/indian-wedding-rituals/odisha', label: '🛕 Odisha (Bahaghara)' },
                  { href: '/indian-wedding-rituals/bihar', label: '🎨 Bihar (Kohbar)' },
                  { href: '/indian-wedding-rituals/uttar-pradesh', label: '🪔 Uttar Pradesh (Dwar Puja)' },
                  { href: '/indian-wedding-rituals/goa', label: '🌴 Goa (Ros & Chuddo)' },
                  { href: '/indian-wedding-rituals/himachal-uttarakhand', label: '⛰️ Himachal & Uttarakhand (Dham)' },
                  { href: '/indian-wedding-rituals/manipur', label: '🌸 Manipur (Luhongba)' },
                ].map((pill) => (
                  <Link
                    key={pill.href}
                    href={pill.href}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-purple-50/60 border border-purple-100 text-gray-800 hover:border-purple-300 hover:text-purple-800 hover:bg-purple-50 transition-colors"
                  >
                    {pill.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* How to Create Marriage Biodata */}
            <div>
              <h2 className="text-2xl font-bold text-center mb-3 text-gray-900">
                How to Create a Free Marriage Biodata in 3 Simple Steps
              </h2>
              <p className="text-sm text-muted-foreground text-center max-w-2xl mx-auto mb-8">
                Whether you call it a <strong>marriage biodata</strong>, <strong>shaadi biodata</strong>, <strong>wedding biodata</strong>, or <strong>vivah parichay patra</strong> — create a crisp, print-ready profile for arranged marriage in minutes without MS Word formatting headaches.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    step: '1',
                    title: 'Fill Details or Load a Sample',
                    desc: 'Enter personal, horoscope (DOB, time, gotra, rashi, nakshatra, manglik), diet, career, family & native place info. Blank fields hide automatically.',
                  },
                  {
                    step: '2',
                    title: 'Pick Language, Design & Photo',
                    desc: 'Choose from 10 Indian languages, switch across 8 layouts × 8 wedding color themes (64+ designs including Jharokha, Mandala, Arabesque & Temple SVG frames), and crop up to 4 photos.',
                  },
                  {
                    step: '3',
                    title: 'Download Free PDF, Word or PNG',
                    desc: 'Save a compact WhatsApp-ready A4 PDF, editable Microsoft Word (.docx), or HD PNG image, or print directly — 100% free forever with zero watermark and zero signup.',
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
            <div className="bg-white rounded-2xl border p-5 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold mb-3 text-gray-900">
                What Should Be Included in an Indian Marriage Biodata?
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                A marriage biodata acts as your family&apos;s first introduction on WhatsApp, relatives&apos; networks, and matrimonial sites like Shaadi.com, Jeevansathi, and BharatMatrimony. Organizing it into 4 crisp sections helps prospective families review your profile effortlessly:
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div className="rounded-lg bg-purple-50/50 border border-purple-100 p-4">
                  <h3 className="font-semibold text-purple-900 mb-1.5">1. Personal &amp; Horoscope</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Full name, date/time/place of birth, age, height, diet, marital status, mother tongue, religion, caste, gotra, rashi, nakshatra &amp; manglik status.
                  </p>
                </div>
                <div className="rounded-lg bg-purple-50/50 border border-purple-100 p-4">
                  <h3 className="font-semibold text-purple-900 mb-1.5">2. Education &amp; Career</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Highest degree, college/university, designation, company or family business, work city, experience, optional annual income, and hobbies.
                  </p>
                </div>
                <div className="rounded-lg bg-purple-50/50 border border-purple-100 p-4">
                  <h3 className="font-semibold text-purple-900 mb-1.5">3. Family &amp; Native Place</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Parents&apos; names and occupations, brothers &amp; sisters (with marital status), joint/nuclear family type, native place, and custom fields like Mama/Mosal.
                  </p>
                </div>
                <div className="rounded-lg bg-purple-50/50 border border-purple-100 p-4">
                  <h3 className="font-semibold text-purple-900 mb-1.5">4. Photos &amp; Contact</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Parent or personal phone number, city/area (skip full PIN for privacy), warm About Me, partner expectations, and 1–4 well-lit solo photos.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm">
                <Link href="/templates" className="font-semibold text-purple-700 hover:underline">
                  Explore 64+ Free Templates →
                </Link>
                <span className="text-gray-300">|</span>
                <Link href="/wedding-invitation-maker" className="font-semibold text-amber-800 hover:underline">
                  Wedding &amp; Animated WhatsApp Invites →
                </Link>
                <span className="text-gray-300">|</span>
                <Link href="/how-to-create-marriage-biodata" className="font-semibold text-purple-700 hover:underline">
                  Step-by-Step Writing Guide →
                </Link>
                <span className="text-gray-300">|</span>
                <Link href="/marriage-biodata-samples" className="font-semibold text-purple-700 hover:underline">
                  Copy-Paste Samples →
                </Link>
                <span className="text-gray-300">|</span>
                <Link href="/biodata-kaise-banaye" className="font-semibold text-purple-700 hover:underline">
                  शादी का बायोडाटा कैसे बनाएं →
                </Link>
              </div>
            </div>

            {/* Comparison Table: FreeShaadiBiodata vs Others */}
            <div className="bg-white rounded-2xl border p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold mb-2 text-gray-900">
                Why Families Prefer FreeShaadiBiodata Over Paid Apps &amp; MS Word
              </h2>
              <p className="text-sm text-muted-foreground mb-5">
                Most &ldquo;free&rdquo; biodata websites ask for your phone number or charge ₹99–₹299 to remove their watermark at the final download step. Here is how we compare:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="border-b bg-purple-50/60">
                      <th className="py-3 px-4 font-semibold text-gray-900">Feature</th>
                      <th className="py-3 px-4 font-semibold text-purple-800">FreeShaadiBiodata</th>
                      <th className="py-3 px-4 font-semibold text-gray-600">Typical Biodata Apps</th>
                      <th className="py-3 px-4 font-semibold text-gray-600">MS Word / Docs</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y text-xs sm:text-sm text-muted-foreground">
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-gray-800">100% Free PDF, Word (.docx) &amp; PNG</td>
                      <td className="py-2.5 px-4 text-green-700 font-semibold">✓ Always Free</td>
                      <td className="py-2.5 px-4">Paid unlock / watermark</td>
                      <td className="py-2.5 px-4">Manual formatting</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-gray-800">No Login / No Phone OTP</td>
                      <td className="py-2.5 px-4 text-green-700 font-semibold">✓ Zero Signup</td>
                      <td className="py-2.5 px-4">Phone / email required</td>
                      <td className="py-2.5 px-4">Software install</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-gray-800">100% Browser-Only Privacy</td>
                      <td className="py-2.5 px-4 text-green-700 font-semibold">✓ Never leaves device</td>
                      <td className="py-2.5 px-4">Stored on cloud servers</td>
                      <td className="py-2.5 px-4">Local file</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-gray-800">10 Indian Languages Built-In</td>
                      <td className="py-2.5 px-4 text-green-700 font-semibold">✓ En/Hi/Mr/Gu/Bn/Ta/Te/Kn/Pa/Ml</td>
                      <td className="py-2.5 px-4">Limited / Paid</td>
                      <td className="py-2.5 px-4">Manual typing</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-4 font-medium text-gray-800">Mobile &amp; WhatsApp Formatting</td>
                      <td className="py-2.5 px-4 text-green-700 font-semibold">✓ PDF, Word (.docx) &amp; PNG</td>
                      <td className="py-2.5 px-4">Varies</td>
                      <td className="py-2.5 px-4">Often breaks on phones</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Community, Language & Profession Formats Directory */}
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold mb-2 text-gray-900">
                  Marriage Biodata Formats by Community &amp; 10 Indian Languages
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                  Pick a pre-configured format tailored to your community or Indian language — each opens with sample tips, cultural SVG frames, and matching headers.
                </p>
                <nav aria-label="Community and Regional Biodata Formats" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                  {[
                    { href: '/marriage-biodata-format', label: 'Standard Marriage Biodata' },
                    { href: '/hindu-biodata-format', label: 'Hindu Biodata Format' },
                    { href: '/muslim-biodata-format', label: 'Muslim Nikah Biodata' },
                    { href: '/sikh-biodata-format', label: 'Sikh / Punjabi Biodata' },
                    { href: '/christian-biodata-format', label: 'Christian Biodata Format' },
                    { href: '/jain-biodata-format', label: 'Jain Biodata Format' },
                    { href: '/hindi-biodata-format', label: 'Hindi Biodata (हिंदी)' },
                    { href: '/marathi-biodata-format', label: 'Marathi Biodata (मराठी)' },
                    { href: '/gujarati-biodata-format', label: 'Gujarati Biodata (ગુજરાતી)' },
                    { href: '/bengali-biodata-format', label: 'Bengali Biodata (বাংলা)' },
                    { href: '/tamil-biodata-format', label: 'Tamil Biodata (தமிழ்)' },
                    { href: '/telugu-biodata-format', label: 'Telugu Biodata (తెలుగు)' },
                    { href: '/kannada-biodata-format', label: 'Kannada Biodata (ಕನ್ನಡ)' },
                    { href: '/punjabi-biodata-format', label: 'Punjabi Biodata (ਪੰਜਾਬੀ)' },
                    { href: '/malayalam-biodata-format', label: 'Malayalam Biodata (മലയാളം)' },
                    { href: '/templates', label: 'All 64+ Templates →' },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="bg-white rounded-lg border border-purple-100 px-3 py-2 text-xs sm:text-sm font-medium text-gray-700 hover:text-purple-700 hover:border-purple-300 hover:bg-purple-50/40 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div>
                <h2 className="text-lg font-bold mb-3 text-gray-900">
                  By Gender, Profession &amp; Situation
                </h2>
                <nav aria-label="Profession and Situation Biodata Formats" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
                  {[
                    { href: '/biodata-for-boy', label: 'Boy / Groom Format' },
                    { href: '/biodata-for-girl', label: 'Girl / Bride Format' },
                    { href: '/simple-biodata-format', label: 'Simple & Minimal' },
                    { href: '/modern-biodata-design', label: 'Modern Design' },
                    { href: '/doctor-biodata-format', label: 'Doctor (MBBS / MD)' },
                    { href: '/software-engineer-biodata-format', label: 'Software Engineer / IT' },
                    { href: '/ca-mba-business-biodata-format', label: 'CA / MBA / Business' },
                    { href: '/govt-job-biodata-format', label: 'Govt Job / IAS / Bank' },
                    { href: '/nri-marriage-biodata-format', label: 'NRI (US / CA / UK)' },
                    { href: '/second-marriage-biodata-format', label: 'Second Marriage' },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="bg-white rounded-lg border border-purple-100 px-3 py-2 text-xs sm:text-sm font-medium text-gray-700 hover:text-purple-700 hover:border-purple-300 hover:bg-purple-50/40 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div>
                <h2 className="text-lg font-bold mb-3 text-gray-900">
                  By Indian Community (12 Dedicated Formats)
                </h2>
                <nav aria-label="Community Marriage Biodata Formats" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                  {[
                    { href: '/brahmin-biodata-format', label: 'Brahmin Biodata' },
                    { href: '/rajput-biodata-format', label: 'Rajput Biodata' },
                    { href: '/maratha-biodata-format', label: '96K Maratha Biodata' },
                    { href: '/agarwal-bania-biodata-format', label: 'Agarwal / Marwari' },
                    { href: '/kayastha-biodata-format', label: 'Kayastha Biodata' },
                    { href: '/jat-biodata-format', label: 'Jat (3 Gotra) Biodata' },
                    { href: '/sindhi-biodata-format', label: 'Sindhi Biodata' },
                    { href: '/gujarati-patel-biodata-format', label: 'Gujarati Patel' },
                    { href: '/punjabi-khatri-biodata-format', label: 'Punjabi Khatri / Arora' },
                    { href: '/nair-biodata-format', label: 'Kerala Nair Biodata' },
                    { href: '/reddy-biodata-format', label: 'Reddy Biodata' },
                    { href: '/iyer-iyengar-biodata-format', label: 'Iyer / Iyengar Biodata' },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="bg-white rounded-lg border border-purple-100 px-3 py-2 text-xs sm:text-sm font-medium text-gray-700 hover:text-purple-700 hover:border-purple-300 hover:bg-purple-50/40 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>

            {/* Guides + FAQ */}
            <div className="grid md:grid-cols-5 gap-8">
              <div className="md:col-span-2 space-y-3">
                <h2 className="text-lg font-bold text-gray-900">Marriage Biodata &amp; 2027 Wedding Guides</h2>
                <Link
                  href="/vivah-muhurat-2027"
                  className="block bg-white p-3.5 rounded-xl border border-amber-200 hover:border-amber-400 transition-colors"
                >
                  <h3 className="text-sm font-semibold text-amber-900">🪔 Shubh Vivah Muhurat 2027 (96 Dates)</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    All 2027 Hindu wedding dates, 28 weekend slots, IST timings &amp; 1-click Save-the-Date cards.
                  </p>
                </Link>
                <Link
                  href="/marriage-biodata-about-me-examples"
                  className="block bg-white p-3.5 rounded-xl border border-purple-100 hover:border-purple-300 transition-colors"
                >
                  <h3 className="text-sm font-semibold text-purple-800">About Me &amp; Partner Expectations Examples</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    14 copy-paste templates for Engineers, Doctors, CA/MBA, Govt, NRI &amp; Second Marriage.
                  </p>
                </Link>
                <Link
                  href="/wedding-invitation-wording"
                  className="block bg-white p-3.5 rounded-xl border border-purple-100 hover:border-purple-300 transition-colors"
                >
                  <h3 className="text-sm font-semibold text-purple-800">Wedding Card Matter &amp; WhatsApp Wording</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Copy-paste Hindu, Hindi, Marathi, Gujarati, Nikah, Haldi, Mehendi &amp; Roka invite text.
                  </p>
                </Link>
                <Link
                  href="/how-to-create-marriage-biodata"
                  className="block bg-white p-3.5 rounded-xl border border-purple-100 hover:border-purple-300 transition-colors"
                >
                  <h3 className="text-sm font-semibold text-purple-800">How to Create a Marriage Biodata (2027)</h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Section checklist, photo advice, privacy tips, and 7 common mistakes to avoid.
                  </p>
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/biodata-kaise-banaye"
                    className="block bg-white p-3 rounded-xl border border-purple-100 hover:border-purple-300 transition-colors"
                  >
                    <h3 className="text-xs font-semibold text-purple-800">Biodata Kaise Banaye</h3>
                    <p className="text-[11px] text-muted-foreground mt-0.5">Hindi mobile guide</p>
                  </Link>
                  <Link
                    href="/marriage-biodata-samples"
                    className="block bg-white p-3 rounded-xl border border-purple-100 hover:border-purple-300 transition-colors"
                  >
                    <h3 className="text-xs font-semibold text-purple-800">Filled Biodata Samples</h3>
                    <p className="text-[11px] text-muted-foreground mt-0.5">Boy, Girl &amp; Communities</p>
                  </Link>
                </div>
              </div>

              <div className="md:col-span-3">
                <h2 className="text-lg font-bold mb-3 text-gray-900">Frequently Asked Questions</h2>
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
