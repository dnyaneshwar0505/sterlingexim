'use client';

import React, { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types';
import { products as defaultProducts } from '@/data/products';
import { getPublishedProducts, adminProductToPublicProduct } from '@/lib/productStore';

interface HomeProductGridProps {
  initialProducts?: Product[];
}

export default function HomeProductGrid({ initialProducts = defaultProducts }: HomeProductGridProps) {
  const [items, setItems] = useState<Product[]>(initialProducts);

  useEffect(() => {
    async function load() {
      try {
        const live = await getPublishedProducts();
        if (live && live.length > 0) {
          setItems(live.map(adminProductToPublicProduct));
        }
      } catch (err) {
        console.error('Failed to load dynamic products on homepage:', err);
      }
    }

    load();

    const handleUpdate = () => {
      load();
    };

    window.addEventListener('sterling_products_updated', handleUpdate);
    return () => window.removeEventListener('sterling_products_updated', handleUpdate);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
