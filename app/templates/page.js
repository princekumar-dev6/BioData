import Link from 'next/link';
import TemplateGallery from '@/components/TemplateGallery';
import { BASE_URL, BIODATA_PREVIEW_IMAGES } from '@/lib/preview-images';

export const metadata = {
  title: 'Free Marriage Biodata Templates (64+ Designs PDF, Word & PNG)',
  description:
    'Browse 64+ free Indian marriage biodata templates across 8 layouts (Royal Jharokha, Floral Mandala, Islamic Arabesque, Temple Gold, Classic, Elegant, Royal Sidebar, Shubh Vivah) and 10 Indian languages. Download PDF, Word (.docx) & PNG free.',
  keywords:
    'marriage biodata templates free, shaadi biodata templates, wedding biodata design, indian marriage biodata template pdf word, rajasthani jharokha biodata, mandala biodata template, islamic arabesque nikah biodata, south indian temple biodata',
  alternates: {
    canonical: '/templates',
  },
  openGraph: {
    title: 'Free Marriage Biodata Templates — 64+ Indian Wedding Designs',
    description:
      'Pick a free marriage biodata template across 8 layouts & 10 Indian languages, customize online in 2 minutes, and download PDF, Word (.docx) & PNG with zero watermark.',
    type: 'website',
    locale: 'en_IN',
    url: '/templates',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/previews/royal-jharokha-marriage-biodata-template.webp',
        width: 640,
        height: 906,
        alt: 'Free Indian Marriage Biodata Templates Gallery',
      },
    ],
  },
};

export default function TemplatesPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.freeshaadibiodata.in' },
      { '@type': 'ListItem', position: 2, name: 'Marriage Biodata Templates', item: 'https://www.freeshaadibiodata.in/templates' },
    ],
  };

  const imageGalleryJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'Free Indian Marriage Biodata Templates (18 Featured Designs)',
    url: `${BASE_URL}/templates`,
    image: BIODATA_PREVIEW_IMAGES.map((img) => ({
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
    <div className="min-h-screen gradient-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGalleryJsonLd) }} />

      <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center gradient-primary shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>
            </div>
            <div className="min-w-0">
              <span className="text-base sm:text-lg font-bold font-playfair gradient-text block leading-tight truncate">FreeShaadiBiodata</span>
              <p className="hidden sm:block text-[10px] text-muted-foreground leading-tight truncate">Free Marriage Biodata Maker</p>
            </div>
          </Link>
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <Link href="/wedding-invitation-maker" className="hidden sm:inline text-sm font-semibold text-purple-700 hover:underline">
              Wedding Invites
            </Link>
            <Link href="/how-to-create-marriage-biodata" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              How to Create
            </Link>
            <Link href="/marriage-biodata-samples" className="hidden md:inline text-sm text-gray-600 hover:text-purple-700">
              Samples
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-medium h-9 px-3 sm:px-4 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              Open Builder →
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 sm:py-10 space-y-10">
        <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground flex items-center gap-2">
          <Link href="/" className="hover:text-purple-700 hover:underline">Home</Link>
          <span>/</span>
          <span className="text-foreground font-medium">Marriage Biodata Templates</span>
        </nav>

        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-playfair gradient-text mb-3">
            Free Marriage Biodata Templates (64+ Designs · PDF, Word &amp; PNG)
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Explore 8 distinct marriage biodata layouts — including Royal Jharokha, Floral Mandala, Islamic Arabesque, and South Indian Temple Gold SVG frames — × 8 wedding color palettes across 10 Indian languages. Click any template to customize live for free.
          </p>
        </div>

        <TemplateGallery />

        {/* Cross-Link Banner to Separate Wedding Invites Studio */}
        <section className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50/90 via-rose-50/60 to-purple-50/80 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-900">✨ Also Free on FreeShaadiBiodata</p>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">
              Wedding, Save-the-Date, Roka, Haldi, Mehendi &amp; Animated WhatsApp Invites
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Design vertical 9:16 digital cards and 6-second Animated WhatsApp Videos with zero watermark.
            </p>
          </div>
          <Link
            href="/wedding-invitation-maker"
            className="inline-flex items-center justify-center rounded-lg text-sm font-semibold h-10 px-5 text-white gradient-primary hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            Open Invite Studio →
          </Link>
        </section>

        <section className="bg-white rounded-2xl border p-5 sm:p-8 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Marriage Biodata Formats by Language &amp; Community
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 text-xs sm:text-sm">
              {[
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
                { href: '/biodata-for-boy', label: 'Biodata for Boy (Groom)' },
                { href: '/biodata-for-girl', label: 'Biodata for Girl (Bride)' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-2.5 rounded-lg border border-purple-100 text-muted-foreground hover:text-purple-700 hover:border-purple-300 hover:bg-purple-50/40 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              By Indian Community (12 Dedicated Formats)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 text-xs sm:text-sm">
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
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-2.5 rounded-lg border border-purple-100 text-muted-foreground hover:text-purple-700 hover:border-purple-300 hover:bg-purple-50/40 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              By Profession &amp; Situation
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs sm:text-sm">
              {[
                { href: '/doctor-biodata-format', label: 'Doctor / MBBS / MD Biodata' },
                { href: '/software-engineer-biodata-format', label: 'Software Engineer / IT Biodata' },
                { href: '/ca-mba-business-biodata-format', label: 'CA / MBA / Business Biodata' },
                { href: '/govt-job-biodata-format', label: 'Govt Job / IAS / IPS / Bank PO' },
                { href: '/nri-marriage-biodata-format', label: 'NRI Marriage Biodata (US/UK/CA)' },
                { href: '/second-marriage-biodata-format', label: 'Second Marriage / Divorcee Biodata' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="p-2.5 rounded-lg border border-purple-100 text-muted-foreground hover:text-purple-700 hover:border-purple-300 hover:bg-purple-50/40 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8 px-4 bg-white/80 mt-10">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-3">
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-purple-700 hover:underline">Biodata Maker</Link>
            <Link href="/wedding-invitation-maker" className="font-semibold text-purple-700 hover:underline">Wedding &amp; WhatsApp Invites</Link>
            <Link href="/how-to-create-marriage-biodata" className="hover:text-purple-700 hover:underline">How to Create Guide</Link>
            <Link href="/biodata-kaise-banaye" className="hover:text-purple-700 hover:underline">Hindi Guide</Link>
            <Link href="/marriage-biodata-samples" className="hover:text-purple-700 hover:underline">Biodata Samples</Link>
            <Link href="/privacy-policy" className="hover:text-purple-700 hover:underline">Privacy Policy</Link>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            FreeShaadiBiodata &copy; {new Date().getFullYear()} | Free Indian Marriage Biodata &amp; Wedding Invitation Maker
          </p>
        </div>
      </footer>
    </div>
  );
}
