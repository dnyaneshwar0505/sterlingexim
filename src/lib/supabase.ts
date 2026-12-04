/**
 * ============================================================================
 * STERLING EXIM — SUPABASE CLIENT & REST ADAPTER
 * ============================================================================
 * Provides direct, zero-dependency Supabase integration for:
 * 1. Product Database (PostgreSQL / REST)
 * 2. Supabase Storage (product-images bucket)
 * 3. Supabase Auth (Admin login & JWT verification)
 *
 * If environment variables are not set, isSupabaseConfigured() returns false,
 * allowing the application to gracefully use the persistent local store.
 * ============================================================================
 */

import { AdminProduct } from '@/types/product';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export function isSupabaseConfigured(): boolean {
  return Boolean(
    SUPABASE_URL &&
    SUPABASE_URL.startsWith('http') &&
    SUPABASE_ANON_KEY &&
    SUPABASE_ANON_KEY.length > 20
  );
}

export function getSupabaseHeaders(useServiceRole = false): Record<string, string> {
  const key = useServiceRole && SUPABASE_SERVICE_ROLE_KEY ? SUPABASE_SERVICE_ROLE_KEY : SUPABASE_ANON_KEY;
  return {
    'apikey': key,
    'Authorization': `Bearer ${key}`,
    'Content-Type': 'application/json',
    'Prefer': 'return=representation',
  };
}

/**
 * Fetch all products from Supabase
 */
export async function fetchProductsFromSupabase(publishedOnly = false): Promise<AdminProduct[] | null> {
  if (!isSupabaseConfigured()) return null;

  try {
    let url = `${SUPABASE_URL}/rest/v1/products?select=*&order=created_at.desc`;
    if (publishedOnly) {
      url += '&status=eq.published';
    }

    const res = await fetch(url, {
      method: 'GET',
      headers: getSupabaseHeaders(),
      cache: 'no-store',
    });

    if (!res.ok) {
      console.warn('[Supabase] Failed to fetch products:', res.status, await res.text());
      return null;
    }

    const data = await res.json();
    return data.map(transformSupabaseRowToProduct);
  } catch (err) {
    console.error('[Supabase] Network error fetching products:', err);
    return null;
  }
}

/**
 * Fetch a single product by slug or id from Supabase
 */
export async function fetchProductBySlugFromSupabase(slug: string): Promise<AdminProduct | null> {
  if (!isSupabaseConfigured()) return null;

  try {
    const url = `${SUPABASE_URL}/rest/v1/products?slug=eq.${encodeURIComponent(slug)}&select=*&limit=1`;
    const res = await fetch(url, {
      method: 'GET',
      headers: getSupabaseHeaders(),
      cache: 'no-store',
    });

    if (!res.ok) return null;
    const data = await res.json();
    if (!data || data.length === 0) return null;
    return transformSupabaseRowToProduct(data[0]);
  } catch (err) {
    console.error('[Supabase] Error fetching product by slug:', err);
    return null;
  }
}

/**
 * Upsert product into Supabase
 */
export async function saveProductToSupabase(product: AdminProduct): Promise<AdminProduct | null> {
  if (!isSupabaseConfigured()) return null;

  try {
    const row = transformProductToSupabaseRow(product);
    const url = `${SUPABASE_URL}/rest/v1/products`;

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        ...getSupabaseHeaders(true),
        'Prefer': 'resolution=merge-duplicates,return=representation',
      },
      body: JSON.stringify(row),
    });

    if (!res.ok) {
      console.error('[Supabase] Error saving product:', res.status, await res.text());
      return null;
    }

    const data = await res.json();
    return data && data[0] ? transformSupabaseRowToProduct(data[0]) : product;
  } catch (err) {
    console.error('[Supabase] Network error saving product:', err);
    return null;
  }
}

/**
 * Delete product from Supabase
 */
export async function deleteProductFromSupabase(id: string): Promise<boolean> {
  if (!isSupabaseConfigured()) return false;

  try {
    const url = `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(id)}`;
    const res = await fetch(url, {
      method: 'DELETE',
      headers: getSupabaseHeaders(true),
    });
    return res.ok;
  } catch (err) {
    console.error('[Supabase] Error deleting product:', err);
    return false;
  }
}

/**
 * Upload image to Supabase Storage (product-images bucket)
 */
export async function uploadImageToSupabase(
  fileBuffer: Blob | Uint8Array | ArrayBuffer | string | any,
  fileName: string,
  contentType = 'image/jpeg'
): Promise<string | null> {
  if (!isSupabaseConfigured()) return null;

  try {
    const safeName = `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    const url = `${SUPABASE_URL}/storage/v1/object/product-images/${safeName}`;

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_SERVICE_ROLE_KEY || SUPABASE_ANON_KEY}`,
        'Content-Type': contentType,
        'x-upsert': 'true',
      },
      body: fileBuffer as BodyInit,
    });

    if (!res.ok) {
      console.error('[Supabase Storage] Failed to upload image:', res.status, await res.text());
      return null;
    }

    // Public URL
    return `${SUPABASE_URL}/storage/v1/object/public/product-images/${safeName}`;
  } catch (err) {
    console.error('[Supabase Storage] Network error uploading image:', err);
    return null;
  }
}

/**
 * Supabase Auth: Sign in with Email & Password
 */
export async function signInWithSupabase(email: string, password: string):Promise<{
  token?: string;
  user?: { email: string; id: string };
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { error: 'Supabase credentials not configured' };
  }

  try {
    const url = `${SUPABASE_URL}/auth/v1/token?grant_type=password`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (!res.ok || data.error) {
      return { error: data.error_description || data.msg || 'Authentication failed' };
    }

    return {
      token: data.access_token,
      user: { email: data.user.email, id: data.user.id },
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Network error during login';
    return { error: errorMsg };
  }
}

// ----------------------------------------------------------------------------
// Helpers: Data Mappers
// ----------------------------------------------------------------------------

function transformSupabaseRowToProduct(row: Record<string, unknown>): AdminProduct {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    subtitle: row.subtitle ? String(row.subtitle) : '',
    category: String(row.category),
    gsm: Number(row.gsm) || 400,
    shortDescription: String(row.short_description || row.description || ''),
    fullDescription: String(row.full_description || row.description || ''),
    mainImage: String(row.main_image || ''),
    galleryImages: Array.isArray(row.gallery_images) ? row.gallery_images : [],
    material: String(row.material || '100% Pure Natural Cotton'),
    sizes: Array.isArray(row.sizes) ? row.sizes : [],
    colors: Array.isArray(row.colours) ? row.colours : (Array.isArray(row.colors) ? row.colors : []),
    packaging: String(row.packaging || ''),
    minimumOrderQuantity: row.minimum_order_quantity ? String(row.minimum_order_quantity) : '',
    specifications: (row.specifications && typeof row.specifications === 'object') ? row.specifications as Record<string, string> : {},
    features: Array.isArray(row.features) ? row.features : [],
    applications: Array.isArray(row.applications) ? row.applications : [],
    status: (row.status === 'published' || row.status === 'draft' || row.status === 'hidden') ? row.status : 'published',
    createdAt: String(row.created_at || new Date().toISOString()),
    updatedAt: String(row.updated_at || new Date().toISOString()),
  };
}

function transformProductToSupabaseRow(product: AdminProduct): Record<string, unknown> {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    subtitle: product.subtitle || '',
    category: product.category,
    gsm: product.gsm,
    short_description: product.shortDescription,
    full_description: product.fullDescription,
    main_image: product.mainImage,
    gallery_images: product.galleryImages || [],
    material: product.material,
    sizes: product.sizes || [],
    colours: product.colors || [],
    packaging: product.packaging,
    minimum_order_quantity: product.minimumOrderQuantity || '',
    specifications: product.specifications || {},
    features: product.features || [],
    applications: product.applications || [],
    status: product.status,
    updated_at: new Date().toISOString(),
  };
}
