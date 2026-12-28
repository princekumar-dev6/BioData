import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const jakarta = localFont({
  src: [
    {
      path: './fonts/plus-jakarta-sans-latin-wght-normal.woff2',
      weight: '200 800',
      style: 'normal',
    },
    {
      path: './fonts/plus-jakarta-sans-latin-wght-italic.woff2',
      weight: '200 800',
      style: 'italic',
    },
  ],
  variable: '--font-jakarta',
  display: 'swap',
  fallback: ['system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
});

const cormorant = localFont({
  src: [
    {
      path: './fonts/cormorant-garamond-latin-wght-normal.woff2',
      weight: '300 700',
      style: 'normal',
    },
    {
      path: './fonts/cormorant-garamond-latin-wght-italic.woff2',
      weight: '300 700',
      style: 'italic',
    },
  ],
  variable: '--font-cormorant',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#7C3AED',
};

export const metadata = {
  title: {
    default: 'Free Marriage Biodata Maker & Wedding Invitation Card Maker Online',
    template: '%s | FreeShaadiBiodata',
  },
  description:
    'Create a free marriage biodata online in 2 minutes across 64+ designs & 10 Indian languages (PDF, editable Word .docx & PNG) — plus free Indian Wedding, Save-the-Date, Engagement, Roka, Haldi, Mehendi & Animated WhatsApp Video Invites. Zero signup, zero watermark.',
  keywords:
    'free marriage biodata maker, biodata for marriage, how to create free bio data, marriage biodata format pdf, marriage biodata format in word, shaadi biodata maker, hindi marriage biodata maker, marathi biodata maker, gujarati biodata format, bengali marriage biodata, tamil marriage biodata, telugu marriage biodata, kannada marriage biodata, punjabi marriage biodata, malayalam marriage biodata, muslim nikah biodata, doctor marriage biodata, nri marriage biodata, second marriage biodata, free wedding invitation maker india, animated whatsapp wedding invite free, save the date card maker, roka haldi mehendi invitation card maker, engagement invitation maker free',
  metadataBase: new URL('https://www.freeshaadibiodata.in'),
  openGraph: {
    title: 'Free Marriage Biodata Maker & Animated WhatsApp Wedding Invite Studio',
    description:
      'Create free Indian marriage biodata in 10 languages (64+ designs, PDF, Word .docx & PNG) and Animated WhatsApp Wedding, Save-the-Date, Roka, Haldi, Mehendi & Engagement cards. Zero watermark.',
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'FreeShaadiBiodata - Free Indian Marriage Biodata & Wedding Invitation Card Maker',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Marriage Biodata Maker & Wedding Invite Studio',
    description:
      '64+ free marriage biodata designs in 10 Indian languages (PDF, Word & PNG) + Animated WhatsApp Wedding, Save-the-Date, Roka, Haldi & Mehendi invites.',
    images: ['https://www.freeshaadibiodata.in/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'FreeShaadiBiodata',
    alternateName: 'Free Shaadi Biodata & Wedding Invitation Maker',
    url: 'https://www.freeshaadibiodata.in',
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${cormorant.variable}`}>
      <head>
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="manifest" href="/site.webmanifest" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-ZBXRW4SW4Z" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-ZBXRW4SW4Z');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className={`${jakarta.className} min-h-screen`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
