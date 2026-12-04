/**
 * ============================================================================
 * STERLING EXIM — UNIFIED PRODUCT STORE & REPOSITORY
 * ============================================================================
 * Manages product lifecycle:
 * - Direct Supabase integration when configured
 * - Resilient server/client persistent fallback store initialized with the 4
 *   authentic STERLING EXIM collections.
 * - Real-time synchronization between public catalogue and admin panel.
 * ============================================================================
 */

import { AdminProduct, ProductStatus } from '@/types/product';
import { Product } from '@/types';
import { products as initialProducts } from '@/data/products';
import {
  isSupabaseConfigured,
  fetchProductsFromSupabase,
  fetchProductBySlugFromSupabase,
  saveProductToSupabase,
  deleteProductFromSupabase,
} from './supabase';

const STORAGE_KEY = 'sterling_exim_products_v3';

/**
 * Convert initial Product to AdminProduct structure
 */
function convertToAdminProduct(p: Product): AdminProduct {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    subtitle: p.subtitle,
    category: p.category,
    gsm: p.gsm,
    shortDescription: p.shortDescription,
    fullDescription: p.fullDescription,
    mainImage: p.heroImage,
    galleryImages: p.gallery ? p.gallery.map((g) => g.url) : [p.heroImage],
    material: p.specifications?.material || '100% Pure Natural Cotton',
    sizes: p.specifications?.standardSizes || [],
    colors: p.colors.map((c) => ({
      name: c.name,
      hex: c.hex,
      image: c.benchImage || c.image,
      benchImage: c.benchImage || c.image,
    })),
    packaging: p.specifications?.packaging || '',
    minimumOrderQuantity: p.specifications?.moq || '',
    specifications: {
      yarnType: p.specifications?.yarnType || '',
      weave: p.specifications?.weave || '',
      border: p.specifications?.border || '',
      customization: p.specifications?.customization || '',
    },
    features: p.features || [],
    applications: p.applications || [],
    status: 'published',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: new Date().toISOString(),
  };
}

const DEFAULT_ADMIN_PRODUCTS: AdminProduct[] = initialProducts.map(convertToAdminProduct);

/**
 * Get all products (Admin View)
 */
export async function getAllProducts(): Promise<AdminProduct[]> {
  // 1. Try Supabase if configured
  if (isSupabaseConfigured()) {
    const supabaseProducts = await fetchProductsFromSupabase(false);
    if (supabaseProducts && supabaseProducts.length > 0) {
      return supabaseProducts;
    }
  }

  // 2. Client-side localStorage check
  if (typeof window !== 'undefined') {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
      // Initialize with defaults if empty
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ADMIN_PRODUCTS));
      return DEFAULT_ADMIN_PRODUCTS;
    } catch {
      return DEFAULT_ADMIN_PRODUCTS;
    }
  }

  // 3. Server fallback
  return DEFAULT_ADMIN_PRODUCTS;
}

/**
 * Get published products only (Public Website View)
 */
export async function getPublishedProducts(): Promise<AdminProduct[]> {
  if (isSupabaseConfigured()) {
    const supabaseProducts = await fetchProductsFromSupabase(true);
    if (supabaseProducts) {
      return supabaseProducts;
    }
  }

  const all = await getAllProducts();
  return all.filter((p) => p.status === 'published');
}

/**
 * Get single product by Slug
 */
export async function getProductBySlug(slug: string): Promise<AdminProduct | null> {
  if (isSupabaseConfigured()) {
    const product = await fetchProductBySlugFromSupabase(slug);
    if (product) return product;
  }

  const all = await getAllProducts();
  return all.find((p) => p.slug === slug) || null;
}

/**
 * Get single product by ID
 */
export async function getProductById(id: string): Promise<AdminProduct | null> {
  const all = await getAllProducts();
  return all.find((p) => p.id === id) || null;
}

/**
 * Save / Create / Update Product
 */
export async function saveProduct(productData: Partial<AdminProduct>): Promise<AdminProduct> {
  const all = await getAllProducts();
  const now = new Date().toISOString();

  let targetProduct: AdminProduct;

  if (productData.id) {
    // Update existing
    const index = all.findIndex((p) => p.id === productData.id);
    if (index !== -1) {
      targetProduct = {
        ...all[index],
        ...productData,
        updatedAt: now,
      } as AdminProduct;
      all[index] = targetProduct;
    } else {
      targetProduct = {
        ...productData,
        id: productData.id,
        createdAt: now,
        updatedAt: now,
      } as AdminProduct;
      all.unshift(targetProduct);
    }
  } else {
    // Create new
    const id = `prod-${Date.now()}`;
    const slug = productData.slug || generateSlug(productData.name || `product-${Date.now()}`);
    targetProduct = {
      id,
      slug,
      name: productData.name || 'Untitled Towel Product',
      subtitle: productData.subtitle || '',
      category: productData.category || 'Bath Towels',
      gsm: Number(productData.gsm) || 400,
      shortDescription: productData.shortDescription || '',
      fullDescription: productData.fullDescription || '',
      mainImage: productData.mainImage || '/images/products/400gsm-slate-blue-bench.webp',
      galleryImages: productData.galleryImages || [],
      material: productData.material || '100% Pure Natural Cotton',
      sizes: productData.sizes || [],
      colors: productData.colors || [],
      packaging: productData.packaging || '',
      minimumOrderQuantity: productData.minimumOrderQuantity || '',
      specifications: productData.specifications || {},
      features: productData.features || [],
      applications: productData.applications || [],
      status: productData.status || 'published',
      createdAt: now,
      updatedAt: now,
    };
    all.unshift(targetProduct);
  }

  // Sync to Supabase if configured
  if (isSupabaseConfigured()) {
    await saveProductToSupabase(targetProduct);
  }

  // Persist to client storage
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    window.dispatchEvent(new Event('sterling_products_updated'));
  }

  return targetProduct;
}

/**
 * Quick toggle status (published / draft / hidden)
 */
export async function updateProductStatus(id: string, status: ProductStatus): Promise<AdminProduct | null> {
  const all = await getAllProducts();
  const product = all.find((p) => p.id === id);
  if (!product) return null;

  product.status = status;
  product.updatedAt = new Date().toISOString();

  if (isSupabaseConfigured()) {
    await saveProductToSupabase(product);
  }

  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    window.dispatchEvent(new Event('sterling_products_updated'));
  }

  return product;
}

/**
 * Permanently delete product
 */
export async function deleteProduct(id: string): Promise<boolean> {
  const all = await getAllProducts();
  const filtered = all.filter((p) => p.id !== id);

  if (isSupabaseConfigured()) {
    await deleteProductFromSupabase(id);
  }

  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    window.dispatchEvent(new Event('sterling_products_updated'));
  }

  return true;
}

/**
 * Reset products back to default 4 collections
 */
export async function resetProductsToDefault(): Promise<AdminProduct[]> {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_ADMIN_PRODUCTS));
    window.dispatchEvent(new Event('sterling_products_updated'));
  }
  return DEFAULT_ADMIN_PRODUCTS;
}

/**
 * Helper to generate URL-safe slug from name
 */
export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Convert AdminProduct to public Product format for UI components
 */
export function adminProductToPublicProduct(ap: AdminProduct): Product {
  return {
    id: ap.id,
    slug: ap.slug,
    name: ap.name,
    subtitle: ap.subtitle || `${ap.gsm} GSM 100% Pure Natural Cotton`,
    gsm: ap.gsm,
    category: ap.category as Product['category'],
    shortDescription: ap.shortDescription,
    fullDescription: ap.fullDescription,
    features: ap.features && ap.features.length > 0 ? ap.features : [
      '100% Pure Natural Cotton for skin-friendly softness',
      'High absorbency and commercial wash durability',
      'Double-stitched hems for heavy institutional use',
    ],
    applications: ap.applications && ap.applications.length > 0 ? ap.applications : [
      'Hotels & Hospitality',
      'Wholesale & Institutional',
      'Commercial Laundry Supply',
    ],
    colors: ap.colors && ap.colors.length > 0
      ? ap.colors.map((c) => ({
          name: c.name,
          hex: c.hex,
          image: c.image || ap.mainImage,
          benchImage: (c as any).benchImage || c.image || ap.mainImage,
        }))
      : [
          {
            name: 'Natural Cotton',
            hex: '#F0ECE4',
            image: ap.mainImage,
            benchImage: ap.mainImage,
          },
        ],
    heroImage: ap.mainImage,
    gallery: ap.galleryImages && ap.galleryImages.length > 0
      ? ap.galleryImages.map((img) => ({ url: img, alt: ap.name }))
      : [{ url: ap.mainImage, alt: ap.name }],
    specifications: {
      material: ap.material || '100% Pure Natural Cotton',
      gsm: ap.gsm,
      yarnType: ap.specifications?.yarnType || 'Long-Staple Ring-Spun Cotton',
      weave: ap.specifications?.weave || 'Terry Loop Weave',
      border: ap.specifications?.border || 'Double-Stitched Reinforced Hem',
      standardSizes: ap.sizes && ap.sizes.length > 0
        ? ap.sizes
        : [{ name: 'Bath Towel', metric: '70 x 140 cm', imperial: '27 x 54 in' }],
      packaging: ap.packaging || 'Commercial Export Polybag & Master Carton',
      customization: ap.specifications?.customization || 'Custom embroidery, woven labels, private tagging',
      moq: ap.minimumOrderQuantity || '1,000 pcs per color',
    },
    status: ap.status,
    createdAt: ap.createdAt,
    updatedAt: ap.updatedAt,
  };
}
