import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ContactClient from '@/components/ContactClient';

export const metadata: Metadata = {
  title: 'Contact Commercial Desk — STERLING EXIM',
  description:
    'Contact STERLING EXIM for wholesale towel quotations, bulk orders, private labeling, and international container export requirements.',
};

export default function ContactPage() {
  return (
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
  );
}
