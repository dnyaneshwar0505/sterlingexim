'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Package,
  CheckCircle2,
  Clock,
  EyeOff,
  Eye,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  ExternalLink,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Shield,
  Layers,
  KeyRound,
} from 'lucide-react';
import AdminGuard from '@/components/admin/AdminGuard';
import WhatsAppSettingsCard from '@/components/admin/WhatsAppSettingsCard';
import HeroSliderSettingsCard from '@/components/admin/HeroSliderSettingsCard';
import { AdminProduct, ProductStatus } from '@/types/product';
import {
  getAllProducts,
  updateProductStatus,
  deleteProduct,
  resetProductsToDefault,
} from '@/lib/productStore';

export default function AdminDashboardPage() {
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Delete modal state
  const [productToDelete, setProductToDelete] = useState<AdminProduct | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Load products
  const loadData = async () => {
    setLoading(true);
    const data = await getAllProducts();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();

    const handleUpdate = () => {
      loadData();
    };

    window.addEventListener('sterling_products_updated', handleUpdate);
    return () => window.removeEventListener('sterling_products_updated', handleUpdate);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Stats calculation
  const stats = useMemo(() => {
    const total = products.length;
    const published = products.filter((p) => p.status === 'published').length;
    const draft = products.filter((p) => p.status === 'draft').length;
    const hidden = products.filter((p) => p.status === 'hidden').length;
    return { total, published, draft, hidden };
  }, [products]);

  // Unique categories for filter
  const categories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [products]);

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Status filter
      if (statusFilter !== 'all' && p.status !== statusFilter) {
        return false;
      }
      // Category filter
      if (categoryFilter !== 'all' && p.category.toLowerCase() !== categoryFilter.toLowerCase()) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchCategory = p.category.toLowerCase().includes(q);
        const matchGsm = String(p.gsm).includes(q);
        const matchDesc = p.shortDescription.toLowerCase().includes(q);
        return matchName || matchCategory || matchGsm || matchDesc;
      }
      return true;
    });
  }, [products, statusFilter, categoryFilter, searchQuery]);

  // Handle Quick Toggle Status (Hide / Publish)
  const handleToggleStatus = async (product: AdminProduct) => {
    const nextStatus: ProductStatus = product.status === 'published' ? 'hidden' : 'published';
    await updateProductStatus(product.id, nextStatus);
    showToast(`Product "${product.name}" is now ${nextStatus.toUpperCase()}`);
    loadData();
  };

  // Handle Delete Confirmation
  const handleConfirmDelete = async () => {
    if (!productToDelete) return;
    setIsDeleting(true);
    await deleteProduct(productToDelete.id);
    setIsDeleting(false);
    showToast(`Product "${productToDelete.name}" permanently deleted.`);
    setProductToDelete(null);
    loadData();
  };

  // Handle Restore Default Catalog
  const handleRestoreDefaults = async () => {
    if (confirm('Restore the 4 original STERLING EXIM catalog collections? Any custom products will be replaced.')) {
      await resetProductsToDefault();
      showToast('Default STERLING EXIM catalog restored successfully.');
      loadData();
    }
  };

  return (
    <AdminGuard>
      <div className="space-y-8">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#161716] border border-[#A88B68] text-white px-5 py-3 rounded-sm shadow-2xl flex items-center gap-3 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-[#A88B68]" />
            <span className="text-xs font-medium">{toastMessage}</span>
          </div>
        )}

        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#232423]">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block mb-1">
              Catalogue Management
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Product Overview & Inventory
            </h1>
            <p className="text-xs text-[#B7AA98] mt-1">
              Add new towels, modify grammage specifications, and control public website visibility in real time.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <Link
              href="/admin/settings#password-security"
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-sm text-xs text-[#D8C8B2] hover:text-white bg-[#161716] border border-[#2C2E2C] hover:border-[#C5A265]/50 transition-colors"
              title="View or reset admin password"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#C5A265]" />
              <span>Password &amp; Security</span>
            </Link>

            <button
              onClick={handleRestoreDefaults}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-sm text-xs text-[#8E7F6C] hover:text-[#D8C8B2] border border-[#2C2E2C] hover:border-white/20 transition-colors"
              title="Reset products to verified client seed collections"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Defaults</span>
            </button>

            <Link
              href="/admin/products/add"
              className="luxury-button-gold text-xs py-2.5 px-5 shadow-lg whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </Link>
          </div>
        </div>

        {/* Metric Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Total Products */}
          <div className="bg-[#161716] border border-[#2C2E2C] p-5 rounded-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#8E7F6C] uppercase tracking-wider">
                Total Products
              </span>
              <div className="w-8 h-8 rounded-sm bg-[#222422] text-[#D8C8B2] flex items-center justify-center">
                <Package className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-serif text-3xl font-bold text-white">{stats.total}</span>
              <span className="text-[11px] text-[#8E7F6C]">all records</span>
            </div>
          </div>

          {/* Published Products */}
          <div className="bg-[#161716] border border-[#2C2E2C] p-5 rounded-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                Published
              </span>
              <div className="w-8 h-8 rounded-sm bg-emerald-950/40 text-emerald-400 flex items-center justify-center border border-emerald-900/30">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-serif text-3xl font-bold text-white">{stats.published}</span>
              <span className="text-[11px] text-emerald-400/80">live on website</span>
            </div>
          </div>

          {/* Draft Products */}
          <div className="bg-[#161716] border border-[#2C2E2C] p-5 rounded-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                Drafts
              </span>
              <div className="w-8 h-8 rounded-sm bg-amber-950/40 text-amber-400 flex items-center justify-center border border-amber-900/30">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-serif text-3xl font-bold text-white">{stats.draft}</span>
              <span className="text-[11px] text-amber-400/80">in preparation</span>
            </div>
          </div>

          {/* Hidden Products */}
          <div className="bg-[#161716] border border-[#2C2E2C] p-5 rounded-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Hidden
              </span>
              <div className="w-8 h-8 rounded-sm bg-zinc-900 text-zinc-400 flex items-center justify-center border border-zinc-700/40">
                <EyeOff className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-serif text-3xl font-bold text-white">{stats.hidden}</span>
              <span className="text-[11px] text-zinc-400">hidden from public</span>
            </div>
          </div>
        </div>

        {/* Homepage Hero Showcase & Auto-Scroller Management */}
        <HeroSliderSettingsCard onNotify={showToast} />

        {/* WhatsApp & Chatbot Floating Widget Management */}
        <WhatsAppSettingsCard onNotify={showToast} />

        {/* Filters & Search Toolbar */}
        <div className="bg-[#161716] border border-[#2C2E2C] p-4 sm:p-5 rounded-sm space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8E7F6C]">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                placeholder="Search products by name, GSM, or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white placeholder-[#575A57] focus:outline-none focus:border-[#A88B68]"
              />
            </div>

            {/* Category and Status Dropdowns */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-xs text-[#8E7F6C]">
                <Filter className="w-3.5 h-3.5 text-[#A88B68]" />
                <span>Category:</span>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="bg-[#0F100F] border border-[#333633] rounded-sm px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#A88B68]"
                >
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Status Tabs */}
              <div className="flex rounded-sm bg-[#0F100F] p-0.5 border border-[#333633]">
                {['all', 'published', 'draft', 'hidden'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-sm transition-colors ${
                      statusFilter === st
                        ? 'bg-[#A88B68] text-white'
                        : 'text-[#8E7F6C] hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Management Table */}
        <div className="bg-[#161716] border border-[#2C2E2C] rounded-sm overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-12 text-center text-[#8E7F6C] text-xs">
              Loading product catalogue records...
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-[#8E7F6C]">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-base font-bold text-white">No Products Found</h3>
              <p className="text-xs text-[#8E7F6C] max-w-sm mx-auto">
                No items match your active filters. Try clearing the search or adding a new product.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setCategoryFilter('all');
                    setStatusFilter('all');
                  }}
                  className="luxury-button-secondary text-xs py-2 px-4 border-[#333633] text-white"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#121312] border-b border-[#2C2E2C] text-[#8E7F6C] uppercase tracking-wider text-[10px]">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Image</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Product Name</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Category</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Weight</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Status</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">Last Updated</th>
                    <th scope="col" className="px-5 py-3.5 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#232423]">
                  {filteredProducts.map((p) => {
                    return (
                      <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                        {/* Thumbnail */}
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <div className="relative h-12 w-12 rounded-sm overflow-hidden bg-[#0F100F] border border-[#2C2E2C]">
                            <Image
                              src={p.mainImage || '/images/products/400gsm-slate-blue-bench.webp'}
                              alt={p.name}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                        </td>

                        {/* Name & Slug */}
                        <td className="px-5 py-3.5">
                          <div className="max-w-xs">
                            <Link
                              href={`/admin/products/edit/${p.id}`}
                              className="font-serif font-bold text-sm text-white hover:text-[#D8C8B2] transition-colors line-clamp-1"
                            >
                              {p.name}
                            </Link>
                            <span className="text-[10px] text-[#8E7F6C] font-mono block mt-0.5 truncate">
                              /{p.slug}
                            </span>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] bg-white/5 border border-white/10 text-[#D8C8B2]">
                            {p.category}
                          </span>
                        </td>

                        {/* GSM */}
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          <span className="font-semibold text-white">{p.gsm} GSM</span>
                        </td>

                        {/* Status */}
                        <td className="px-5 py-3.5 whitespace-nowrap">
                          {p.status === 'published' && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-emerald-950/50 text-emerald-400 border border-emerald-800/40">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              Published
                            </span>
                          )}
                          {p.status === 'draft' && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-amber-950/50 text-amber-400 border border-amber-800/40">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                              Draft
                            </span>
                          )}
                          {p.status === 'hidden' && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-zinc-900 text-zinc-400 border border-zinc-700/50">
                              <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                              Hidden
                            </span>
                          )}
                        </td>

                        {/* Last Updated */}
                        <td className="px-5 py-3.5 whitespace-nowrap text-[#8E7F6C] text-[11px]">
                          {new Date(p.updatedAt || p.createdAt).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </td>

                        {/* Actions */}
                        <td className="px-5 py-3.5 whitespace-nowrap text-right">
                          <div className="inline-flex items-center gap-2">
                            {/* Public View link (if published) */}
                            {p.status === 'published' && (
                              <a
                                href={`/products/${p.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded text-[#8E7F6C] hover:text-[#D8C8B2] hover:bg-white/5 transition-colors"
                                title="View live page on public website"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}

                            {/* Toggle Publish / Hide */}
                            <button
                              type="button"
                              onClick={() => handleToggleStatus(p)}
                              className={`p-1.5 rounded transition-colors ${
                                p.status === 'published'
                                  ? 'text-[#8E7F6C] hover:text-amber-400 hover:bg-amber-950/30'
                                  : 'text-[#8E7F6C] hover:text-emerald-400 hover:bg-emerald-950/30'
                              }`}
                              title={p.status === 'published' ? 'Hide from public website' : 'Publish to website'}
                            >
                              {p.status === 'published' ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            </button>

                            {/* Edit Action */}
                            <Link
                              href={`/admin/products/edit/${p.id}`}
                              className="p-1.5 rounded text-[#A88B68] hover:text-white hover:bg-[#A88B68]/20 transition-colors"
                              title="Edit product specifications"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </Link>

                            {/* Delete Action (opens modal) */}
                            <button
                              type="button"
                              onClick={() => setProductToDelete(p)}
                              className="p-1.5 rounded text-rose-400 hover:text-rose-200 hover:bg-rose-950/40 transition-colors"
                              title="Delete product permanently"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {productToDelete && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#161716] border border-rose-900/50 rounded-sm max-w-md w-full p-6 space-y-4 shadow-2xl animate-fade-in">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-950/80 border border-rose-800/40 text-rose-400 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">
                    Confirm Product Deletion
                  </h3>
                  <p className="text-xs text-[#B7AA98] mt-1 leading-relaxed">
                    Are you sure you want to permanently delete{' '}
                    <strong className="text-white">&ldquo;{productToDelete.name}&rdquo;</strong>?
                  </p>
                </div>
              </div>

              <div className="p-3 bg-[#0F100F] rounded border border-[#2C2E2C] text-xs text-[#8E7F6C] space-y-1">
                <p>&bull; This will remove the product from both the public catalogue and the database.</p>
                <p>&bull; To temporarily remove it without deleting, consider choosing <strong>Hide Product</strong> instead.</p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setProductToDelete(null)}
                  disabled={isDeleting}
                  className="px-4 py-2 rounded-sm text-xs text-[#B7AA98] hover:text-white hover:bg-white/5 border border-white/10"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  disabled={isDeleting}
                  className="px-4 py-2 rounded-sm text-xs font-semibold text-white bg-rose-700 hover:bg-rose-600 shadow disabled:opacity-50"
                >
                  {isDeleting ? 'Deleting...' : 'Delete Permanently'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminGuard>
  );
}
