import { Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Free Marriage Biodata Maker Online | PDF, Word & PNG Download',
    template: '%s | FreeShaadiBiodata',
  },
  description: 'Create a free marriage biodata online in 2 minutes. 32+ Indian shaadi biodata designs in English, Hindi, Marathi & Gujarati with photo crop, privacy mask, smart bio writer, and instant watermark-free PDF, Word (.docx) & PNG download.',
  keywords: 'marriage biodata maker, biodata for marriage, free marriage biodata maker, marriage biodata format in word, marriage biodata format pdf, shaadi biodata maker, editable biodata docx free, online biodata maker free no watermark, wedding biodata maker, biodata for boy, biodata for girl, hindi marriage biodata maker, marathi biodata maker, gujarati biodata format, muslim nikah biodata, sikh marriage biodata, jain biodata format, christian marriage biodata, shaadi biodata kaise banaye',
  metadataBase: new URL('https://www.freeshaadibiodata.in'),
  openGraph: {
    title: 'Free Marriage Biodata Maker Online | PDF, Word (.docx) & PNG',
    description: 'Create stunning Indian marriage biodata in English, Hindi, Marathi & Gujarati. 32+ free designs with photo crop, privacy mask, and instant watermark-free PDF, Word & PNG download.',
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Free Shaadi Biodata - Create Your Marriage Biodata PDF, Word & PNG Instantly',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Marriage Biodata Maker Online | PDF, Word & PNG',
    description: 'Create Indian marriage biodata in English, Hindi, Marathi & Gujarati with 32+ free designs and instant watermark-free PDF, Word (.docx) & PNG download.',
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
    alternateName: 'Free Shaadi Biodata Maker',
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
        <meta name="theme-color" content="#7C3AED" />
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
