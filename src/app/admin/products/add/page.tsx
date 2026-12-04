'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Image as ImageIcon,
  Sparkles,
  Info,
  Check,
  X,
} from 'lucide-react';
import AdminGuard from '@/components/admin/AdminGuard';
import { ProductFormData, ProductStatus, ProductSizeOption, ProductColorOption } from '@/types/product';
import { saveProduct } from '@/lib/productStore';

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

export default function AddProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    sizes: [PRESET_SIZES[0]],
    colors: [PRESET_COLORS[0]],
    packaging: 'Individual polybag packaging, 24 pcs per export master carton.',
    minimumOrderQuantity: '1,000 pcs per color (Flexible for trial consignments)',
    features: [
      '100% Pure Natural Cotton for skin-friendly softness',
      'High absorbency and fast drying performance',
      'Reinforced double-stitched hems for commercial longevity',
    ],
    applications: [
      'Hotels, Resorts & Luxury Stays',
      'Wholesale & Institutional Linen Supply',
      'Commercial Laundry & Gym Chains',
    ],
    status: 'published',
  });

  // Color picker custom input
  const [customColorName, setCustomColorName] = useState('');
  const [customColorHex, setCustomColorHex] = useState('#A88B68');

  // Handle Main Image upload (File to Data URL)
  const handleMainImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, or WebP).');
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

  // Handle Additional Gallery Images upload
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

  // Remove gallery image by index
  const handleRemoveGalleryImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== index),
    }));
  };

  // Toggle Size selection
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

  // Toggle Color selection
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

  // Add Custom Color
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

  // Quick select an existing catalog image
  const handleUseSampleImage = (url: string) => {
    setFormData((prev) => ({ ...prev, mainImage: url }));
  };

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!formData.name.trim()) {
      setError('Product Name is required.');
      return;
    }
    if (!formData.gsm || Number(formData.gsm) <= 0) {
      setError('A valid GSM weight (e.g. 400, 500, 600) is required.');
      return;
    }
    if (!formData.shortDescription.trim()) {
      setError('Short Product Description is required.');
      return;
    }
    if (!formData.mainImage) {
      setError('Main Product Image is required. Please upload a photo.');
      return;
    }

    setLoading(true);

    try {
      await saveProduct({
        ...formData,
        gsm: Number(formData.gsm),
        fullDescription: formData.fullDescription || formData.shortDescription,
      });

      router.push('/admin/dashboard');
    } catch {
      setError('Failed to save the product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminGuard>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Breadcrumb Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#232423]">
          <div className="space-y-1">
            <Link
              href="/admin/dashboard"
              className="inline-flex items-center gap-1.5 text-xs text-[#8E7F6C] hover:text-[#D8C8B2] transition-colors mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Products</span>
            </Link>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Add New Towel Product
            </h1>
            <p className="text-xs text-[#B7AA98]">
              Create a new towel product specification to display in the STERLING EXIM public catalogue.
            </p>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-sm bg-rose-950/40 border border-rose-800/40 flex items-start gap-3 text-rose-300 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Section 1: Basic Information */}
          <div className="bg-[#161716] border border-[#2C2E2C] p-6 rounded-sm space-y-6">
            <div className="border-b border-[#232423] pb-3">
              <h2 className="font-serif text-lg font-bold text-white">
                1. General Product Details
              </h2>
              <p className="text-xs text-[#8E7F6C]">
                Core identification and specifications required for client quotation requests.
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
                  placeholder="e.g. 550 GSM Luxury Hotel Dobby Bath Towel"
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
                  placeholder="e.g. 500"
                  value={formData.gsm}
                  onChange={(e) => setFormData({ ...formData, gsm: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-sm text-white focus:outline-none focus:border-[#A88B68]"
                />
                <span className="text-[10px] text-[#8E7F6C] block mt-1">Standard towel range: 350 – 700 GSM</span>
              </div>

              {/* Subtitle / Tagline */}
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Subtitle / Highlight Tagline
                </label>
                <input
                  type="text"
                  placeholder="e.g. 100% Combed Cotton with Dual Satin Header"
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
                  placeholder="A concise commercial summary for product cards and quick buyer overviews."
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
                  placeholder="Detailed product information for the product detail page, covering weave, institutional wash testing, and yarn selection."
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
                Upload high-resolution photographs. Previews update instantly before saving.
              </p>
            </div>

            {/* Main Featured Image */}
            <div className="space-y-3">
              <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold">
                Main Featured Image <span className="text-rose-400">*</span>
              </label>

              {formData.mainImage ? (
                <div className="relative w-full max-w-sm aspect-[4/3] rounded-sm overflow-hidden border border-[#A88B68]/50 bg-black">
                  <Image
                    src={formData.mainImage}
                    alt="Main product preview"
                    fill
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, mainImage: '' })}
                    className="absolute top-2 right-2 p-1.5 bg-black/80 hover:bg-rose-900 text-white rounded-full transition-colors"
                    title="Remove main image"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="border-2 border-dashed border-[#333633] hover:border-[#A88B68] rounded-sm p-8 text-center transition-colors bg-[#0F100F]">
                  <ImageIcon className="w-10 h-10 text-[#8E7F6C] mx-auto mb-3" />
                  <p className="text-xs text-white font-medium mb-1">
                    Upload Main Product Image
                  </p>
                  <p className="text-[11px] text-[#8E7F6C] mb-4">
                    Recommended: 1200 x 900px JPG, PNG, or WebP.
                  </p>
                  <label className="cursor-pointer inline-flex items-center gap-2 luxury-button-gold text-xs py-2 px-4 shadow">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Choose File from Device</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleMainImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              )}

              {/* Sample Photo Library Selector */}
              <div className="pt-2">
                <span className="text-[11px] text-[#8E7F6C] block mb-2">
                  Or select an existing client stock photograph:
                </span>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'Slate Blue Towel', url: '/images/products/400gsm-slate-blue-bench.webp' },
                    { label: 'Deep Maroon Dobby', url: '/images/products/maroon-bath-towel-ladder.webp' },
                    { label: 'Milky White Hotel', url: '/images/products/milky-white-bed-stack.webp' },
                    { label: 'Terracotta Pile', url: '/images/products/400gsm-terracotta-bench.webp' },
                  ].map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => handleUseSampleImage(s.url)}
                      className="text-[11px] px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded text-[#D8C8B2] transition-colors"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Additional Gallery Images */}
            <div className="space-y-3 pt-4 border-t border-[#232423]">
              <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold">
                Additional Gallery Photos (Optional)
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
                        title="Remove image"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <label className="cursor-pointer inline-flex items-center gap-2 luxury-button-secondary text-xs py-2 px-4 border-[#333633] text-white">
                <Plus className="w-3.5 h-3.5" />
                <span>Add Gallery Images</span>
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

          {/* Section 3: Material, Sizing & Colors */}
          <div className="bg-[#161716] border border-[#2C2E2C] p-6 rounded-sm space-y-6">
            <div className="border-b border-[#232423] pb-3">
              <h2 className="font-serif text-lg font-bold text-white">
                3. Specifications, Sizing & Colors
              </h2>
              <p className="text-xs text-[#8E7F6C]">
                Select the available sizes, colors, and commercial trade terms.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Material */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Material / Yarn Composition
                </label>
                <input
                  type="text"
                  value={formData.material}
                  onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                  placeholder="e.g. 100% Pure Long-Staple Ring-Spun Cotton"
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white focus:outline-none focus:border-[#A88B68]"
                />
              </div>

              {/* Minimum Order Quantity */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Minimum Order Quantity (MOQ)
                </label>
                <input
                  type="text"
                  value={formData.minimumOrderQuantity}
                  onChange={(e) => setFormData({ ...formData, minimumOrderQuantity: e.target.value })}
                  placeholder="e.g. 1,000 pcs per color"
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white focus:outline-none focus:border-[#A88B68]"
                />
              </div>

              {/* Packaging */}
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold mb-1.5">
                  Packaging Details
                </label>
                <input
                  type="text"
                  value={formData.packaging}
                  onChange={(e) => setFormData({ ...formData, packaging: e.target.value })}
                  placeholder="e.g. Individual polybag packaging, 24 pcs per export master carton."
                  className="w-full px-3.5 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white focus:outline-none focus:border-[#A88B68]"
                />
              </div>
            </div>

            {/* Standard Sizes Selection */}
            <div className="space-y-3 pt-3 border-t border-[#232423]">
              <label className="block text-xs uppercase tracking-wider text-[#D8C8B2] font-semibold">
                Available Dimensions & Sizes (Select all that apply)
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

            {/* Colors Selection */}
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

          {/* Section 4: Publishing Status */}
          <div className="bg-[#161716] border border-[#2C2E2C] p-6 rounded-sm space-y-4">
            <div className="border-b border-[#232423] pb-3">
              <h2 className="font-serif text-lg font-bold text-white">
                4. Catalogue Visibility & Status
              </h2>
              <p className="text-xs text-[#8E7F6C]">
                Control whether this product is immediately visible on the public website.
              </p>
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
              disabled={loading}
              className="luxury-button-gold text-xs py-3 px-8 shadow-xl disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving Product...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Save & Publish Product</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </AdminGuard>
  );
}
