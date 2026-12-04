import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { companyConfig } from '@/data/company';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Commercial privacy policy regarding business data collection, inquiry handling, and international trade communications for STERLING EXIM.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  const lastUpdated = 'October 2026';

  return (
    <div className="bg-[#F8F6F1] py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs text-[#8E7F6C] mb-8">
          <Link href="/" className="hover:text-[#1E201E]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#1E201E] font-medium">Privacy Policy</span>
        </nav>

        {/* Title */}
        <div className="border-b border-[#E8E3DA] pb-8 mb-10">
          <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block mb-1">
            Commercial Governance
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1E201E]">
            Privacy Policy
          </h1>
          <p className="text-xs text-[#8E7F6C] mt-2">
            Last Updated: {lastUpdated} | STERLING EXIM Commercial Trade Operations
          </p>
        </div>

        {/* Policy Content */}
        <div className="bg-white p-8 sm:p-12 rounded-sm border border-[#E8E3DA] shadow-sm space-y-8 text-xs sm:text-sm text-[#575A57] leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#1E201E]">
              1. Overview & Scope
            </h2>
            <p>
              STERLING EXIM operates as a business-to-business (B2B) international towel sourcing and export company. This Privacy Policy details how we collect, store, and process commercial information provided by business visitors, prospective buyers, wholesalers, and procurement representatives through our website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#1E201E]">
              2. Information We Collect
            </h2>
            <p>
              We only collect business contact details voluntarily submitted through our inquiry forms, direct email correspondence, or WhatsApp communication channels. This includes:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>Full Name and Professional Title</li>
              <li>Company / Corporate Entity Name</li>
              <li>Business Email Address</li>
              <li>Business Telephone and WhatsApp Contact Numbers</li>
              <li>Country of Operation and Destination Port</li>
              <li>Product Inquiries, Specification Details, and Target Order Quantities</li>
            </ul>
            <p className="text-xs text-[#8E7F6C]">
              We do not collect sensitive personal data or consumer payment cards through this website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#1E201E]">
              3. Purpose of Processing
            </h2>
            <p>Commercial data provided is utilized strictly for legitimate business purposes:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>Preparing proforma invoices, price quotations, and delivery estimates</li>
              <li>Coordinating physical sample swatches and couriers</li>
              <li>Reviewing customized towel specifications and private label branding requests</li>
              <li>Coordinating container logistics, export documentation, and shipping dispatch</li>
              <li>Responding to commercial customer service inquiries</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#1E201E]">
              4. Data Sharing & Third Parties
            </h2>
            <p>
              STERLING EXIM does not sell, rent, or lease commercial contact information to third parties. Information may only be shared with verified trade execution partners when strictly necessary to fulfill your order, such as:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs">
              <li>Ocean shipping lines and freight forwarders for Bill of Lading generation</li>
              <li>Customs clearing agents for export documentation filing</li>
              <li>International courier providers for sample delivery</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#1E201E]">
              5. Data Security & Storage
            </h2>
            <p>
              We implement industry-standard technical measures to safeguard submitted commercial communications from unauthorized access, loss, or disclosure. Inquiries are stored on secure servers with restricted administrative access.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#1E201E]">
              6. Your Commercial Data Rights
            </h2>
            <p>
              Commercial contacts may at any time request to review, update, or delete their business information from our correspondence database by emailing us at{' '}
              <a
                href={`mailto:${companyConfig.contact.email}`}
                className="text-[#A88B68] font-semibold hover:underline"
              >
                {companyConfig.contact.email}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-[#E8E3DA]">
            <h2 className="font-serif text-xl font-bold text-[#1E201E]">
              7. Contact Our Privacy Officer
            </h2>
            <p>
              For any questions regarding this Privacy Policy or our commercial data practices, please contact:
            </p>
            <div className="p-4 bg-[#F8F6F1] rounded-sm border border-[#E8E3DA] space-y-1 text-xs">
              <strong className="block text-[#1E201E]">STERLING EXIM — Commercial Desk</strong>
              <p>Email: {companyConfig.contact.email}</p>
              <p>Phone: {companyConfig.contact.phoneDisplay}</p>
              <p>Registered Office: {companyConfig.contact.address.full}</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
