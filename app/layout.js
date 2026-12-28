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
    default: 'Free Shaadi Biodata Maker Online | Create Marriage Biodata PDF Free',
    template: '%s | FreeShaadiBiodata',
  },
  description: 'Create a beautiful marriage biodata online for free in 2 minutes. Modern Indian shaadi biodata templates with horoscope fields, photo upload, live preview, and instant watermark-free PDF download. No signup required.',
  keywords: 'free shaadi biodata, how to create free bio data, free biodata maker, marriage biodata maker, biodata for marriage, online biodata maker free, marriage biodata format pdf, Hindu marriage biodata format, simple biodata format, modern biodata design for marriage, biodata for boy, biodata for girl, shaadi biodata kaise banaye',
  metadataBase: new URL('https://www.freeshaadibiodata.in'),
  openGraph: {
    title: 'Free Shaadi Biodata Maker Online | Create Marriage Biodata PDF Free',
    description: 'Create stunning matrimonial biodata for marriage in minutes. Modern templates with horoscope fields, photo upload, and instant PDF download. No signup required.',
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'FreeShaadiBiodata',
    images: [
      {
        url: 'https://www.freeshaadibiodata.in/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Free Shaadi Biodata - Create Your Matrimonial Profile Instantly',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Shaadi Biodata Maker Online | Free PDF Download',
    description: 'Create beautiful shaadi biodata in minutes. Free online maker with modern templates and instant PDF download.',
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
