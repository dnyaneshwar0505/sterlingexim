'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Download,
  ShieldCheck,
  Maximize2,
  CheckCircle2,
  Box,
  Layers,
  Sparkles,
  PackagePlus,
  PackageCheck,
  FileCheck,
} from 'lucide-react';
import ImageLightbox from '@/components/ImageLightbox';
import EnquiryForm from '@/components/EnquiryForm';
import { Product } from '@/types';
import { useQuote } from '@/context/QuoteContext';

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [quantity, setQuantity] = useState(1200);
  const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const { addItem, openDrawer } = useQuote();

  const activeColor = product.colors[selectedColorIndex] || product.colors[0];
  const activeSize =
    product.specifications.standardSizes[selectedSizeIndex] ||
    product.specifications.standardSizes[0];

  // Primary active image based on selected color or gallery
  const [activeImageOverride, setActiveImageOverride] = useState<string | null>(null);

  const currentDisplayImage =
    activeImageOverride ||
    activeColor.benchImage ||
    activeColor.image ||
    product.heroImage;

  const handleAddToQuote = (isSample: boolean = false) => {
    addItem({
      productId: product.id,
      productName: product.name,
      slug: product.slug,
      gsm: product.gsm,
      color: activeColor.name,
      size: `${activeSize.name} (${activeSize.metric})`,
      quantity: isSample ? 1 : quantity,
      image: currentDisplayImage,
      isSampleRequest: isSample,
    });
    openDrawer();
  };

  // Build full gallery list for lightbox
  const allImages = [
    {
      url: currentDisplayImage,
      alt: `${product.name} - ${activeColor.name}`,
      caption: `${product.name} in ${activeColor.name}`,
    },
    ...product.gallery,
  ];

  const openLightboxAt = (url: string) => {
    const idx = allImages.findIndex((img) => img.url === url);
    setLightboxIndex(idx >= 0 ? idx : 0);
    setLightboxOpen(true);
  };

  return (
    <>
      <div className="bg-[#F8F6F1] py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-xs text-[#8E7F6C] mb-8">
            <Link href="/" className="hover:text-[#1E201E]">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#1E201E]">
              Products
            </Link>
            <span>/</span>
            <span className="text-[#1E201E] font-medium truncate max-w-xs">
              {product.name}
            </span>
          </nav>

          {/* Product Overview: Two-Column Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Gallery & Zoom (7 cols on lg) */}
            <div className="lg:col-span-7 space-y-4">
              {/* Main Featured Image Container */}
              <div className="relative aspect-square sm:aspect-[4/3] w-full rounded-sm overflow-hidden bg-white border border-[#E8E3DA] shadow-sm group">
                <Image
                  src={currentDisplayImage}
                  alt={`${product.name} - ${activeColor.name}`}
                  fill
                  priority
                  fetchPriority="high"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out cursor-pointer"
                  onClick={() => openLightboxAt(currentDisplayImage)}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />

                {/* Badges Overlay */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                  <span className="bg-[#1E201E] text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-sm shadow">
                    {typeof product.gsm === 'number' ? `${product.gsm} GSM` : product.gsm}
                  </span>
                  <span className="bg-white/95 text-[#1E201E] text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-sm border border-[#E8E3DA] shadow-sm">
                    100% Cotton
                  </span>
                </div>

                {/* Click to Zoom Pill */}
                <button
                  type="button"
                  onClick={() => openLightboxAt(currentDisplayImage)}
                  className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-[#1E201E] p-2.5 rounded-sm shadow-md transition-all flex items-center gap-1.5 text-xs font-medium"
                  aria-label="Enlarge image"
                >
                  <Maximize2 className="w-4 h-4 text-[#A88B68]" />
                  <span className="hidden sm:inline">Enlarge View</span>
                </button>
              </div>

              {/* Thumbnails Row */}
              <div className="flex items-center space-x-3 overflow-x-auto pb-2 pt-1">
                {product.gallery.map((img, idx) => {
                  const isSelected = currentDisplayImage === img.url;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setActiveImageOverride(img.url);
                      }}
                      className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-sm overflow-hidden border shrink-0 transition-all ${
                        isSelected
                          ? 'border-[#A88B68] ring-2 ring-[#A88B68] ring-offset-1'
                          : 'border-[#E8E3DA] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={img.url}
                        alt={img.alt}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Brochure Download Card */}
              {product.brochurePdf && (
                <div className="bg-white p-4 sm:p-5 rounded-sm border border-[#E8E3DA] flex items-center justify-between gap-4 mt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-[#F0ECE4] text-[#A88B68] flex items-center justify-center shrink-0">
                      <Download className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#1E201E] uppercase tracking-wider">
                        Official Technical Brochure
                      </h4>
                      <p className="text-[11px] text-[#575A57]">
                        Download complete PDF with photography and specifications
                      </p>
                    </div>
                  </div>
                  <a
                    href={product.brochurePdf}
                    download
                    className="luxury-button-secondary text-[11px] py-2 px-4 whitespace-nowrap bg-[#F8F6F1]"
                  >
                    <span>Download PDF</span>
                  </a>
                </div>
              )}
            </div>

            {/* Right Column: Specifications & Commercial Summary (5 cols on lg) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block mb-1">
                  {product.category}
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E201E] leading-tight">
                  {product.name}
                </h1>
                <p className="text-xs sm:text-sm text-[#8E7F6C] font-semibold tracking-wide mt-1.5">
                  {product.subtitle}
                </p>
              </div>

              <div className="p-4 bg-white rounded-sm border border-[#E8E3DA] text-xs text-[#575A57] leading-relaxed">
                {product.fullDescription}
              </div>

              {/* Color Selector */}
              {product.colors.length > 0 && (
                <div className="bg-white p-5 rounded-sm border border-[#E8E3DA] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#1E201E]">
                      Available Colorways ({product.colors.length}):
                    </span>
                    <span className="text-xs font-medium text-[#A88B68]">
                      Selected: <strong>{activeColor.name}</strong>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {product.colors.map((c, idx) => {
                      const isSelected = selectedColorIndex === idx;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => {
                            setSelectedColorIndex(idx);
                            setActiveImageOverride(null); // Return to color-specific shot
                          }}
                          className={`px-3 py-1.5 rounded-sm text-xs flex items-center gap-2 border transition-all ${
                            isSelected
                              ? 'border-[#1E201E] bg-[#F8F6F1] font-semibold text-[#1E201E] ring-1 ring-[#1E201E]'
                              : 'border-[#E8E3DA] bg-white text-[#575A57] hover:border-[#B7AA98]'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{c.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              <div className="bg-white p-5 rounded-sm border border-[#E8E3DA] space-y-3">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#1E201E] block">
                  Select Dimension / Size:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {product.specifications.standardSizes.map((size, idx) => {
                    const isSelected = selectedSizeIndex === idx;
                    return (
                      <button
                        key={size.name}
                        type="button"
                        onClick={() => setSelectedSizeIndex(idx)}
                        className={`p-2.5 rounded-sm text-left border transition-all ${
                          isSelected
                            ? 'border-[#1E201E] bg-[#F8F6F1] font-semibold text-[#1E201E] ring-1 ring-[#1E201E]'
                            : 'border-[#E8E3DA] bg-white text-[#575A57] hover:border-[#B7AA98]'
                        }`}
                      >
                        <strong className="block text-xs text-[#1E201E]">{size.name}</strong>
                        <span className="text-[11px] text-[#8E7F6C]">
                          {unitSystem === 'metric' ? size.metric : size.imperial}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Volume / Quantity Selector & Quotation Actions */}
              <div className="bg-white p-5 rounded-sm border border-[#E8E3DA] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#1E201E]">
                    Order Volume Requirement:
                  </span>
                  <span className="text-xs text-[#8E7F6C]">
                    ~{Math.ceil((quantity || 0) / 36)} Master Cartons
                  </span>
                </div>

                {/* Preset volume choices */}
                <div className="flex flex-wrap items-center gap-2">
                  {[500, 1200, 3000, 5000, 10000].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setQuantity(v)}
                      className={`px-3 py-1.5 text-xs rounded-sm border transition-colors ${
                        quantity === v
                          ? 'bg-[#1E201E] text-white font-semibold border-[#1E201E]'
                          : 'bg-[#F8F6F1] text-[#575A57] border-[#DDD5C9] hover:bg-[#E8E3DA]'
                      }`}
                    >
                      {v.toLocaleString()} pcs
                    </button>
                  ))}
                </div>

                {/* Custom Quantity Input: user can type any custom towel count */}
                <div className="pt-2 border-t border-[#F0ECE4] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="custom-quantity-input" className="text-[11px] uppercase tracking-wider font-semibold text-[#1E201E]">
                      Customize Order Quantity:
                    </label>
                    <span className="text-[10px] text-[#8E7F6C]">
                      Type any custom volume (min. 100 pcs)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => Math.max(100, (prev || 100) - ((prev || 100) > 1000 ? 500 : 100)))}
                      className="w-10 h-10 rounded-sm border border-[#DDD5C9] bg-[#F8F6F1] hover:bg-[#E8E3DA] text-[#1E201E] flex items-center justify-center font-bold text-base transition-colors shrink-0"
                      title="Decrease quantity"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>

                    <div className="relative flex-1">
                      <input
                        id="custom-quantity-input"
                        type="number"
                        min={100}
                        step={100}
                        value={quantity === 0 ? '' : quantity}
                        onChange={(e) => {
                          const val = e.target.value === '' ? 0 : parseInt(e.target.value, 10);
                          setQuantity(isNaN(val) ? 0 : Math.max(0, val));
                        }}
                        onBlur={() => {
                          if (!quantity || quantity < 100) setQuantity(100);
                        }}
                        placeholder="Enter custom quantity (e.g. 2500)"
                        className="w-full pl-3 pr-12 py-2 bg-white border border-[#DDD5C9] focus:border-[#1E201E] rounded-sm text-sm font-semibold text-[#1E201E] focus:outline-none font-mono"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#8E7F6C] pointer-events-none">
                        pcs
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setQuantity((prev) => (prev || 0) + ((prev || 0) >= 1000 ? 500 : 100))}
                      className="w-10 h-10 rounded-sm border border-[#DDD5C9] bg-[#F8F6F1] hover:bg-[#E8E3DA] text-[#1E201E] flex items-center justify-center font-bold text-base transition-colors shrink-0"
                      title="Increase quantity"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleAddToQuote(false)}
                    className="w-full sm:flex-1 luxury-button-primary text-xs py-3.5 justify-center shadow flex items-center gap-2"
                  >
                    <PackagePlus className="w-4 h-4 text-[#D8C8B2]" />
                    <span>+ Add {(quantity || 100).toLocaleString()} pcs to Quote</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddToQuote(true)}
                    className="w-full sm:w-auto luxury-button-secondary text-xs py-3.5 px-4 justify-center bg-[#F8F6F1] flex items-center gap-1.5 whitespace-nowrap"
                    title="Request physical fabric swatches and quality card"
                  >
                    <FileCheck className="w-4 h-4 text-[#A88B68]" />
                    <span>Request Sample Swatch</span>
                  </button>
                </div>
              </div>

              {/* Key Features List */}
              <div className="bg-white p-5 rounded-sm border border-[#E8E3DA] space-y-2.5">
                <h4 className="text-xs uppercase tracking-wider font-bold text-[#1E201E]">
                  Verified Product Highlights
                </h4>
                <div className="space-y-2 text-xs text-[#575A57]">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#A88B68] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Link to Bottom Form */}
              <div className="pt-1">
                <a
                  href="#enquiry-section"
                  className="w-full luxury-button-secondary text-xs py-3 justify-center text-[#575A57] bg-white border-[#DDD5C9] hover:text-[#1E201E]"
                >
                  <span>Or Fill Out Full Commercial Specification Form Below</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#A88B68]" />
                </a>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="mt-16 bg-white rounded-sm border border-[#E8E3DA] p-6 sm:p-10 shadow-sm">
            <div className="border-b border-[#E8E3DA] pb-4 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block">
                  Technical Data Sheet
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E201E] mt-1">
                  Detailed Product Specifications
                </h2>
              </div>
              <div className="flex items-center gap-1.5 bg-[#F8F6F1] p-1 rounded-sm border border-[#DDD5C9] self-start sm:self-auto">
                <span className="text-[10px] uppercase font-bold text-[#8E7F6C] px-2">Units:</span>
                <button
                  type="button"
                  onClick={() => setUnitSystem('metric')}
                  className={`px-2.5 py-1 text-xs rounded-xs font-semibold transition-colors ${
                    unitSystem === 'metric' ? 'bg-[#1E201E] text-white' : 'text-[#575A57] hover:text-[#1E201E]'
                  }`}
                >
                  Metric (cm / GSM)
                </button>
                <button
                  type="button"
                  onClick={() => setUnitSystem('imperial')}
                  className={`px-2.5 py-1 text-xs rounded-xs font-semibold transition-colors ${
                    unitSystem === 'imperial' ? 'bg-[#1E201E] text-white' : 'text-[#575A57] hover:text-[#1E201E]'
                  }`}
                >
                  Imperial (in / lbs)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 text-xs">
              <div className="flex justify-between py-2.5 border-b border-[#E8E3DA]/80">
                <span className="text-[#8E7F6C] uppercase tracking-wider font-semibold">
                  Material Composition
                </span>
                <span className="text-[#1E201E] font-medium text-right">
                  {product.specifications.material}
                </span>
              </div>

              <div className="flex justify-between py-2.5 border-b border-[#E8E3DA]/80">
                <span className="text-[#8E7F6C] uppercase tracking-wider font-semibold">
                  Fabric Weight (GSM)
                </span>
                <span className="text-[#1E201E] font-medium text-right">
                  {typeof product.gsm === 'number' ? `${product.gsm} GSM` : product.gsm}
                </span>
              </div>

              <div className="flex justify-between py-2.5 border-b border-[#E8E3DA]/80">
                <span className="text-[#8E7F6C] uppercase tracking-wider font-semibold">
                  Yarn Specification
                </span>
                <span className="text-[#1E201E] font-medium text-right">
                  {product.specifications.yarnType}
                </span>
              </div>

              <div className="flex justify-between py-2.5 border-b border-[#E8E3DA]/80">
                <span className="text-[#8E7F6C] uppercase tracking-wider font-semibold">
                  Weave Construction
                </span>
                <span className="text-[#1E201E] font-medium text-right">
                  {product.specifications.weave}
                </span>
              </div>

              <div className="flex justify-between py-2.5 border-b border-[#E8E3DA]/80">
                <span className="text-[#8E7F6C] uppercase tracking-wider font-semibold">
                  Border Styling
                </span>
                <span className="text-[#1E201E] font-medium text-right">
                  {product.specifications.border}
                </span>
              </div>

              <div className="flex justify-between py-2.5 border-b border-[#E8E3DA]/80">
                <span className="text-[#8E7F6C] uppercase tracking-wider font-semibold">
                  Standard Commercial MOQ
                </span>
                <span className="text-[#1E201E] font-medium text-right">
                  {product.specifications.moq}
                </span>
              </div>

              <div className="md:col-span-2 py-3 border-b border-[#E8E3DA]/80">
                <span className="text-[#8E7F6C] uppercase tracking-wider font-semibold block mb-2">
                  Standard Export Dimensions
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {product.specifications.standardSizes.map((size, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#F8F6F1] rounded-sm border border-[#E8E3DA] text-center"
                    >
                      <strong className="block text-[#1E201E] font-semibold">
                        {size.name}
                      </strong>
                      <span className="text-[#575A57]">
                        {size.metric} ({size.imperial})
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 py-3 border-b border-[#E8E3DA]/80">
                <span className="text-[#8E7F6C] uppercase tracking-wider font-semibold block mb-1">
                  Packaging Standards
                </span>
                <p className="text-[#575A57] leading-relaxed">
                  {product.specifications.packaging}
                </p>
              </div>

              <div className="md:col-span-2 py-3">
                <span className="text-[#8E7F6C] uppercase tracking-wider font-semibold block mb-1">
                  Customization & Private Label Options
                </span>
                <p className="text-[#575A57] leading-relaxed">
                  {product.specifications.customization}
                </p>
              </div>
            </div>
          </div>

          {/* Dedicated Pre-Selected Enquiry Form Section */}
          <div id="enquiry-section" className="mt-16 scroll-mt-24">
            <div className="text-center space-y-3 mb-10">
              <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold">
                Commercial Procurement
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1E201E]">
                Request a Proforma Quote for {product.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#575A57] max-w-xl mx-auto leading-relaxed">
                Submit your target order volumes, destination port, and packaging preferences. Our export desk will review your requirements and provide an itemized quote.
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <EnquiryForm initialProduct={product.name} sourcePage={product.slug} />
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Component */}
      <ImageLightbox
        images={allImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setLightboxIndex((prev) => (prev + 1) % allImages.length)}
        onPrev={() =>
          setLightboxIndex((prev) => (prev - 1 + allImages.length) % allImages.length)
        }
      />
    </>
  );
}
