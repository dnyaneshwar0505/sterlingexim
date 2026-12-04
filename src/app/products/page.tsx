'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Download,
  SlidersHorizontal,
  ArrowRight,
  ShieldCheck,
  Check,
  Search,
  X,
  Sparkles,
} from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { Product } from '@/types';
import { getPublishedProducts, adminProductToPublicProduct } from '@/lib/productStore';

export default function ProductsPage() {
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(products);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGsm, setSelectedGsm] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');

  useEffect(() => {
    async function load() {
      try {
        const live = await getPublishedProducts();
        if (live && live.length > 0) {
          setCatalogProducts(live.map(adminProductToPublicProduct));
        }
      } catch (err) {
        console.error('Failed to load published products:', err);
      }
    }
    load();

    const handleUpdate = () => {
      load();
    };

    window.addEventListener('sterling_products_updated', handleUpdate);
    return () => window.removeEventListener('sterling_products_updated', handleUpdate);
  }, []);

  // Collect unique colors across all products
  const availableColors = useMemo(() => {
    const colorSet = new Set<string>();
    catalogProducts.forEach((p) => {
      p.colors.forEach((c) => colorSet.add(c.name));
    });
    return Array.from(colorSet);
  }, [catalogProducts]);

  const filteredProducts = useMemo(() => {
    return catalogProducts.filter((p) => {
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesSubtitle = p.subtitle.toLowerCase().includes(q);
        const matchesDesc = p.shortDescription.toLowerCase().includes(q) || p.fullDescription.toLowerCase().includes(q);
        const matchesGsm = `${p.gsm}`.includes(q);
        const matchesFeatures = p.features.some((f) => f.toLowerCase().includes(q));
        const matchesColors = p.colors.some((c) => c.name.toLowerCase().includes(q));
        if (!matchesName && !matchesSubtitle && !matchesDesc && !matchesGsm && !matchesFeatures && !matchesColors) {
          return false;
        }
      }

      // GSM filter
      if (selectedGsm !== 'all') {
        if (selectedGsm === '400' && p.gsm !== 400) return false;
        if (selectedGsm === '500' && p.gsm !== 500) return false;
        if (selectedGsm === 'classic' && p.id !== 'prod-classic-maroon') return false;
        if (selectedGsm === 'milky-white' && p.id !== 'prod-milky-white') return false;
      }

      // Color filter
      if (selectedColor !== 'all') {
        const hasColor = p.colors.some((c) => c.name === selectedColor);
        if (!hasColor) return false;
      }

      return true;
    });
  }, [searchQuery, selectedGsm, selectedColor]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedGsm('all');
    setSelectedColor('all');
  };

  const hasActiveFilters = searchQuery !== '' || selectedGsm !== 'all' || selectedColor !== 'all';

  return (
    <div className="bg-[#F8F6F1] min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumb & Title */}
        <div className="max-w-3xl space-y-4 mb-12">
          <div className="flex items-center space-x-2 text-xs text-[#8E7F6C]">
            <Link href="/" className="hover:text-[#1E201E]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#1E201E] font-medium">Products</span>
          </div>

          <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block">
            Commercial Terry Linen Portfolio
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1E201E] tracking-tight">
            Our Towel Collection
          </h1>
          <p className="text-sm sm:text-base text-[#575A57] leading-relaxed">
            Crafted exclusively from 100% natural long-staple cotton, our terry towels are tailored for commercial longevity, rapid moisture absorption, and refined hospitality presentation. Available in distinct grammages and versatile colorways.
          </p>
        </div>

        {/* Search & Filter Controls Bar */}
        <div className="bg-white p-5 sm:p-6 rounded-sm border border-[#E8E3DA] mb-10 shadow-sm space-y-5">
          {/* Search Row */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#8E7F6C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by towel name, GSM, colorway (e.g. Slate Blue, Terracotta, Maroon), or specification..."
              className="w-full pl-10 pr-10 py-2.5 text-xs bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] placeholder-[#8E7F6C]/70 focus:outline-none focus:border-[#A88B68] focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E7F6C] hover:text-[#1E201E] p-1"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Pills Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1 border-t border-[#E8E3DA]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#1E201E] flex items-center gap-1.5 mr-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#A88B68]" />
                GSM Series:
              </span>

              <button
                type="button"
                onClick={() => setSelectedGsm('all')}
                className={`text-xs px-3 py-1.5 rounded-sm transition-colors uppercase tracking-wider font-medium ${
                  selectedGsm === 'all'
                    ? 'bg-[#1E201E] text-white'
                    : 'bg-[#F0ECE4] text-[#575A57] hover:bg-[#E8E3DA]'
                }`}
              >
                All Weights
              </button>

              <button
                type="button"
                onClick={() => setSelectedGsm('400')}
                className={`text-xs px-3 py-1.5 rounded-sm transition-colors uppercase tracking-wider font-medium ${
                  selectedGsm === '400'
                    ? 'bg-[#1E201E] text-white'
                    : 'bg-[#F0ECE4] text-[#575A57] hover:bg-[#E8E3DA]'
                }`}
              >
                400 GSM
              </button>

              <button
                type="button"
                onClick={() => setSelectedGsm('500')}
                className={`text-xs px-3 py-1.5 rounded-sm transition-colors uppercase tracking-wider font-medium ${
                  selectedGsm === '500'
                    ? 'bg-[#1E201E] text-white'
                    : 'bg-[#F0ECE4] text-[#575A57] hover:bg-[#E8E3DA]'
                }`}
              >
                500 GSM Luxury
              </button>

              <button
                type="button"
                onClick={() => setSelectedGsm('milky-white')}
                className={`text-xs px-3 py-1.5 rounded-sm transition-colors uppercase tracking-wider font-medium ${
                  selectedGsm === 'milky-white'
                    ? 'bg-[#1E201E] text-white'
                    : 'bg-[#F0ECE4] text-[#575A57] hover:bg-[#E8E3DA]'
                }`}
              >
                Milky White Hotel
              </button>

              <button
                type="button"
                onClick={() => setSelectedGsm('classic')}
                className={`text-xs px-3 py-1.5 rounded-sm transition-colors uppercase tracking-wider font-medium ${
                  selectedGsm === 'classic'
                    ? 'bg-[#1E201E] text-white'
                    : 'bg-[#F0ECE4] text-[#575A57] hover:bg-[#E8E3DA]'
                }`}
              >
                Classic Maroon
              </button>
            </div>

            {/* Color Filter Dropdown */}
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#1E201E]">
                Color:
              </span>
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="text-xs px-3 py-1.5 bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] focus:outline-none focus:border-[#A88B68]"
              >
                <option value="all">All Colorways</option>
                {availableColors.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs text-[#A88B68] hover:text-[#8A6E4C] underline font-medium ml-2"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#8E7F6C] pt-2 border-t border-[#E8E3DA]/60">
            <span>
              Showing <strong className="text-[#1E201E]">{filteredProducts.length}</strong> towel collections
            </span>
            <span className="hidden sm:inline text-[11px] text-[#A88B68]">
              All items available for Container Sourcing (FCL) & Trial Batches
            </span>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-sm border border-[#E8E3DA] space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-[#F0ECE4] text-[#8E7F6C] flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#1E201E]">
              No Products Match Your Criteria
            </h3>
            <p className="text-xs text-[#575A57] max-w-sm mx-auto">
              Try adjusting your search query, clearing the color filter, or resetting all filters.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="luxury-button-primary text-xs py-2 px-5 inline-block"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Catalogues Download Section */}
        <div className="mt-16 bg-white rounded-sm border border-[#E8E3DA] p-8 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#A88B68] font-bold block">
                Official PDF Downloads
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E201E]">
                Download Verified Product Catalogues
              </h2>
              <p className="text-xs sm:text-sm text-[#575A57] leading-relaxed">
                Review complete high-resolution photography, dimension charts, color palettes, and packaging specifications in our official brochures.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs text-[#8E7F6C]">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#A88B68]" />
                  400 GSM Technical Catalogue
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#A88B68]" />
                  500 GSM Luxury Catalogue
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-[#A88B68]" />
                  Classic Dobby Brochure
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="/downloads/sterling-exim-milky-white-catalogue.pdf"
                download
                className="luxury-button-secondary text-xs py-3 justify-center bg-[#F8F6F1]"
              >
                <Download className="w-4 h-4 text-[#A88B68]" />
                <span>Milky White Hotel Catalogue (PDF)</span>
              </a>
              <a
                href="/downloads/sterling-exim-400-gsm-catalogue.pdf"
                download
                className="luxury-button-secondary text-xs py-3 justify-center bg-[#F8F6F1]"
              >
                <Download className="w-4 h-4 text-[#A88B68]" />
                <span>400 GSM Catalogue (PDF)</span>
              </a>
              <a
                href="/downloads/sterling-exim-500-gsm-catalogue.pdf"
                download
                className="luxury-button-secondary text-xs py-3 justify-center bg-[#F8F6F1]"
              >
                <Download className="w-4 h-4 text-[#A88B68]" />
                <span>500 GSM Catalogue (PDF)</span>
              </a>
              <a
                href="/downloads/sterling-exim-luxury-maroon-catalogue.pdf"
                download
                className="luxury-button-secondary text-xs py-3 justify-center bg-[#F8F6F1]"
              >
                <Download className="w-4 h-4 text-[#A88B68]" />
                <span>Classic Maroon Catalogue (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bespoke / Custom Specification Callout */}
        <div className="mt-16 sm:mt-20 bg-[#1E201E] text-white p-8 sm:p-10 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs uppercase tracking-widest text-[#D8C8B2] font-semibold">
              Bespoke Manufacturing & Trade
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold">
              Require Custom GSM, Dimensions, or Private Label Packaging?
            </h3>
            <p className="text-xs sm:text-sm text-[#B7AA98] leading-relaxed">
              We coordinate custom yarn counts, custom pantone dye lots, woven brand labels, and container stuffing for commercial import programs.
            </p>
          </div>

          <Link
            href="/contact?product=Custom%20Specification"
            className="luxury-button-gold text-xs py-3 px-6 whitespace-nowrap"
          >
            <span>Inquire About Custom Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
