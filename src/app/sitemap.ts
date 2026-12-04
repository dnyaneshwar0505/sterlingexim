import { MetadataRoute } from 'next';
import { products } from '@/data/products';
import { getPublishedProducts } from '@/lib/productStore';
import { SITE_URL } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  let productEntries: { slug: string; updatedAt?: string }[] = products.map((p) => ({
    slug: p.slug,
    updatedAt: p.updatedAt,
  }));

  try {
    const liveProducts = await getPublishedProducts();
    if (liveProducts && liveProducts.length > 0) {
      const merged = new Map<string, { slug: string; updatedAt?: string }>();
      for (const p of productEntries) merged.set(p.slug, p);
      for (const lp of liveProducts) {
        if (lp.slug) merged.set(lp.slug, { slug: lp.slug, updatedAt: lp.updatedAt });
      }
      productEntries = Array.from(merged.values());
    }
  } catch {
    // Fallback to static products
  }

  const productRoutes: MetadataRoute.Sitemap = productEntries.map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    lastModified: product.updatedAt ? new Date(product.updatedAt) : now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/quality`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  return [...staticRoutes, ...productRoutes];
}
