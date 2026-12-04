import { companyConfig } from '@/data/company';
import { Product } from '@/types';
import { FAQItem } from '@/data/faqs';

export const SITE_URL = 'https://www.sterlingexim.com';

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: companyConfig.name,
    legalName: companyConfig.legalName,
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${companyConfig.logoFull}`,
    },
    image: `${SITE_URL}/images/hero/hero-maroon-stack.jpg`,
    description: companyConfig.fullDescription,
    email: companyConfig.contact.email,
    telephone: companyConfig.contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: companyConfig.contact.address.street,
      addressLocality: companyConfig.contact.address.city,
      addressRegion: companyConfig.contact.address.state,
      postalCode: companyConfig.contact.address.postalCode,
      addressCountry: 'IN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: companyConfig.contact.phone,
        email: companyConfig.contact.email,
        contactType: 'sales',
        areaServed: 'Worldwide',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    sameAs: companyConfig.social.linkedin ? [companyConfig.social.linkedin] : [],
  };
}

export function buildWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'STERLING EXIM',
    description:
      'International towel sourcing, wholesale supply, and export specialist supplying 100% cotton terry bath towels, luxury dobby collections, and commercial hospitality linens worldwide.',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    inLanguage: 'en',
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildProductJsonLd(product: Product) {
  const imageUrls = [
    product.heroImage,
    ...(product.gallery?.map((g) => g.url) || []),
  ]
    .filter(Boolean)
    .map((u) => (u.startsWith('http') ? u : `${SITE_URL}${u}`));

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${SITE_URL}/products/${product.slug}#product`,
    name: product.name,
    description: product.fullDescription || product.shortDescription,
    sku: product.id,
    mpn: product.slug,
    category: product.category,
    material: product.specifications?.material || '100% Pure Natural Cotton',
    image: Array.from(new Set(imageUrls)),
    brand: {
      '@type': 'Brand',
      name: 'STERLING EXIM',
    },
    manufacturer: {
      '@id': `${SITE_URL}/#organization`,
    },
    color: product.colors?.map((c) => c.name).join(', '),
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'GSM Weight',
        value: `${product.gsm} GSM`,
      },
      {
        '@type': 'PropertyValue',
        name: 'Weave',
        value: product.specifications?.weave || 'Terry Loop Weave',
      },
      {
        '@type': 'PropertyValue',
        name: 'Border Style',
        value: product.specifications?.border || 'Dobby Border',
      },
      {
        '@type': 'PropertyValue',
        name: 'Minimum Order Quantity',
        value: product.specifications?.moq || '1,200 pcs per color',
      },
    ],
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/products/${product.slug}`,
      availability: 'https://schema.org/InStock',
      businessFunction: 'http://purl.org/goodrelations/v1#Sell',
      seller: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
  };
}

export function buildFaqJsonLd(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
