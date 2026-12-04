import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { QuoteProvider } from '@/context/QuoteContext';
import QuoteDrawer from '@/components/QuoteDrawer';
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton';

export const metadata: Metadata = {
  metadataBase: new URL('https://sterlingexim.com'),
  title: {
    default: 'STERLING EXIM — Premium International Towel Sourcing & Export',
    template: '%s | STERLING EXIM',
  },
  description:
    'STERLING EXIM is an international towel trade and export specialist supplying 100% cotton bath towels, luxury dobby collections, and commercial terry linens for wholesale, hospitality, and global distributors.',
  keywords: [
    'towel supplier',
    'wholesale towels',
    'bulk towel orders',
    'bath towel export',
    'hotel towel supplier',
    'cotton terry towels',
    '400 gsm bath towels',
    '500 gsm luxury towels',
    'textile trading company',
    'sterling exim',
  ],
  authors: [{ name: 'STERLING EXIM' }],
  creator: 'STERLING EXIM',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sterlingexim.com',
    siteName: 'STERLING EXIM',
    title: 'STERLING EXIM — Premium International Towel Sourcing & Export',
    description:
      'Connecting global B2B buyers with premium 100% cotton bath towels, hotel linens, and customizable export orders.',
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
      'Premium 100% cotton bath towels, hotel collections, and international trade supply.',
    images: ['/images/hero/hero-maroon-stack.jpg'],
  },
  robots: {
    index: true,
    follow: true,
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
