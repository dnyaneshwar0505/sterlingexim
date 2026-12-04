import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Globe, Users, CheckCircle2 } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'About Us — International Towel Trade & Sourcing',
  description:
    'Learn about STERLING EXIM, our commitment to 100% natural cotton towel sourcing from India, international export readiness, and relationship-driven B2B partnerships.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About STERLING EXIM — International Towel Trade & Sourcing',
    description:
      'Specialized international cotton towel sourcing, quality verification, and export house serving global B2B buyers.',
    url: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="bg-[#F8F6F1] py-12 sm:py-20">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs text-[#8E7F6C] mb-8">
          <Link href="/" className="hover:text-[#1E201E]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#1E201E] font-medium">About Us</span>
        </nav>

        {/* Hero Banner Section */}
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block">
            Company Profile & Business Model
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1E201E] tracking-tight">
            Connecting Businesses with Quality Towel Products
          </h1>
          <p className="text-sm sm:text-base text-[#575A57] leading-relaxed">
            STERLING EXIM operates as a specialized international towel sourcing, trade, and export business. We bridge the gap between quality-conscious international B2B buyers and dependable Indian textile production ecosystems.
          </p>
        </div>

        {/* Two-Column Company Overview with Real Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#E8E3DA] shadow-sm bg-white">
            <Image
              src="/images/products/maroon-bath-towel-ladder.webp"
              alt="Deep maroon cotton towel on luxury spa ladder"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[10px] uppercase tracking-widest text-[#D8C8B2] font-semibold block mb-1">
                Everyday Luxury — Softness You Can Feel
              </span>
              <p className="font-serif text-lg font-bold">
                100% Pure Natural Cotton Towel Collections
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E201E]">
              Our Business Model & Role in the Supply Chain
            </h2>
            <div className="space-y-4 text-xs sm:text-sm text-[#575A57] leading-relaxed">
              <p>
                STERLING EXIM specializes in the international trade, sourcing, and export of terry towels. We serve as a trusted commercial liaison for international importers, regional wholesalers, linen distributors, and hospitality procurement offices who require verified cotton specifications, disciplined quality control, and dependable shipping execution.
              </p>
              <p>
                Rather than treating textiles as generic commodities, we treat each order as a precision commercial contract. We oversee technical grammage verification, yarn quality selection (ring-spun and combed options), reactive dyeing standards, and export packaging specifications.
              </p>
            </div>

            <div className="pt-2 grid grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white rounded-sm border border-[#E8E3DA]">
                <strong className="block text-[#1E201E] font-semibold mb-1">
                  Primary Focus
                </strong>
                <span className="text-[#575A57]">
                  100% Cotton Bath, Hand, & Hospitality Terry Towels
                </span>
              </div>
              <div className="p-4 bg-white rounded-sm border border-[#E8E3DA]">
                <strong className="block text-[#1E201E] font-semibold mb-1">
                  Trade Structure
                </strong>
                <span className="text-[#575A57]">
                  Container Sourcing (FCL), Consolidated Batches (LCL) & Private Label
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Core Commercial Principles Grid */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block mb-2">
              Our Values
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1E201E]">
              How We Approach Every Commercial Partnership
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="luxury-card p-6 sm:p-8 bg-white rounded-sm border border-[#E8E3DA]">
              <div className="w-10 h-10 rounded-sm bg-[#F0ECE4] text-[#A88B68] flex items-center justify-center mb-5">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1E201E]">
                Factual Product Integrity
              </h3>
              <p className="text-xs text-[#575A57] mt-2.5 leading-relaxed">
                We state only verified specifications. When we state 100% cotton, 400 GSM, or 500 GSM, our customers receive towels verified against those exact weight, yarn, and construction metrics.
              </p>
            </div>

            <div className="luxury-card p-6 sm:p-8 bg-white rounded-sm border border-[#E8E3DA]">
              <div className="w-10 h-10 rounded-sm bg-[#F0ECE4] text-[#A88B68] flex items-center justify-center mb-5">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1E201E]">
                Responsive B2B Communication
              </h3>
              <p className="text-xs text-[#575A57] mt-2.5 leading-relaxed">
                International trade requires clarity. We respond promptly with detailed proforma invoices, realistic production schedules, sample tracking, and container dispatch updates.
              </p>
            </div>

            <div className="luxury-card p-6 sm:p-8 bg-white rounded-sm border border-[#E8E3DA]">
              <div className="w-10 h-10 rounded-sm bg-[#F0ECE4] text-[#A88B68] flex items-center justify-center mb-5">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1E201E]">
                Disciplined Export Execution
              </h3>
              <p className="text-xs text-[#575A57] mt-2.5 leading-relaxed">
                From export-compliant 7-ply cartons to accurate Bills of Lading, Packing Lists, and Certificates of Origin, we ensure your shipments pass customs smoothly.
              </p>
            </div>
          </div>
        </div>

        {/* Corporate Note & Transparent Sourcing Statement */}
        <div className="bg-white p-8 sm:p-10 rounded-sm border border-[#E8E3DA] mb-20 shadow-sm">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#A88B68] font-bold block">
              Transparent Operations
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1E201E]">
              Dedicated to Verified Business Standards
            </h3>
            <p className="text-xs sm:text-sm text-[#575A57] leading-relaxed">
              STERLING EXIM operates with complete commercial transparency. We do not manufacture claims of owning non-verified production facilities; rather, we operate as an agile, highly focused sourcing and export house that inspects, packages, and coordinates premier towel products for international clients.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs text-[#1E201E] font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#A88B68]" />
                Direct Sourcing Quality Inspections
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#A88B68]" />
                Sample Verification Before Order Finalization
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#A88B68]" />
                Incoterms (FOB, CIF, CFR, EXW) Flexibility
              </span>
            </div>
          </div>
        </div>

        {/* Next Step CTA */}
        <div className="text-center space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E201E]">
            Ready to Discuss Your Supply Requirements?
          </h2>
          <p className="text-xs sm:text-sm text-[#575A57] max-w-md mx-auto">
            Contact our export trade desk today with your target quantities, towel specifications, and destination port.
          </p>
          <div className="pt-2 flex items-center justify-center gap-4">
            <Link href="/contact" className="luxury-button-primary text-xs py-3 px-6">
              <span>Contact Our Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/products" className="luxury-button-secondary text-xs py-3 px-6">
              <span>Browse Products</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
