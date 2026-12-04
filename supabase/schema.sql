-- ============================================================================
-- STERLING EXIM — SUPABASE DATABASE SCHEMA & SECURITY POLICIES
-- ============================================================================
-- Complete SQL migration script to initialize:
-- 1. Products Table (PostgreSQL)
-- 2. Row Level Security (RLS) Policies
-- 3. Storage Bucket & Policies for Product Photographs
-- 4. Initial Seed Data (4 Verified STERLING EXIM Towel Collections)
-- ============================================================================

-- Enable pgcrypto / uuid extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. PRODUCTS TABLE
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  subtitle TEXT DEFAULT '',
  category TEXT NOT NULL,
  gsm INTEGER NOT NULL CHECK (gsm > 0),
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  main_image TEXT NOT NULL,
  gallery_images TEXT[] DEFAULT '{}',
  material TEXT NOT NULL DEFAULT '100% Pure Natural Cotton',
  sizes JSONB DEFAULT '[]'::jsonb,
  colours JSONB DEFAULT '[]'::jsonb,
  packaging TEXT DEFAULT '',
  minimum_order_quantity TEXT DEFAULT '',
  specifications JSONB DEFAULT '{}'::jsonb,
  features TEXT[] DEFAULT '{}',
  applications TEXT[] DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft', 'hidden')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Indexing for fast search and slug lookups
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_products_status ON public.products(status);
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category);
CREATE INDEX IF NOT EXISTS idx_products_gsm ON public.products(gsm);

-- Auto-update updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_products_updated_at ON public.products;
CREATE TRIGGER set_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- 2. ROW LEVEL SECURITY (RLS)
-- ----------------------------------------------------------------------------
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Policy 1: Public visitors can ONLY read published products
CREATE POLICY "Public visitors can only view published products"
  ON public.products
  FOR SELECT
  TO anon, authenticated
  USING (status = 'published');

-- Policy 2: Authenticated administrators have full CRUD permissions
CREATE POLICY "Admins have full access to all product records"
  ON public.products
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policy 3: Service role key bypass for server-side management
CREATE POLICY "Service role full access"
  ON public.products
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ----------------------------------------------------------------------------
-- 3. STORAGE BUCKET FOR PRODUCT PHOTOGRAPHS
-- ----------------------------------------------------------------------------
-- Note: Run in Supabase SQL editor to create storage bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-images',
  'product-images',
  true,
  10485760, -- 10MB limit per image
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO NOTHING;

-- Storage Policy: Public Read Access
CREATE POLICY "Public Read Access for Product Images"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'product-images');

-- Storage Policy: Authenticated Admin Upload Access
CREATE POLICY "Admin Upload Access for Product Images"
  ON storage.objects
  FOR INSERT
  TO authenticated, service_role
  WITH CHECK (bucket_id = 'product-images');

-- Storage Policy: Authenticated Admin Delete Access
CREATE POLICY "Admin Delete Access for Product Images"
  ON storage.objects
  FOR DELETE
  TO authenticated, service_role
  USING (bucket_id = 'product-images');

-- ----------------------------------------------------------------------------
-- 4. SEED DATA (INITIAL 4 VERIFIED STERLING EXIM COLLECTIONS)
-- ----------------------------------------------------------------------------
INSERT INTO public.products (
  id,
  slug,
  name,
  subtitle,
  category,
  gsm,
  short_description,
  full_description,
  main_image,
  gallery_images,
  material,
  sizes,
  colours,
  packaging,
  minimum_order_quantity,
  features,
  applications,
  status
) VALUES
(
  '40000000-0000-0000-0000-000000000001',
  '400-gsm-everyday-luxury-bath-towel',
  '400 GSM Everyday Luxury Bath Towel',
  'Fast-Drying 100% Cotton with Double Satin Dobby Border',
  'Bath Towels',
  400,
  'Engineered for everyday high-frequency laundering, balanced softness, and quick turnaround. Features a signature double-stripe dobby border and durable double-stitched hems.',
  'Crafted from 100% pure long-staple ring-spun cotton, this series features a classic dual-stripe satin dobby border that adds understated elegance in commercial settings. The fine weave construction ensures minimal linting, dimensional stability through continuous institutional wash cycles, and robust tensile strength.',
  '/images/products/400gsm-slate-blue-bench.webp',
  ARRAY[
    '/images/products/400gsm-slate-blue-bench.webp',
    '/images/products/400gsm-slate-blue-folded.webp',
    '/images/products/400gsm-slate-blue-ladder.webp',
    '/images/products/400gsm-terracotta-bench.webp'
  ],
  '100% Pure Natural Long-Staple Cotton',
  '[{"name":"Bath Towel","metric":"70 x 140 cm","imperial":"27 x 54 in"},{"name":"Hand Towel","metric":"40 x 75 cm","imperial":"16 x 30 in"},{"name":"Face Towel","metric":"30 x 30 cm","imperial":"12 x 12 in"}]'::jsonb,
  '[{"name":"Slate Blue","hex":"#5C768D"},{"name":"Tuscan Terracotta","hex":"#C97A5E"},{"name":"Sunset Coral Red","hex":"#D95D5B"},{"name":"Blush Pink","hex":"#E598A8"},{"name":"Royal Cobalt Blue","hex":"#2752B3"}]'::jsonb,
  'Individual polybag packaging, 24 pcs per export master carton.',
  '1,000 pcs per color (Flexible for initial consignments)',
  ARRAY[
    '100% Pure Natural Cotton for skin-friendly softness',
    'Ultra Soft & Plush handfeel without excess bulk',
    'High Absorbency with rapid moisture release',
    'Durable & Long Lasting double-needle side stitching'
  ],
  ARRAY[
    'Hotels & Boutique Stays',
    'Gyms & Fitness Centers',
    'Beach Clubs & Water Resorts',
    'Retail Department Stores'
  ],
  'published'
),
(
  '50000000-0000-0000-0000-000000000002',
  '500-gsm-premium-plush-bath-towel',
  '500 GSM Premium Plush Bath Towel',
  'Commercial Luxury Density with Triple Satin Dobby Border',
  'Luxury Collection',
  500,
  'High-density 500 GSM terry engineered for luxury hospitality and premium domestic collections. Maximum absorbency, deep cloud-like pile, and triple satin dobby accents.',
  'The flagship 500 GSM collection provides heavy, indulgent towel density while preserving practical dry times. Woven using low-twist combed cotton yarns that maximize exposed surface area for rapid moisture absorption.',
  '/images/products/500gsm-folded-stacks.webp',
  ARRAY[
    '/images/products/500gsm-folded-stacks.webp',
    '/images/products/500gsm-bathroom-setting.webp',
    '/images/products/500gsm-navy-white-accent.webp'
  ],
  '100% Combed Long-Staple Cotton',
  '[{"name":"Bath Towel","metric":"70 x 140 cm","imperial":"27 x 54 in"},{"name":"Bath Sheet (Jumbo)","metric":"90 x 180 cm","imperial":"35 x 70 in"},{"name":"Hand Towel","metric":"40 x 75 cm","imperial":"16 x 30 in"}]'::jsonb,
  '[{"name":"Classic Navy","hex":"#1E2C48"},{"name":"Deep Maroon","hex":"#5E1925"},{"name":"Forest Pine Green","hex":"#243C2E"},{"name":"Warm Ivory","hex":"#F8F6F1"}]'::jsonb,
  'Individual polybag with barcode tags, 18 pcs per export master carton.',
  '1,000 pcs per color',
  ARRAY[
    'Dense 500 GSM construction for cloud-like softness',
    'Combed Cotton Yarn for low lint and maximum absorbency',
    'Triple Satin Dobby Border for luxury aesthetics',
    'Vat dyed for superior colorfastness against chlorine'
  ],
  ARRAY[
    'Luxury 4 & 5-Star Hotel Suites',
    'Premium Spa & Wellness Retreats',
    'Private Label Brand Merchandising'
  ],
  'published'
),
(
  '60000000-0000-0000-0000-000000000003',
  'classic-dobby-maroon-bath-towel',
  'Classic Dobby Maroon Bath Towel',
  'Signature Deep Wine Red Terry with Diamond Geometric Header',
  'Hospitality Towels',
  450,
  'A distinguished deep maroon collection featuring an intricate diamond geometric dobby header. Colorfast reactive dyeing tested against commercial laundering.',
  'Engineered for premium hospitality suites, heritage hotels, and boutique wellness destinations. The rich maroon shade is achieved through advanced reactive dye processes that resist fading.',
  '/images/products/maroon-bath-towel-ladder.webp',
  ARRAY[
    '/images/products/maroon-bath-towel-ladder.webp',
    '/images/products/maroon-dobby-border-macro.webp',
    '/images/products/maroon-rolled-spa.webp'
  ],
  '100% Natural Cotton with Diamond Dobby Accent',
  '[{"name":"Bath Towel","metric":"70 x 140 cm","imperial":"27 x 54 in"},{"name":"Hand Towel","metric":"40 x 75 cm","imperial":"16 x 30 in"}]'::jsonb,
  '[{"name":"Classic Deep Maroon","hex":"#631B2A"},{"name":"Wine Crimson","hex":"#4D121E"}]'::jsonb,
  'Moisture-barrier export polywrap, 20 pcs per master carton.',
  '1,000 pcs per color',
  ARRAY[
    'Vibrant Maroon reactive dye with high washfastness rating',
    'Diamond geometric dobby border',
    'Fast-absorbing 100% natural ring-spun cotton loops',
    'Reinforced double-stitched perimeter hems'
  ],
  ARRAY[
    'Heritage & Boutique Hotels',
    'Executive Lounges & Luxury Spa Suites',
    'Wholesale Hospitality Supply'
  ],
  'published'
),
(
  '70000000-0000-0000-0000-000000000004',
  'milky-white-hotel-spa-bath-towel',
  'Milky White Hotel & Spa Bath Towel',
  'Commercial Bleach-Safe Natural Cotton with Champagne Dobby',
  'Hotel & Spa Collection',
  500,
  'The quintessential international hotel towel. Optical brightened, chlorine bleach safe, and tested across continuous institutional wash cycles.',
  'Designed for premier hotel chains, cruise lines, and luxury day spas where pristine white presentation is paramount. Bleach-resistant optical brighteners guarantee that the pure milky white color remains vibrant through continuous thermal wash cycles.',
  '/images/products/milky-white-bed-stack.webp',
  ARRAY[
    '/images/products/milky-white-bed-stack.webp',
    '/images/products/milky-white-bath-rack.webp',
    '/images/products/milky-white-texture-macro.webp'
  ],
  '100% Optical Brightened Hotel-Grade Cotton',
  '[{"name":"Bath Towel","metric":"70 x 140 cm","imperial":"27 x 54 in"},{"name":"Bath Sheet (Jumbo)","metric":"90 x 180 cm","imperial":"35 x 70 in"},{"name":"Hand Towel","metric":"40 x 75 cm","imperial":"16 x 30 in"},{"name":"Bath Mat","metric":"50 x 80 cm","imperial":"20 x 31 in"}]'::jsonb,
  '[{"name":"Milky Pure White","hex":"#FFFFFF"}]'::jsonb,
  'Heavy-gauge dustproof export packing, 24 pcs per carton.',
  '1,200 pcs per order',
  ARRAY[
    'Bleach-safe optical white construction',
    'Dual subtle champagne satin dobby header',
    'Institutional laundry cycle tested (50+ commercial washes)',
    '100% natural long-staple cotton for zero skin irritation'
  ],
  ARRAY[
    'Luxury 5-Star Hotel Chains',
    'Cruise Line & Resort Linens',
    'Medical Spas & Aesthetic Clinics'
  ],
  'published'
)
ON CONFLICT (slug) DO NOTHING;
