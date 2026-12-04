import type { Metadata } from 'next';
import ProductDetailWrapper from '@/components/ProductDetailWrapper';
import JsonLd from '@/components/JsonLd';
import { products } from '@/data/products';
import { getProductBySlug, adminProductToPublicProduct } from '@/lib/productStore';
import { buildProductJsonLd, buildBreadcrumbJsonLd } from '@/lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  let product = products.find((p) => p.slug === slug);

  if (!product) {
    const dynamicProd = await getProductBySlug(slug);
    if (dynamicProd && dynamicProd.status === 'published') {
      product = adminProductToPublicProduct(dynamicProd);
    }
  }

  if (!product) {
    return {
      title: 'Product Not Found',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: {
      absolute: `${product.name} | STERLING EXIM`,
    },
    description: product.shortDescription,
    keywords: [
      product.name,
      `${product.gsm} GSM bath towel`,
      `wholesale ${product.category}`,
      '100% cotton terry towel exporter India',
    ],
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | STERLING EXIM`,
      description: product.shortDescription,
      url: `/products/${product.slug}`,
      images: [
        {
          url: product.heroImage,
          width: 1240,
          height: 1240,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  let product = products.find((p) => p.slug === slug) || null;

  if (!product) {
    const dynamicProd = await getProductBySlug(slug);
    if (dynamicProd && dynamicProd.status === 'published') {
      product = adminProductToPublicProduct(dynamicProd);
    }
  }

  return (
    <>
      {product && (
        <JsonLd
          data={[
            buildProductJsonLd(product),
            buildBreadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Products', path: '/products' },
              { name: product.name, path: `/products/${product.slug}` },
            ]),
          ]}
        />
      )}
      <ProductDetailWrapper initialProduct={product} slug={slug} />
    </>
  );
}
