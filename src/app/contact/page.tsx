import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ContactClient from '@/components/ContactClient';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact Commercial Export Desk',
  description:
    'Contact STERLING EXIM in Pune, India for wholesale towel quotations, container pricing (FOB/CIF), custom GSM orders, and private label manufacturing enquiries.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Commercial Export Desk | STERLING EXIM',
    description:
      'Request a B2B towel quotation, swatch samples, or container export schedule from STERLING EXIM.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ])}
      />
      <Suspense
      fallback={
        <div className="bg-[#F8F6F1] min-h-screen py-20 flex items-center justify-center">
          <div className="text-xs uppercase tracking-widest text-[#8E7F6C]">
            Loading Commercial Desk...
          </div>
        </div>
      }
    >
      <ContactClient />
    </Suspense>
    </>
  );
}
