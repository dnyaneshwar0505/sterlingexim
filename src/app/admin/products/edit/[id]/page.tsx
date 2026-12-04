'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Image as ImageIcon,
  Check,
  X,
  ExternalLink,
} from 'lucide-react';
import AdminGuard from '@/components/admin/AdminGuard';
import { ProductFormData, ProductStatus, ProductSizeOption, ProductColorOption, AdminProduct } from '@/types/product';
import { getProductById, saveProduct } from '@/lib/productStore';

const PRESET_CATEGORIES = [
  'Bath Towels',
  'Hospitality Towels',
  'Luxury Collection',
  'Hotel & Spa Collection',
  'Hand & Face Towels',
  'Pool & Beach Towels',
];

const PRESET_SIZES: ProductSizeOption[] = [
  { name: 'Bath Towel', metric: '70 x 140 cm', imperial: '27 x 54 in' },
  { name: 'Bath Sheet (Jumbo)', metric: '90 x 180 cm', imperial: '35 x 70 in' },
  { name: 'Hand Towel', metric: '40 x 75 cm', imperial: '16 x 30 in' },
  { name: 'Face Towel / Washcloth', metric: '30 x 30 cm', imperial: '12 x 12 in' },
];

const PRESET_COLORS: ProductColorOption[] = [
  { name: 'Classic Maroon', hex: '#631B2A' },
  { name: 'Milky White', hex: '#FFFFFF' },
  { name: 'Slate Blue', hex: '#5C768D' },
  { name: 'Tuscan Terracotta', hex: '#C97A5E' },
  { name: 'Sunset Coral Red', hex: '#D95D5B' },
  { name: 'Royal Cobalt Blue', hex: '#2752B3' },
  { name: 'Blush Pink', hex: '#E598A8' },
  { name: 'Charcoal Grey', hex: '#2E3033' },
];

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params?.id as string;

  const [loadingProduct, setLoadingProduct] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [originalProduct, setOriginalProduct] = useState<AdminProduct | null>(null);

  // Form State
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    subtitle: '',
    category: 'Bath Towels',
    gsm: 450,
    shortDescription: '',
    fullDescription: '',
    mainImage: '',
    galleryImages: [],
    material: '100% Pure Natural Cotton',
    sizes: [],
    colors: [],
    packaging: '',
    minimumOrderQuantity: '',
    features: [],
    applications: [],
    status: 'published',
  });

  const [customColorName, setCustomColorName] = useState('');
  const [customColorHex, setCustomColorHex] = useState('#A88B68');

  // Load existing product
  useEffect(() => {
    async function load() {
      if (!productId) return;
      setLoadingProduct(true);
      const prod = await getProductById(productId);
      if (!prod) {
        setError(`Product with ID "${productId}" not found.`);
      } else {
        setOriginalProduct(prod);
        setFormData({
          name: prod.name,
          subtitle: prod.subtitle || '',
          category: prod.category,
          gsm: prod.gsm,
          shortDescription: prod.shortDescription,
          fullDescription: prod.fullDescription,
          mainImage: prod.mainImage,
          galleryImages: prod.galleryImages || [],
          material: prod.material,
          sizes: prod.sizes || [],
          colors: prod.colors || [],
          packaging: prod.packaging || '',
          minimumOrderQuantity: prod.minimumOrderQuantity || '',
          features: prod.features || [],
          applications: prod.applications || [],
          status: prod.status,
        });
      }
      setLoadingProduct(false);
    }
    load();
  }, [productId]);

  // Main Image upload
  const handleMainImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setFormData((prev) => ({ ...prev, mainImage: result }));
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  // Additional Gallery Images upload
  const handleGalleryUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setFormData((prev) => ({
          ...prev,
          galleryImages: [...prev.galleryImages, result],
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveGalleryImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== index),
    }));
  };

  const handleToggleSize = (size: ProductSizeOption) => {
    setFormData((prev) => {
      const exists = prev.sizes.some((s) => s.name === size.name);
      if (exists) {
        return { ...prev, sizes: prev.sizes.filter((s) => s.name !== size.name) };
      } else {
        return { ...prev, sizes: [...prev.sizes, size] };
      }
    });
  };

  const handleToggleColor = (color: ProductColorOption) => {
    setFormData((prev) => {
      const exists = prev.colors.some((c) => c.name === color.name);
      if (exists) {
        return { ...prev, colors: prev.colors.filter((c) => c.name !== color.name) };
      } else {
        return { ...prev, colors: [...prev.colors, color] };
      }
    });
  };

  const handleAddCustomColor = () => {
    if (!customColorName.trim()) return;
    const newColor: ProductColorOption = {
      name: customColorName.trim(),
      hex: customColorHex,
    };
    setFormData((prev) => ({
      ...prev,
      colors: [...prev.colors, newColor],
    }));
    setCustomColorName('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) {
      setError('Product Name is required.');
      return;
    }
    if (!formData.gsm || Number(formData.gsm) <= 0) {
      setError('A valid GSM weight is required.');
      return;
    }
    if (!formData.mainImage) {
      setError('Main Product Image is required.');
      return;
    }

    setSaving(true);

    try {
      await saveProduct({
        ...formData,
        id: productId,
        slug: originalProduct?.slug,
        gsm: Number(formData.gsm),
        fullDescription: formData.fullDescription || formData.shortDescription,
      });

      router.push('/admin/dashboard');
    } catch {
      setError('Failed to update product. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loadingProduct) {
    return (
      <AdminGuard>
        <div className="py-20 text-center text-[#8E7F6C] text-xs">
          <Loader2 className="w-8 h-8 text-[#A88B68] animate-spin mx-auto mb-3" />
          <span>Loading product details...</span>
        </div>
      </AdminGuard>
    );
  }

  if (!originalProduct && error) {
    return (
      <AdminGuard>
        <div className="max-w-md mx-auto py-12 text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-rose-400 mx-auto" />
          <h2 className="font-serif text-xl font-bold text-white">Product Not Found</h2>
          <p className="text-xs text-[#8E7F6C]">{error}</p>
          <Link href="/admin/dashboard" className="luxury-button-secondary text-xs py-2 px-4 border-[#333633] text-white inline-block">
            Return to Dashboard
          </Link>
        </div>
      </AdminGuard>
    );
  }

  return (
    <AdminGuard>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Breadcrumb Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#232423]">
          <div className="space-y-1">
            <Link
              href="/admin/dashboard"
              className="inline-flex items-center gap-1.5 text-xs text-[#8E7F6C] hover:text-[#D8C8B2] transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Products</span>
            </Link>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Edit Product: {formData.name}
            </h1>
            <p className="text-xs text-[#B7AA98]">
              Update specifications, photographs, and visibility for this towel collection.
            </p>
          </div>

          {originalProduct && originalProduct.status === 'published' && (
            <a
              href={`/products/${originalProduct.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm text-xs text-[#D8C8B2] hover:text-white bg-white/5 border border-white/10 self-start sm:self-auto"
            >
              <span>View Live Product</span>
              <ExternalLink className="w-3 h-3 text-[#A88B68]" />
            </a>
          )}
        </div>

        {error && (
          <div className="p-4 rounded-sm bg-rose-950/40 border border-rose-800/40 flex items-start gap-3 text-rose-300 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: General Details */}
          <div className="bg-[#161716] border border-[#2C2E2C] p-6 rounded-sm space-y-6">
            <div className="border-b border-[#232423] pb-3">
              <h2 className="font-serif text-lg font-bold text-white">
                1. General Product Details
              </h2>
              <p className="text-xs text-[#8E7F6C]">
                Core identification, categorization, and commercial description.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Name */}
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Product Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-sm text-white focus:outline-none focus:border-[#A88B68]"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Product Category <span className="text-rose-400">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-sm text-white focus:outline-none focus:border-[#A88B68]"
                >
                  {PRESET_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* GSM */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Grammage / GSM (Weight) <span className="text-rose-400">*</span>
                </label>
                <input
                  type="number"
                  required
                  min="200"
                  max="1200"
                  step="10"
                  value={formData.gsm}
                  onChange={(e) => setFormData({ ...formData, gsm: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-sm text-white focus:outline-none focus:border-[#A88B68]"
                />
              </div>

              {/* Subtitle */}
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Subtitle / Highlight Tagline
                </label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-sm text-white focus:outline-none focus:border-[#A88B68]"
                />
              </div>

              {/* Short Description */}
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Short Description (Shown on Catalogue Cards) <span className="text-rose-400">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white focus:outline-none focus:border-[#A88B68]"
                />
              </div>

              {/* Full Description */}
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Full Description & Commercial Overview
                </label>
                <textarea
                  rows={4}
                  value={formData.fullDescription}
                  onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white focus:outline-none focus:border-[#A88B68]"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Product Photography */}
          <div className="bg-[#161716] border border-[#2C2E2C] p-6 rounded-sm space-y-6">
            <div className="border-b border-[#232423] pb-3">
              <h2 className="font-serif text-lg font-bold text-white">
                2. Product Photographs
              </h2>
              <p className="text-xs text-[#8E7F6C]">
                Replace or add additional photography for this collection.
              </p>
            </div>

            {/* Main Image */}
            <div className="space-y-3">
              <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold">
                Main Featured Image <span className="text-rose-400">*</span>
              </label>

              {formData.mainImage ? (
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="relative w-48 aspect-[4/3] rounded-sm overflow-hidden border border-[#A88B68]/50 bg-black">
                    <Image
                      src={formData.mainImage}
                      alt="Main product"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/15 rounded text-xs text-[#D8C8B2] transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Replace Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleMainImageUpload}
                        className="hidden"
                      />
                    </label>
                    <p className="text-[11px] text-[#8E7F6C]">
                      Uploading a new file will replace the current featured image.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed border-[#333633] rounded-sm p-6 text-center bg-[#0F100F]">
                  <label className="cursor-pointer inline-flex items-center gap-2 luxury-button-gold text-xs py-2 px-4 shadow">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleMainImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              )}
            </div>

            {/* Gallery Images */}
            <div className="space-y-3 pt-4 border-t border-[#232423]">
              <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold">
                Additional Gallery Photos ({formData.galleryImages.length} uploaded)
              </label>

              {formData.galleryImages.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
                  {formData.galleryImages.map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-sm overflow-hidden border border-[#2C2E2C] bg-black">
                      <Image
                        src={img}
                        alt={`Gallery ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveGalleryImage(idx)}
                        className="absolute top-1.5 right-1.5 p-1 bg-black/80 hover:bg-rose-900 text-white rounded-full transition-colors"
                        title="Remove photo"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <label className="cursor-pointer inline-flex items-center gap-2 luxury-button-secondary text-xs py-2 px-4 border-[#333633] text-white">
                <Plus className="w-3.5 h-3.5" />
                <span>Upload More Gallery Photos</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleGalleryUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Section 3: Material & Trade Specs */}
          <div className="bg-[#161716] border border-[#2C2E2C] p-6 rounded-sm space-y-6">
            <div className="border-b border-[#232423] pb-3">
              <h2 className="font-serif text-lg font-bold text-white">
                3. Specifications, Sizing & Colors
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Material / Composition
                </label>
                <input
                  type="text"
                  value={formData.material}
                  onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white focus:outline-none focus:border-[#A88B68]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Minimum Order Quantity (MOQ)
                </label>
                <input
                  type="text"
                  value={formData.minimumOrderQuantity}
                  onChange={(e) => setFormData({ ...formData, minimumOrderQuantity: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white focus:outline-none focus:border-[#A88B68]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Packaging Details
                </label>
                <input
                  type="text"
                  value={formData.packaging}
                  onChange={(e) => setFormData({ ...formData, packaging: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white focus:outline-none focus:border-[#A88B68]"
                />
              </div>
            </div>

            {/* Standard Sizes */}
            <div className="space-y-3 pt-3 border-t border-[#232423]">
              <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold">
                Available Dimensions & Sizes
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PRESET_SIZES.map((sz) => {
                  const selected = formData.sizes.some((s) => s.name === sz.name);
                  return (
                    <button
                      key={sz.name}
                      type="button"
                      onClick={() => handleToggleSize(sz)}
                      className={`flex items-center justify-between p-3 rounded-sm border text-left text-xs transition-colors ${
                        selected
                          ? 'bg-[#A88B68]/15 border-[#A88B68] text-white'
                          : 'bg-[#0F100F] border-[#2C2E2C] text-[#8E7F6C] hover:border-white/20'
                      }`}
                    >
                      <div>
                        <span className="font-semibold block text-white">{sz.name}</span>
                        <span className="text-[11px] text-[#8E7F6C]">{sz.metric} ({sz.imperial})</span>
                      </div>
                      <div className={`w-4 h-4 rounded-sm border flex items-center justify-center ${
                        selected ? 'bg-[#A88B68] border-[#A88B68] text-white' : 'border-[#333633]'
                      }`}>
                        {selected && <Check className="w-3 h-3" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Colors */}
            <div className="space-y-3 pt-3 border-t border-[#232423]">
              <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold">
                Available Colorways
              </label>
              <div className="flex flex-wrap gap-2">
                {PRESET_COLORS.map((col) => {
                  const selected = formData.colors.some((c) => c.name === col.name);
                  return (
                    <button
                      key={col.name}
                      type="button"
                      onClick={() => handleToggleColor(col)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs transition-colors ${
                        selected
                          ? 'bg-white/10 border-[#A88B68] text-white font-semibold'
                          : 'bg-[#0F100F] border-[#2C2E2C] text-[#8E7F6C] hover:text-white'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name}</span>
                      {selected && <Check className="w-3 h-3 text-[#A88B68]" />}
                    </button>
                  );
                })}
              </div>

              {/* Add Custom Color Input */}
              <div className="pt-2 flex items-center gap-3">
                <input
                  type="text"
                  placeholder="Custom color name..."
                  value={customColorName}
                  onChange={(e) => setCustomColorName(e.target.value)}
                  className="px-3 py-1.5 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white placeholder-[#575A57] focus:outline-none focus:border-[#A88B68]"
                />
                <input
                  type="color"
                  value={customColorHex}
                  onChange={(e) => setCustomColorHex(e.target.value)}
                  className="w-8 h-8 rounded-sm cursor-pointer border border-[#333633] bg-transparent"
                  title="Pick custom hex color"
                />
                <button
                  type="button"
                  onClick={handleAddCustomColor}
                  className="px-3 py-1.5 rounded-sm bg-white/5 hover:bg-white/10 border border-white/15 text-xs text-[#D8C8B2]"
                >
                  Add Color
                </button>
              </div>
            </div>
          </div>

          {/* Section 4: Status */}
          <div className="bg-[#161716] border border-[#2C2E2C] p-6 rounded-sm space-y-4">
            <div className="border-b border-[#232423] pb-3">
              <h2 className="font-serif text-lg font-bold text-white">
                4. Catalogue Visibility & Status
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: 'published',
                  title: 'Published',
                  desc: 'Live immediately in the public catalogue and inquiry basket.',
                  badgeClass: 'text-emerald-400',
                },
                {
                  id: 'draft',
                  title: 'Draft',
                  desc: 'Work in progress. Stored in admin panel only.',
                  badgeClass: 'text-amber-400',
                },
                {
                  id: 'hidden',
                  title: 'Hidden',
                  desc: 'Archived. Temporarily paused from public display.',
                  badgeClass: 'text-zinc-400',
                },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`p-4 rounded-sm border cursor-pointer block transition-colors ${
                    formData.status === opt.id
                      ? 'bg-[#A88B68]/10 border-[#A88B68]'
                      : 'bg-[#0F100F] border-[#2C2E2C] hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-bold uppercase tracking-wider ${opt.badgeClass}`}>
                      {opt.title}
                    </span>
                    <input
                      type="radio"
                      name="status"
                      value={opt.id}
                      checked={formData.status === opt.id}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as ProductStatus })}
                      className="text-[#A88B68] focus:ring-[#A88B68]"
                    />
                  </div>
                  <p className="text-[11px] text-[#8E7F6C] leading-snug">{opt.desc}</p>
                </label>
              ))}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-[#232423]">
            <Link
              href="/admin/dashboard"
              className="px-5 py-2.5 rounded-sm text-xs text-[#B7AA98] hover:text-white hover:bg-white/5 border border-white/10 transition-colors"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="luxury-button-gold text-xs py-3 px-8 shadow-xl disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving Changes...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Update Product</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </AdminGuard>
  );
}
