import Link from 'next/link';

export const metadata = {
  title: 'Shaadi Ka Biodata Kaise Banaye (Free PDF & Word Guide)',
  description:
    'Mobile ya laptop se shaadi ka biodata kaise banaye? Step-by-step Hindi/Hinglish guide: 10 Indian languages, 64+ templates, kundli, family details, photo crop aur bina watermark ke free PDF, Word (.docx) & PNG download karein.',
  keywords:
    'biodata kaise banaye, shaadi ka biodata kaise banaye, mobile se biodata kaise banaye, free biodata banane wala website, vivah biodata kaise banaye, shadi biodata format hindi pdf word, whatsapp wedding card kaise banaye',
  alternates: {
    canonical: '/biodata-kaise-banaye',
  },
  openGraph: {
    title: 'Shaadi Ka Biodata Kaise Banaye — Free Online PDF & Word (2026 Guide)',
    description:
      'Bina kisi app ya login ke mobile se 2 minute mein shaadi ka sundar biodata PDF & Word banayein. Puri jaankari aur tips.',
    type: 'article',
    locale: 'en_IN',
    url: '/biodata-kaise-banaye',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Shaadi Ka Biodata Kaise Banaye Free Online',
      },
    ],
  },
};

const HINGLISH_FAQS = [
  {
    q: 'Kya mobile se free mein shaadi ka biodata PDF bana sakte hain?',
    a: 'Haan, bilkul! FreeShaadiBiodata.in ko apne mobile browser (Chrome ya Safari) mein kholein, form bharein, photo lagayein aur direct free A4 PDF download karein. Koi app install ya signup karne ki zarurat nahi hai.',
  },
  {
    q: 'Kya download kiye gaye biodata PDF par koi watermark aata hai?',
    a: 'Nahi, bilkul bhi nahi. Aapka biodata 100% clean aur watermark-free download hota hai aur jitni baar chahein edit karke dobara download kar sakte hain.',
  },
  {
    q: 'Kya hum Hindi ya Marathi mein bhi type kar sakte hain?',
    a: 'Haan, aap apne phone ke Hindi/Marathi keyboard (Gboard) se kisi bhi field mein सीधे देवनागरी (हिंदी/मराठी) ya English mein type kar sakte hain.',
  },
  {
    q: 'Kya meri personal details aur photos safe rahenge?',
    a: '100% safe. Aapka koi bhi data ya photo humare server par save nahi hota — sab kuch sirf aapke phone/laptop ke browser mein hi process hota hai.',
  },
];

export default function BiodataKaiseBanayePage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.freeshaadibiodata.in' },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Shaadi Ka Biodata Kaise Banaye',
        item: 'https://www.freeshaadibiodata.in/biodata-kaise-banaye',
      },
    ],
  };

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Mobile Se Free Shaadi Ka Biodata Kaise Banaye',
    description: '2 minute mein bina login aur bina watermark ke marriage biodata PDF banane ke 4 aasan steps.',
    totalTime: 'PT3M',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'FreeShaadiBiodata.in Kholein',
        text: 'Apne mobile ya laptop browser mein www.freeshaadibiodata.in kholein. Koi account ya OTP nahi chahiye.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Personal, Kundli, Job aur Family Details Bharein',
        text: 'Naam, janam tarikh, samay, unchai, gotra, rashi, manglik, padhai, naukri aur mata-pita ki jaankari bharein. Jo field nahi dikhani ho use khali chhod dein.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Template, Color Theme aur Photo Chunein',
        text: 'Classic ya Elegant design aur 6 color themes mein se pasand ka style chunein. Page 2 ke liye 1 se 4 clear photos upload karein.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Free PDF Download Karein aur WhatsApp Par Share Karein',
        text: 'Live preview check karein aur Download PDF par click karke WhatsApp, email ya print ke liye save kar lein.',
      },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HINGLISH_FAQS.map((item) => ({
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
            <Link href="/how-to-create-marriage-biodata" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              English Guide
            </Link>
            <Link href="/marriage-biodata-samples" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              Samples
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-medium h-9 px-3 sm:px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Biodata Banayein →
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-5 flex items-center gap-2">
          <Link href="/" className="hover:text-purple-700 hover:underline">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">Shaadi Ka Biodata Kaise Banaye</span>
        </nav>

        <article className="space-y-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-purple-700 mb-2">
              Hindi / Hinglish Guide — शादी का बायोडाटा कैसे बनाएं
            </p>
            <h1 className="text-3xl md:text-4xl font-bold font-playfair mb-4 gradient-text">
              Shaadi Ka Biodata Kaise Banaye — Mobile Se Free PDF 2 Minute Mein
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              Arranged marriage mein rishta aage badhane ke liye sabse pehla aur zaroori document hota hai <strong>Shaadi ka Biodata</strong> (विवाह परिचय पत्र). Pehle log cyber cafe ya designer ko ₹200–₹500 dekar biodata banwate the, lekin ab aap apne mobile se hi 2 minute mein bilkul free, bina watermark ke sundar A4 PDF bana sakte hain.
            </p>
          </div>

          <div className="rounded-xl border border-purple-200 bg-white p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Abhi Free Biodata Banana Shuru Karein</h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                No Login • No Watermark • 100% Free &amp; Private PDF Download
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md text-sm font-semibold h-11 px-6 text-white gradient-primary hover:opacity-90 transition-opacity shrink-0"
            >
              Free Biodata Maker Kholein →
            </Link>
          </div>

          {/* 4 Steps */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Mobile Se Free Biodata Banane Ke 4 Aasan Steps
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  step: 'Step 1',
                  title: 'Website Kholein (No Login)',
                  desc: 'Apne mobile ya computer mein FreeShaadiBiodata.in kholein. Koi registration, mobile number OTP ya fee nahi lagti.',
                },
                {
                  step: 'Step 2',
                  title: 'Apni Details Bharein',
                  desc: 'Personal, Career, Family aur About tabs mein apni jaankari bharein. Time of Birth, Rashi, Nakshatra, Gotra, Manglik aur Income ke fields bhi diye gaye hain.',
                },
                {
                  step: 'Step 3',
                  title: 'Design, Header aur Photo Chunein',
                  desc: 'Classic ya Elegant template chunein, || श्री गणेशाय नमः || / ॐ / Bismillah / Ik Onkar header select karein aur 1 se 4 achhi photos add karein.',
                },
                {
                  step: 'Step 4',
                  title: 'PDF Download & WhatsApp Share',
                  desc: 'Preview check karke "Download PDF" par click karein. Turant print-ready PDF save ho jayega jise aap WhatsApp par bhej sakte hain.',
                },
              ].map((item) => (
                <div key={item.step} className="bg-white rounded-xl border p-5 shadow-sm">
                  <span className="text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full">
                    {item.step}
                  </span>
                  <h3 className="font-semibold text-base text-gray-900 mt-2.5 mb-1.5">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Ladke vs Ladki Focus */}
          <section className="grid sm:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border p-6 shadow-sm">
              <h2 className="text-lg font-bold text-purple-900 mb-3">
                Ladke (Groom) Ke Biodata Mein Kya Likhein?
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                <li><strong>Education &amp; Career:</strong> Highest degree, college, job designation, company ya business details, work city aur optional salary range.</li>
                <li><strong>Family Details:</strong> Papa-Mummy ka naam aur kaam, bhai-behen ki sankhya aur unki shaadi hui hai ya nahi.</li>
                <li><strong>Kundli Details (Optional):</strong> DOB, janam samay, janam sthan, gotra, rashi aur manglik status.</li>
                <li><strong>Photo:</strong> Ek formal/smart-casual photo aur ek traditional kurta photo best lagti hai.</li>
              </ul>
              <Link href="/biodata-for-boy" className="inline-block mt-4 text-sm font-semibold text-purple-700 hover:underline">
                Boy Biodata Format Dekhein →
              </Link>
            </div>

            <div className="bg-white rounded-xl border p-6 shadow-sm">
              <h2 className="text-lg font-bold text-purple-900 mb-3">
                Ladki (Bride) Ke Biodata Mein Kya Likhein?
              </h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                <li><strong>Education &amp; Skills:</strong> Degree, university, job ya creative interests (jaise baking, music, teaching, design).</li>
                <li><strong>Privacy First:</strong> Contact mein parents ka phone number aur sirf area + city likhein (pura ghar ka pata aur PIN code mat likhein).</li>
                <li><strong>Optional Fields:</strong> Weight ya complexion likhna zaroori nahi hai — khali chhodne par PDF mein nahi dikhega.</li>
                <li><strong>Photo Safety:</strong> Humari website par aapki photos server par upload nahi hoti — 100% browser mein safe rehti hain.</li>
              </ul>
              <Link href="/biodata-for-girl" className="inline-block mt-4 text-sm font-semibold text-purple-700 hover:underline">
                Girl Biodata Format Dekhein →
              </Link>
            </div>
          </section>

          {/* Tips for WhatsApp Sharing */}
          <section className="bg-white rounded-2xl border p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Biodata Banane Ke Baad WhatsApp Par Share Karne Ke Tips
            </h2>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>✓ <strong>Document ke roop mein bhejein:</strong> WhatsApp mein PDF attach karke bhejne se text aur photo quality bilkul sharp rehti hai.</li>
              <li>✓ <strong>File ka naam sahi rakhein:</strong> Humara tool automatic <code>Your_Name_Biodata.pdf</code> naam se file save karta hai.</li>
              <li>✓ <strong>1-2 page ka hi rakhein:</strong> Chhota, saaf aur readable biodata rishtedaron aur families ko turant pasand aata hai.</li>
              <li>✓ <strong>Har 6 mahine mein update karein:</strong> Nayi job, promotion ya recent photo aane par 1 minute mein PDF update kar lein.</li>
            </ul>
          </section>

          {/* FAQs */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Aksar Puche Jane Wale Sawal (FAQ)</h2>
            <div className="space-y-3">
              {HINGLISH_FAQS.map((faq) => (
                <div key={faq.q} className="bg-white rounded-xl border p-5">
                  <h3 className="font-semibold text-gray-900 mb-1.5">{faq.q}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom CTA */}
          <div className="rounded-2xl bg-purple-50/70 border border-purple-200 p-6 sm:p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              2 Minute Mein Apna Free Shaadi Biodata Banayein
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              Bina signup, bina paisa diye aur bina watermark ke apna A4 PDF abhi download karein.
            </p>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md text-base font-semibold h-12 px-8 text-white gradient-primary hover:opacity-90 transition-opacity"
            >
              Start Creating Biodata Free →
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
            <Link href="/marriage-biodata-samples" className="hover:text-purple-700 hover:underline">Biodata Samples</Link>
            <Link href="/hindu-biodata-format" className="hover:text-purple-700 hover:underline">Hindu Biodata Format</Link>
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
