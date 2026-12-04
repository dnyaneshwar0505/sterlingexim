import type { Metadata } from 'next';
import ProductDetailWrapper from '@/components/ProductDetailWrapper';
import { products } from '@/data/products';
import { getProductBySlug, adminProductToPublicProduct } from '@/lib/productStore';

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
      title: 'Product Not Found | STERLING EXIM',
    };
  }

  return {
    title: `${product.name} | STERLING EXIM`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | STERLING EXIM`,
      description: product.shortDescription,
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

  return <ProductDetailWrapper initialProduct={product} slug={slug} />;
}
