'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShoppingBag, Check } from 'lucide-react';
import { Product } from '@/types';
import { useQuote } from '@/context/QuoteContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem, openDrawer } = useQuote();

  const activeColor = product.colors[selectedColorIndex] || product.colors[0];
  const activeImage =
    activeColor?.benchImage || activeColor?.image || product.heroImage;

  const handleQuickAddQuote = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      productName: product.name,
      slug: product.slug,
      gsm: product.gsm,
      color: activeColor?.name || 'Natural Cotton',
      size: product.specifications?.standardSizes?.[0]?.name || 'Bath Towel (70 x 140 cm)',
      quantity: 1200,
      image: activeImage,
      isSampleRequest: false,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
    openDrawer();
  };

  return (
    <div className="group flex flex-col h-full bg-[#141514] rounded-sm border border-[#242624] hover:border-[#C5A265]/50 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.8)] overflow-hidden">
      {/* Product Image Area: Clean, Uncluttered, Editorial Presentation */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0C0D0C]">
        <Link
          href={`/products/${product.slug}`}
          className="block w-full h-full relative"
          aria-label={`View ${product.name} specifications`}
        >
          <Image
            src={activeImage}
            alt={`${product.name} - ${activeColor?.name || 'Towel'}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center group-hover:scale-104 transition-transform duration-700 ease-out"
            loading="lazy"
          />
        </Link>
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Refined Kicker: GSM & Weave / Category */}
          <div className="flex items-center justify-between text-[10px] tracking-[0.16em] uppercase font-bold text-[#C5A265] mb-2">
            <span>
              {typeof product.gsm === 'number' ? `${product.gsm} GSM` : product.gsm} &bull; 100% PURE COTTON
            </span>
            <span className="text-[#8E8E8E] font-normal text-[9px] tracking-wider">
              {product.category}
            </span>
          </div>

          {/* Product Name */}
          <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#C5A265] transition-colors leading-snug line-clamp-1">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>

          {/* Subtitle */}
          <p className="text-xs text-[#9E9E9E] mt-1 line-clamp-1 leading-normal font-light">
            {product.subtitle}
          </p>

          {/* Color Swatches / Tone Selector in Body (NOT blocking photo!) */}
          <div className="mt-4 pt-3 border-t border-[#222422] flex items-center justify-between min-h-[28px]">
            {product.colors && product.colors.length > 1 ? (
              <>
                <span className="text-[10px] uppercase tracking-wider text-[#A8A8A8] font-medium truncate max-w-[130px]">
                  {activeColor?.name}
                </span>
                <div className="flex items-center gap-1.5">
                  {product.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setSelectedColorIndex(idx);
                      }}
                      title={c.name}
                      aria-label={`Select ${c.name}`}
                      className={`w-3.5 h-3.5 rounded-full border transition-all duration-200 ${
                        selectedColorIndex === idx
                          ? 'ring-2 ring-[#C5A265] ring-offset-1 ring-offset-[#141514] scale-110 border-transparent'
                          : 'border-white/30 hover:scale-110 hover:border-white'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between w-full text-[10px] uppercase tracking-wider">
                <span className="text-[#8E8E8E]">Tone</span>
                <span className="text-[#C5A265] font-semibold">{activeColor?.name || 'Natural Cotton'}</span>
              </div>
            )}
          </div>

          {/* Clean Key Specifications */}
          <div className="mt-2.5 pt-2.5 border-t border-[#222422] flex items-center justify-between text-[11px] text-[#8E8E8E]">
            <span className="truncate max-w-[140px]" title={product.specifications?.border}>
              Border:{' '}
              <span className="text-white font-normal">
                {product.specifications?.border
                  ? product.specifications.border.split(' ').slice(0, 2).join(' ')
                  : 'Dobby'}
              </span>
            </span>
            <span>
              MOQ:{' '}
              <span className="text-[#C5A265] font-semibold">
                {product.specifications?.moq ? product.specifications.moq.split(' ')[0] : '1,200'} pcs
              </span>
            </span>
          </div>
        </div>

        {/* Action CTAs in Logo Noir & Gold */}
        <div className="pt-4 mt-4 border-t border-[#222422] grid grid-cols-2 gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="w-full py-2.5 px-3 text-center rounded-xs text-[11px] font-semibold tracking-wider uppercase text-white bg-[#1E201E] hover:bg-[#262826] border border-[#333633] hover:border-[#C5A265]/50 transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Details</span>
            <ArrowRight className="w-3 h-3 text-[#C5A265]" />
          </Link>

          <button
            type="button"
            onClick={handleQuickAddQuote}
            className="w-full py-2.5 px-3 text-center rounded-xs text-[11px] font-bold tracking-wider uppercase text-[#121312] bg-[#C5A265] hover:bg-[#D4AF37] transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-98"
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#121312]" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 text-[#121312]" />
                <span>+ Quote</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
