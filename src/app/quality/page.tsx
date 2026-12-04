import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  Sparkles,
  Layers,
  ArrowRight,
  Download,
} from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import { buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Quality & Product Documentation Standards',
  description:
    'Learn about STERLING EXIM quality inspection protocols: 100% cotton fiber verification, calibrated 400/500 GSM testing, colorfastness audits, and export documentation.',
  alternates: {
    canonical: '/quality',
  },
  openGraph: {
    title: 'Quality & Product Documentation Standards | STERLING EXIM',
    description:
      'Disciplined 5-stage towel quality inspection protocol and international export documentation compliance.',
    url: '/quality',
  },
};

const inspectionSteps = [
  {
    step: '01',
    title: '100% Cotton Raw Fiber Verification',
    description:
      'We verify that all yarn inputs consist strictly of natural long-staple cotton, free from synthetic polyester blends, providing authentic softness, breathability, and natural capillary absorbency.',
  },
  {
    step: '02',
    title: 'Precision Grammage (GSM) Testing',
    description:
      'Electronic round-cutter sample weighing across multiple points of each production lot to ensure calibrated 400 GSM and 500 GSM density within strict industry tolerances (±3%).',
  },
  {
    step: '03',
    title: 'Dimensional & Hem Stitch Audit',
    description:
      'Measurement of length, width, and dobby border alignment, followed by double-needle lockstitch tension checks along hems and selvedges to prevent fraying during institutional laundry cycles.',
  },
  {
    step: '04',
    title: 'Colorfastness & Wash Integrity',
    description:
      'Testing for colorfastness to washing and wet/dry crocking (rubbing) using azo-free reactive dye formulations to prevent color bleeding and preserve shade brilliance.',
  },
  {
    step: '05',
    title: 'Pre-Shipment Case Pack & Packaging Audit',
    description:
      'Verification of polybag sealing, desiccant placement, barcode labeling accuracy, and heavy-duty 7-ply corrugated export master cartons prior to container stuffing.',
  },
];

export default function QualityPage() {
  return (
    <div className="bg-[#F8F6F1] py-12 sm:py-20">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Quality & Documentation', path: '/quality' },
        ])}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-xs text-[#8E7F6C] mb-8">
          <Link href="/" className="hover:text-[#1E201E]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#1E201E] font-medium">Quality & Documentation</span>
        </nav>

        {/* Hero Section */}
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block">
            Verification & Technical Standards
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1E201E] tracking-tight">
            Product Quality & Documentation Standards
          </h1>
          <p className="text-sm sm:text-base text-[#575A57] leading-relaxed">
            In international textile trade, quality is defined by consistency, transparency, and verifiable specifications. STERLING EXIM applies disciplined pre-shipment inspection protocols to ensure every shipment aligns strictly with contractual parameters.
          </p>
        </div>

        {/* Infographic Overview Card */}
        <div className="bg-white rounded-sm border border-[#E8E3DA] p-8 sm:p-12 mb-16 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block">
                Verified Product Features
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E201E]">
                Everyday Luxury — Softness You Can Feel
              </h2>
              <p className="text-xs sm:text-sm text-[#575A57] leading-relaxed">
                As illustrated across our official catalogue documentation, our towels are constructed to deliver five verified operational attributes:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-[#F8F6F1] rounded-sm border border-[#E8E3DA]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1E201E] uppercase tracking-wider mb-1">
                    <ShieldCheck className="w-4 h-4 text-[#A88B68]" />
                    <span>100% Cotton</span>
                  </div>
                  <p className="text-[11px] text-[#575A57]">
                    Pure natural cotton loops for hypoallergenic comfort and gentle touch on skin.
                  </p>
                </div>

                <div className="p-4 bg-[#F8F6F1] rounded-sm border border-[#E8E3DA]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1E201E] uppercase tracking-wider mb-1">
                    <Sparkles className="w-4 h-4 text-[#A88B68]" />
                    <span>Ultra Soft & Plush</span>
                  </div>
                  <p className="text-[11px] text-[#575A57]">
                    Balanced yarn twist delivering luxurious softness without excessive bulk.
                  </p>
                </div>

                <div className="p-4 bg-[#F8F6F1] rounded-sm border border-[#E8E3DA]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1E201E] uppercase tracking-wider mb-1">
                    <Layers className="w-4 h-4 text-[#A88B68]" />
                    <span>Highly Absorbent</span>
                  </div>
                  <p className="text-[11px] text-[#575A57]">
                    Instant moisture wick with rapid drying cycle turnaround.
                  </p>
                </div>

                <div className="p-4 bg-[#F8F6F1] rounded-sm border border-[#E8E3DA]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1E201E] uppercase tracking-wider mb-1">
                    <CheckCircle2 className="w-4 h-4 text-[#A88B68]" />
                    <span>Durable & Long Lasting</span>
                  </div>
                  <p className="text-[11px] text-[#575A57]">
                    Fine weave construction engineered for repeated commercial laundry durability.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-square rounded-sm overflow-hidden border border-[#E8E3DA] bg-[#F0ECE4]">
              <Image
                src="/images/products/400gsm-slate-blue-ladder.webp"
                alt="Sterling Exim towel feature breakdown on ladder"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* 5-Step Inspection Process */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block mb-2">
              Quality Assurance
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1E201E]">
              Our 5-Stage Inspection Protocol
            </h2>
            <p className="text-xs sm:text-sm text-[#575A57] mt-2">
              Every production lot undergoes rigorous multi-checkpoint evaluation before export documentation is finalized.
            </p>
          </div>

          <div className="space-y-4">
            {inspectionSteps.map((item) => (
              <div
                key={item.step}
                className="luxury-card p-6 sm:p-7 bg-white rounded-sm border border-[#E8E3DA] flex flex-col sm:flex-row items-start sm:items-center gap-6"
              >
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#A88B68] shrink-0">
                  {item.step}
                </span>
                <div className="flex-1">
                  <h3 className="font-serif text-lg font-bold text-[#1E201E]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#575A57] mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="shrink-0 text-xs font-semibold uppercase tracking-wider text-[#A88B68] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verified Benchmark</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Commercial Documentation Request Hub */}
        <div className="bg-[#1E201E] text-white p-8 sm:p-12 rounded-sm mb-16 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#D8C8B2] font-semibold block">
                Technical Compliance & Audit Readiness
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
                Request Product Technical Data & Test Reports
              </h2>
              <p className="text-xs sm:text-sm text-[#B7AA98] leading-relaxed max-w-2xl">
                Commercial buyers, importers, and retail compliance managers may request batch-specific quality inspection sheets, fiber authenticity certificates, or mill audit document summaries for their procurement files.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs text-[#D8C8B2]">
                <span className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#A88B68]" />
                  Batch GSM Test Report
                </span>
                <span className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#A88B68]" />
                  AATCC Colorfastness Certificate
                </span>
                <span className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#A88B68]" />
                  Certificate of Origin (COO)
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link
                href="/contact?product=Quality%20Documentation%20Request"
                className="luxury-button-gold text-xs py-3.5 justify-center text-center shadow"
              >
                <span>Request Documentation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/downloads/sterling-exim-500-gsm-catalogue.pdf"
                download
                className="luxury-button-secondary text-xs py-3 justify-center text-center border-white/20 text-white hover:bg-white hover:text-[#1E201E]"
              >
                <Download className="w-4 h-4" />
                <span>Download Catalogue (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
