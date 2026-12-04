export type ProductStatus = 'published' | 'draft' | 'hidden';

export interface ProductSizeOption {
  name: string;
  metric: string;
  imperial: string;
}

export interface ProductColorOption {
  name: string;
  hex: string;
  image?: string;
}

export interface AdminProduct {
  id: string;
  slug: string;
  name: string;
  subtitle?: string;
  category: string;
  gsm: number;
  shortDescription: string;
  fullDescription: string;
  mainImage: string;
  galleryImages: string[];
  material: string;
  sizes: ProductSizeOption[];
  colors: ProductColorOption[];
  packaging: string;
  minimumOrderQuantity?: string;
  specifications?: Record<string, string>;
  features?: string[];
  applications?: string[];
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFormData {
  name: string;
  subtitle?: string;
  category: string;
  gsm: number | string;
  shortDescription: string;
  fullDescription: string;
  mainImage: string;
  galleryImages: string[];
  material: string;
  sizes: ProductSizeOption[];
  colors: ProductColorOption[];
  packaging: string;
  minimumOrderQuantity?: string;
  features: string[];
  applications: string[];
  status: ProductStatus;
}
