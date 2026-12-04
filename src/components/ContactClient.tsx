'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Mail, Phone, MapPin, Clock, ShieldCheck, ArrowRight, ArrowUpRight, MessageSquare } from 'lucide-react';
import EnquiryForm from '@/components/EnquiryForm';
import { companyConfig } from '@/data/company';

export default function ContactClient() {
  const searchParams = useSearchParams();
  const preselectedProduct = searchParams.get('product') || '';

  const whatsappUrl = `https://wa.me/${companyConfig.contact.whatsapp}?text=${encodeURIComponent(
    preselectedProduct
      ? `Hello Sterling Exim, I am interested in receiving a quotation for ${preselectedProduct}.`
      : 'Hello Sterling Exim, I would like to inquire about bulk towel supply.'
  )}`;

  return (
    <div className="bg-[#F8F6F1] py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs text-[#8E7F6C] mb-8">
          <Link href="/" className="hover:text-[#1E201E]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#1E201E] font-medium">Contact Us</span>
        </nav>

        {/* Header Section */}
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block">
            Commercial Export Desk
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1E201E] tracking-tight">
            Contact STERLING EXIM
          </h1>
          <p className="text-sm sm:text-base text-[#575A57] leading-relaxed">
            Whether you are an international importer seeking 20ft container pricing, a hotel procurement manager needing sample swatches, or a retail distributor planning a seasonal towel assortment, our team is ready to assist.
          </p>
        </div>

        {/* Contact Hub Layout: Two Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Contact Info & Direct Channels (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Instant Channels Card */}
            <div className="bg-white p-6 sm:p-8 rounded-sm border border-[#E8E3DA] shadow-sm space-y-6">
              <h2 className="font-serif text-xl font-bold text-[#1E201E]">
                Direct Commercial Channels
              </h2>

              <div className="space-y-5 text-xs sm:text-sm">
                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-sm bg-[#F0ECE4] text-[#A88B68] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#8E7F6C] font-semibold">
                      Email Inquiries
                    </span>
                    <a
                      href={`mailto:${companyConfig.contact.email}`}
                      className="text-sm font-semibold text-[#1E201E] hover:text-[#A88B68] transition-colors"
                    >
                      {companyConfig.contact.email}
                    </a>
                    <p className="text-[11px] text-[#575A57] mt-0.5">
                      Proforma requests & technical specifications
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-sm bg-[#F0ECE4] text-[#A88B68] flex items-center justify-center shrink-0 mt-0.5">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#8E7F6C] font-semibold">
                      WhatsApp Commercial Desk
                    </span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#1E201E] hover:text-[#A88B68] transition-colors"
                    >
                      {companyConfig.contact.whatsappDisplay}
                    </a>
                    <p className="text-[11px] text-[#575A57] mt-0.5">
                      Direct messaging for fast volume checks & swatch photos
                    </p>
                  </div>
                </div>

                {/* Registered Location */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-sm bg-[#F0ECE4] text-[#A88B68] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#8E7F6C] font-semibold">
                      Registered Office Address
                    </span>
                    <address className="not-italic text-sm font-semibold text-[#1E201E] mt-1 leading-snug">
                      <span className="block">{companyConfig.contact.address.line1},</span>
                      <span className="block font-normal text-xs text-[#575A57] mt-0.5">{companyConfig.contact.address.line2},</span>
                      <span className="block font-normal text-xs text-[#575A57]">{companyConfig.contact.address.city} – {companyConfig.contact.address.postalCode}, {companyConfig.contact.address.state}, {companyConfig.contact.address.country}.</span>
                    </address>
                    <a
                      href={companyConfig.contact.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#A88B68] hover:text-[#1E201E] font-semibold mt-2.5 transition-colors group"
                      aria-label="Open STERLING EXIM Registered Office location in Google Maps"
                    >
                      <span className="group-hover:underline">Open Location in Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Working Hours & Response SLA */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-sm bg-[#F0ECE4] text-[#A88B68] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-[#8E7F6C] font-semibold">
                      Operating Hours & Response SLA
                    </span>
                    <p className="text-xs text-[#1E201E] font-medium">
                      {companyConfig.contact.workingHours}
                    </p>
                    <p className="text-[11px] text-[#A88B68] font-medium mt-0.5">
                      {companyConfig.contact.responseTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Action Button */}
              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full luxury-button-gold text-xs py-3 justify-center shadow"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Start WhatsApp Discussion</span>
                </a>
              </div>
            </div>

            {/* Commercial Assurance Card */}
            <div className="bg-[#1E201E] text-white p-6 sm:p-7 rounded-sm space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#A88B68]" />
                <span>Commercial Confidentiality</span>
              </div>
              <p className="text-xs text-[#B7AA98] leading-relaxed">
                All submitted commercial inquiries, target volumes, custom label requests, and buyer identities are held under strict professional trade confidentiality.
              </p>
            </div>
          </div>

          {/* Right: Lead Capture Form (7 cols on lg) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-sm border border-[#E8E3DA] p-6 sm:p-8 lg:p-10 shadow-sm space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block mb-1">
                  Online Inquiry Form
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E201E]">
                  Submit Your Towel Requirement
                </h2>
                <p className="text-xs sm:text-sm text-[#575A57] mt-1.5 leading-relaxed">
                  Fill in your commercial requirements below. You will receive an acknowledgment and a formal response from our trade desk within 24 business hours.
                </p>
              </div>

              <EnquiryForm initialProduct={preselectedProduct} sourcePage="Contact Page" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
