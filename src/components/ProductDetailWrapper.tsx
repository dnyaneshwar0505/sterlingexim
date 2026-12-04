'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Package, ArrowLeft, Loader2 } from 'lucide-react';
import ProductDetailClient from '@/components/ProductDetailClient';
import { Product } from '@/types';
import { getProductBySlug, adminProductToPublicProduct } from '@/lib/productStore';

interface ProductDetailWrapperProps {
  initialProduct?: Product | null;
  slug: string;
}

export default function ProductDetailWrapper({ initialProduct, slug }: ProductDetailWrapperProps) {
  const [product, setProduct] = useState<Product | null>(initialProduct || null);
  const [loading, setLoading] = useState(!initialProduct);

  useEffect(() => {
    if (initialProduct) {
      setProduct(initialProduct);
      return;
    }

    async function load() {
      setLoading(true);
      try {
        const adminProd = await getProductBySlug(slug);
        if (adminProd && adminProd.status === 'published') {
          setProduct(adminProductToPublicProduct(adminProd));
        }
      } catch (err) {
        console.error('Error fetching product for slug:', slug, err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [initialProduct, slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] bg-[#F8F6F1] flex flex-col items-center justify-center py-20 text-[#8E7F6C]">
        <Loader2 className="w-8 h-8 text-[#A88B68] animate-spin mb-3" />
        <p className="text-xs uppercase tracking-wider font-semibold">
          Loading Towel Specifications...
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] bg-[#F8F6F1] flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="w-12 h-12 rounded-full bg-[#E8E3DA] text-[#8E7F6C] flex items-center justify-center mb-4">
          <Package className="w-6 h-6" />
        </div>
        <h1 className="font-serif text-2xl font-bold text-[#1E201E]">
          Product Unavailable
        </h1>
        <p className="text-xs text-[#575A57] mt-1.5 max-w-md">
          This product is currently unpublished or not found in our international catalogue.
        </p>
        <div className="pt-4">
          <Link
            href="/products"
            className="luxury-button-primary text-xs py-2.5 px-6 inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Product Catalogue</span>
          </Link>
        </div>
      </div>
    );
  }

  return <ProductDetailClient product={product} />;
}
