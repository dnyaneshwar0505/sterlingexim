export type BuyerType =
  | 'Importer'
  | 'Wholesaler'
  | 'Distributor'
  | 'Retailer'
  | 'Hotel / Hospitality Business'
  | 'Gym / Fitness Chain'
  | 'Spa / Wellness Resort'
  | 'Other Commercial Business';

export interface ProductColor {
  name: string;
  hex: string;
  image: string;
  benchImage?: string;
  ladderImage?: string;
}

export interface ProductSpecification {
  material: string;
  gsm: number | string;
  yarnType: string;
  weave: string;
  border: string;
  standardSizes: { name: string; metric: string; imperial: string }[];
  packaging: string;
  customization: string;
  moq: string;
}

export * from './product';

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  gsm: number;
  category: 'Bath Towels' | 'Hospitality Towels' | 'Luxury Collection' | 'Hotel & Spa Collection' | string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  applications: string[];
  colors: ProductColor[];
  heroImage: string;
  gallery: { url: string; alt: string; caption?: string }[];
  specifications: ProductSpecification;
  brochurePdf?: string;
  featured?: boolean;
  status?: 'published' | 'draft' | 'hidden';
  createdAt?: string;
  updatedAt?: string;
}

export interface QuoteItem {
  id: string;
  productId: string;
  productName: string;
  slug: string;
  gsm: number;
  color: string;
  size: string;
  quantity: number;
  isSampleRequest?: boolean;
  image?: string;
}

export interface EnquiryRecord {
  referenceId: string;
  fullName: string;
  companyName: string;
  email: string;
  phone?: string;
  country?: string;
  buyerType: string;
  productOfInterest: string;
  estimatedQuantity: string;
  preferredSpecifications?: string;
  message?: string;
  sourcePage?: string;
  receivedAt: string;
  status: 'NEW_UNASSIGNED' | 'QUOTED' | 'SAMPLE_DISPATCHED' | 'CLOSED';
  items?: QuoteItem[];
  incoterm?: string;
  destinationPort?: string;
}

