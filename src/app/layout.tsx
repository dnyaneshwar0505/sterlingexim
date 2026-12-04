import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { QuoteProvider } from '@/context/QuoteContext';
import QuoteDrawer from '@/components/QuoteDrawer';
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton';
import JsonLd from '@/components/JsonLd';
import {
  SITE_URL,
  buildOrganizationJsonLd,
  buildWebsiteJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'STERLING EXIM — 100% Cotton Towel Exporter & Wholesale Supplier India',
    template: '%s | STERLING EXIM',
  },
  description:
    'STERLING EXIM is an international 100% cotton towel exporter and B2B wholesale supplier from India offering 400 GSM, 500 GSM, and luxury dobby hotel bath towels for global importers and distributors.',
  keywords: [
    'towel exporter India',
    '100% cotton bath towel supplier',
    'wholesale bath towels India',
    'bulk hotel towels supplier',
    '400 gsm bath towel wholesale',
    '500 gsm luxury spa towels',
    'terry towel export company Pune',
    'B2B cotton towel sourcing',
    'private label towels manufacturer India',
    'sterling exim',
  ],
  authors: [{ name: 'STERLING EXIM' }],
  creator: 'STERLING EXIM',
  publisher: 'STERLING EXIM',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'STERLING EXIM',
    title: 'STERLING EXIM — 100% Cotton Towel Exporter & Wholesale Supplier',
    description:
      'Connecting global B2B buyers with verified 100% cotton bath towels, hotel linens, and customizable container export orders from India.',
    images: [
      {
        url: '/images/hero/hero-maroon-stack.jpg',
        width: 1240,
        height: 1240,
        alt: 'STERLING EXIM Premium Towel Collection',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'STERLING EXIM — International Towel Sourcing & Export',
    description:
      'Premium 100% cotton bath towels, hotel collections, and international B2B trade supply.',
    images: ['/images/hero/hero-maroon-stack.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="64x64" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/images/logo/sterling-exim-symbol.png" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#0E0F0E] text-[#F5F5F7] antialiased">
        <JsonLd data={[buildOrganizationJsonLd(), buildWebsiteJsonLd()]} />
        <QuoteProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <QuoteDrawer />
          <WhatsAppFloatingButton />
        </QuoteProvider>
      </body>
    </html>
  );
}
