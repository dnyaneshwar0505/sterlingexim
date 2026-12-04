import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle,
  ShieldCheck,
  Layers,
  Award,
  Truck,
  Sliders,
  FileCheck,
} from 'lucide-react';
import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import TrustBar from '@/components/TrustBar';
import HomeProductGrid from '@/components/HomeProductGrid';
import EnquiryForm from '@/components/EnquiryForm';
import FAQAccordion from '@/components/FAQAccordion';
import JsonLd from '@/components/JsonLd';
import { products } from '@/data/products';
import { HOMEPAGE_FAQS } from '@/data/faqs';
import { buildFaqJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    absolute: 'STERLING EXIM — 100% Cotton Bath Towel Exporter & Wholesale Supplier India',
  },
  description:
    'The Right Towels. The Right Supply Partner. Sourcing and exporting 100% natural cotton bath towels (400 GSM & 500 GSM), luxury dobby collections, and hotel terry linens worldwide.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'STERLING EXIM — 100% Cotton Bath Towel Exporter & Wholesale Supplier',
    description:
      'International B2B cotton bath towel supplier and exporter from India serving hotels, distributors, and retail chains globally.',
    url: '/',
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col bg-[#0E0F0E] text-[#F5F5F7]">
      <JsonLd data={buildFaqJsonLd(HOMEPAGE_FAQS)} />
      {/* =========================================================================
          1. HERO SECTION (LOGO THEME NOIR & BURNISHED GOLD)
      ========================================================================= */}
      <HeroSection />

      {/* =========================================================================
          2. REFINED TRUST & CAPABILITY PILLARS
      ========================================================================= */}
      <TrustBar />

      {/* =========================================================================
          3. EXPLORE OUR TOWEL COLLECTION (IMMEDIATELY BELOW HERO & TRUST)
      ========================================================================= */}
      <section id="collection" className="py-20 sm:py-28 bg-[#0E0F0E] scroll-mt-20 border-b border-[#262826]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C5A265] font-bold">
                Commercial Catalogue
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                Explore Our Towel Collection
              </h2>
              <p className="text-base text-[#A8A8A8] leading-relaxed">
                Find the right products for your business requirements.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xs text-xs font-bold uppercase tracking-wider text-[#C5A265] bg-[#161716] border border-[#C5A265]/40 hover:bg-[#C5A265] hover:text-[#121312] transition-colors shadow-xs"
              >
                <span>View Full Catalogue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Product Cards Grid: Dynamic Published Collections */}
          <HomeProductGrid initialProducts={products} />
        </div>
      </section>

      {/* =========================================================================
          4. BRAND INTRODUCTION (EDITORIAL TWO-COLUMN)
      ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#121312] border-b border-[#262826]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Content Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C5A265] font-bold">
                  About STERLING EXIM
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  Quality That Speaks Beyond Borders.
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#B0B0B0] leading-relaxed font-normal">
                STERLING EXIM is a dedicated international trade and export business specializing in 100% natural cotton towels. We connect commercial buyers, institutional distributors, hospitality procurement desks, and retail brands worldwide with verified terry linens engineered for heavy-duty commercial longevity and everyday luxury.
              </p>

              <p className="text-sm sm:text-base text-[#B0B0B0] leading-relaxed font-normal">
                Our approach is grounded in commercial transparency, rigorous product inspection, and responsive customer service. Whether you require standard container loads of 400 GSM & 500 GSM collections or bespoke dobby designs for luxury hotel suites, we manage order execution with strict quality benchmarks from fiber selection to port delivery.
              </p>

              {/* Factual Value Points */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 bg-[#181A18] rounded-sm border border-[#C5A265]/20">
                  <span className="text-[#C5A265] font-serif text-2xl font-bold block mb-1">100%</span>
                  <span className="text-xs font-semibold text-white block">Pure Natural Cotton</span>
                  <span className="text-[11px] text-[#8E8E8E]">Zero synthetic adulteration</span>
                </div>
                <div className="p-4 bg-[#181A18] rounded-sm border border-[#C5A265]/20">
                  <span className="text-[#C5A265] font-serif text-2xl font-bold block mb-1">±3%</span>
                  <span className="text-xs font-semibold text-white block">GSM Tolerance</span>
                  <span className="text-[11px] text-[#8E8E8E]">Calibrated electronic scale checks</span>
                </div>
                <div className="p-4 bg-[#181A18] rounded-sm border border-[#C5A265]/20">
                  <span className="text-[#C5A265] font-serif text-2xl font-bold block mb-1">Worldwide</span>
                  <span className="text-xs font-semibold text-white block">Container Export</span>
                  <span className="text-[11px] text-[#8E8E8E]">FOB, CIF, CFR shipment terms</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xs text-xs font-bold uppercase tracking-wider text-[#121312] bg-[#C5A265] hover:bg-[#D4AF37] transition-colors shadow-md"
                >
                  <span>DISCOVER OUR COMPANY</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/quality"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xs text-xs font-semibold uppercase tracking-wider text-white bg-[#1A1C1A] hover:bg-[#222422] border border-[#3A3C3A] hover:border-[#C5A265] transition-colors"
                >
                  <span>VIEW QUALITY STANDARDS</span>
                </Link>
              </div>
            </div>

            {/* Right Image Composition (5 cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-sm overflow-hidden border border-[#C5A265]/35 shadow-2xl bg-[#0F100F]">
                <Image
                  src="/images/products/milky-white-bed-stack.webp"
                  alt="STERLING EXIM Milky White Hotel Towels on guest suite bed"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A265] font-bold block mb-1">
                    Hotel & Spa Collection
                  </span>
                  <p className="font-serif text-lg font-bold">
                    Signature Milky White with Dual Champagne Dobby
                  </p>
                  <p className="text-xs text-[#B0B0B0] mt-1 font-light">
                    Engineered for continuous institutional laundering cycles
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. BUSINESS STRENGTHS (WHY PARTNER WITH STERLING EXIM)
      ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#0E0F0E] border-b border-[#262826]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C5A265] font-bold">
              Business Strengths
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Why Partner With STERLING EXIM
            </h2>
            <p className="text-sm text-[#A0A0A0] leading-relaxed">
              We provide international commercial buyers with reliable product specifications, consistent batch quality, and dependable trade communication.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Strength 1: Product Quality */}
            <div className="p-6 sm:p-8 bg-[#161716] rounded-sm border border-[#2C2E2C] hover:border-[#C5A265]/50 flex flex-col justify-between shadow-md transition-all">
              <div>
                <div className="w-12 h-12 rounded-sm bg-[#222422] border border-[#C5A265]/30 text-[#C5A265] flex items-center justify-center mb-5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-white">
                  Product Quality
                </h3>
                <p className="text-xs text-[#9E9E9E] mt-3 leading-relaxed">
                  Crafted strictly from 100% pure natural cotton. Engineered for rapid moisture absorbency, soft tactile feel, low lint release, and double-needle lockstitched edge reinforcement.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#262826] text-[11px] font-semibold text-[#C5A265] uppercase tracking-wider">
                100% Pure Natural Cotton
              </div>
            </div>

            {/* Strength 2: Bulk Supply */}
            <div className="p-6 sm:p-8 bg-[#161716] rounded-sm border border-[#2C2E2C] hover:border-[#C5A265]/50 flex flex-col justify-between shadow-md transition-all">
              <div>
                <div className="w-12 h-12 rounded-sm bg-[#222422] border border-[#C5A265]/30 text-[#C5A265] flex items-center justify-center mb-5">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-white">
                  Bulk Supply
                </h3>
                <p className="text-xs text-[#9E9E9E] mt-3 leading-relaxed">
                  Structured supply capacity supporting full container loads (20ft & 40ft HQ) as well as manageable trial orders. Flexible multi-color assortments and dependable production schedules.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#262826] text-[11px] font-semibold text-[#C5A265] uppercase tracking-wider">
                Container Scale Supply
              </div>
            </div>

            {/* Strength 3: Customisation */}
            <div className="p-6 sm:p-8 bg-[#161716] rounded-sm border border-[#2C2E2C] hover:border-[#C5A265]/50 flex flex-col justify-between shadow-md transition-all">
              <div>
                <div className="w-12 h-12 rounded-sm bg-[#222422] border border-[#C5A265]/30 text-[#C5A265] flex items-center justify-center mb-5">
                  <Sliders className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-white">
                  Customisation
                </h3>
                <p className="text-xs text-[#9E9E9E] mt-3 leading-relaxed">
                  Tailored specifications for hotel chains and wholesale distributors: custom GSM densities (400–600 GSM), bespoke dimensions, institutional yarn dyeing, and customized private-label packaging.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#262826] text-[11px] font-semibold text-[#C5A265] uppercase tracking-wider">
                Custom Specs & Branding
              </div>
            </div>

            {/* Strength 4: Trade Support */}
            <div className="p-6 sm:p-8 bg-[#161716] rounded-sm border border-[#2C2E2C] hover:border-[#C5A265]/50 flex flex-col justify-between shadow-md transition-all">
              <div>
                <div className="w-12 h-12 rounded-sm bg-[#222422] border border-[#C5A265]/30 text-[#C5A265] flex items-center justify-center mb-5">
                  <FileCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-white">
                  Trade Support
                </h3>
                <p className="text-xs text-[#9E9E9E] mt-3 leading-relaxed">
                  End-to-end commercial export documentation: Ocean Bills of Lading, Commercial Invoices, Packing Lists, Certificates of Origin, and swift sample dispatch via international courier.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#262826] text-[11px] font-semibold text-[#C5A265] uppercase tracking-wider">
                Complete Export Documentation
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. QUALITY ASSURANCE & INSPECTION PROTOCOLS
      ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#121312] border-b border-[#262826]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C5A265] font-bold">
              Quality Assurance
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Verified Product Specifications & Inspection Protocols
            </h2>
            <p className="text-sm text-[#A0A0A0] leading-relaxed">
              We uphold strict, transparent inspection standards across all sourced towel orders. Every batch is evaluated against documented commercial benchmarks before export dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 bg-[#161716] rounded-sm border border-[#2C2E2C]">
              <div className="w-10 h-10 rounded-sm bg-[#222422] border border-[#C5A265]/30 text-[#C5A265] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-white">
                100% Natural Cotton
              </h3>
              <p className="text-xs text-[#9E9E9E] mt-2 leading-relaxed">
                Zero synthetic adulteration. Every towel is crafted exclusively from natural ring-spun or combed cotton fibers tested for skin softness and absorbency.
              </p>
              <div className="mt-4 pt-3 border-t border-[#262826] text-[10px] font-semibold text-[#C5A265] uppercase tracking-wider">
                Fiber Integrity Verified
              </div>
            </div>

            <div className="p-6 bg-[#161716] rounded-sm border border-[#2C2E2C]">
              <div className="w-10 h-10 rounded-sm bg-[#222422] border border-[#C5A265]/30 text-[#C5A265] flex items-center justify-center mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-white">
                Calibrated GSM Accuracy
              </h3>
              <p className="text-xs text-[#9E9E9E] mt-2 leading-relaxed">
                Weight verification through electronic GSM circular cutters across towel body and dobby borders. Guaranteed weight consistency within ±3% tolerance.
              </p>
              <div className="mt-4 pt-3 border-t border-[#262826] text-[10px] font-semibold text-[#C5A265] uppercase tracking-wider">
                Electronic Scale Audited
              </div>
            </div>

            <div className="p-6 bg-[#161716] rounded-sm border border-[#2C2E2C]">
              <div className="w-10 h-10 rounded-sm bg-[#222422] border border-[#C5A265]/30 text-[#C5A265] flex items-center justify-center mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-white">
                Colorfastness & Dyes
              </h3>
              <p className="text-xs text-[#9E9E9E] mt-2 leading-relaxed">
                Azo-free reactive dyes formulated for commercial laundering. Tested against hot wash cycles and detergent exposure for non-bleeding vibrancy.
              </p>
              <div className="mt-4 pt-3 border-t border-[#262826] text-[10px] font-semibold text-[#C5A265] uppercase tracking-wider">
                Washfastness Rated 4-5
              </div>
            </div>

            <div className="p-6 bg-[#161716] rounded-sm border border-[#2C2E2C]">
              <div className="w-10 h-10 rounded-sm bg-[#222422] border border-[#C5A265]/30 text-[#C5A265] flex items-center justify-center mb-4">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-white">
                Reinforced Hemming
              </h3>
              <p className="text-xs text-[#9E9E9E] mt-2 leading-relaxed">
                Double-needle lockstitched side and end hems prevent fraying, edge curling, and unraveling under commercial high-speed spin cycles.
              </p>
              <div className="mt-4 pt-3 border-t border-[#262826] text-[10px] font-semibold text-[#C5A265] uppercase tracking-wider">
                Commercial Seam Durability
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/quality"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#C5A265] hover:text-white transition-colors border-b border-[#C5A265] pb-1"
            >
              <span>View Full Quality & Documentation Policy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. DIRECT B2B COMMUNICATION & ENQUIRY
      ========================================================================= */}
      <section id="enquiry" className="py-20 sm:py-28 bg-[#0E0F0E] scroll-mt-20 border-b border-[#262826]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12 sm:mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C5A265] font-bold">
              Direct B2B Communication
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              Let&apos;s Build a Business Partnership.
            </h2>
            <p className="text-sm text-[#A0A0A0] max-w-xl mx-auto leading-relaxed">
              Have a product or bulk supply requirement? Connect with our team to discuss your needs.
            </p>
          </div>

          <EnquiryForm sourcePage="Homepage" />
        </div>
      </section>

      {/* =========================================================================
          8. FREQUENTLY ASKED QUESTIONS
      ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#121312] border-b border-[#262826]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12 sm:mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C5A265] font-bold">
              Commercial Clarity
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#A0A0A0] leading-relaxed">
              Factual, transparent answers to common commercial inquiries regarding minimums, samples, customization, and export procedures.
            </p>
          </div>

          <FAQAccordion />
        </div>
      </section>

      {/* =========================================================================
          9. FINAL CONVERSION BANNER
      ========================================================================= */}
      <section className="relative py-24 sm:py-32 bg-[#0A0B0A] text-white overflow-hidden border-t border-[#C5A265]/20">
        {/* Supporting imagery in background with calm dark tint */}
        <div className="absolute inset-0 z-0 opacity-15">
          <Image
            src="/images/hero/hero-slate-blue-bench.webp"
            alt="Fine cotton towel background"
            fill
            className="object-cover object-center"
            sizes="100vw"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#0A0B0A]/90" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C5A265] font-semibold">
            Partner With STERLING EXIM
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Looking for the Right Towel Supply Partner?
          </h2>
          <p className="text-sm sm:text-base text-[#B0B0B0] max-w-xl mx-auto leading-relaxed">
            Connect with STERLING EXIM to discuss your product specifications, volume requirements, and trade timelines.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xs text-xs font-bold uppercase tracking-wider text-[#121312] bg-[#C5A265] hover:bg-[#D4AF37] transition-colors shadow-lg"
            >
              <span>GET IN TOUCH</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xs text-xs font-semibold uppercase tracking-wider text-white bg-transparent hover:bg-white hover:text-[#121312] border border-white/40 transition-colors"
            >
              <span>EXPLORE COLLECTION</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}