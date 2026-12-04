import type { Metadata } from 'next';
import React from 'react';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Wholesale Cotton Bath Towels Catalogue (400 & 500 GSM)',
  description:
    'Explore 100% pure cotton bath towels, Milky White hotel & spa towels, 400 GSM everyday luxury, and 500 GSM plush terry collections ready for bulk container export.',
  keywords: [
    'wholesale cotton bath towels',
    '400 GSM bath towel supplier',
    '500 GSM luxury bath towel exporter',
    'hotel white cotton towels bulk',
    'dobby border terry towels India',
  ],
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'Wholesale Cotton Bath Towels Catalogue | STERLING EXIM',
    description:
      'Browse 400 GSM, 500 GSM, and Hospitality 100% cotton terry towel collections for bulk wholesale and international export.',
    url: '/products',
  },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ])}
      />
      {children}
    </>
  );
}
