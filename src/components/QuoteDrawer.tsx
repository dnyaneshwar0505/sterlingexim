'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  X,
  Trash2,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  PackageCheck,
  MessageSquare,
  ArrowRight,
  Plus,
  Minus,
} from 'lucide-react';
import { useQuote } from '@/context/QuoteContext';
import { companyConfig } from '@/data/company';
import { saveEnquiry } from '@/utils/enquiryStore';
import PhoneCountryInput from '@/components/PhoneCountryInput';
import {
  DEFAULT_COUNTRY_CODE,
  getCountryByCode,
  validatePhoneForCountry,
} from '@/data/countryCodes';

export default function QuoteDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    clearQuote,
    isDrawerOpen,
    closeDrawer,
    totalPieces,
  } = useQuote();

  const [formStep, setFormStep] = useState<'items' | 'checkout' | 'success'>('items');
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phoneCountryCode: DEFAULT_COUNTRY_CODE,
    phone: '',
    country: '',
    incoterm: 'FOB (Free on Board)',
    destinationPort: '',
    additionalNotes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

  if (!isDrawerOpen) return null;

  // Format WhatsApp message with all products
  const generateWhatsAppMessage = () => {
    let msg = `*Commercial Quotation Request — STERLING EXIM*\n\n`;
    items.forEach((item, idx) => {
      msg += `${idx + 1}. *${item.productName}* (${item.gsm} GSM)\n`;
      msg += `   • Color: ${item.color}\n`;
      msg += `   • Size: ${item.size}\n`;
      msg += `   • Qty: ${item.isSampleRequest ? 'Sample Kit (1 Set)' : `${item.quantity.toLocaleString()} pcs`}\n\n`;
    });
    msg += `Total Volume: ~${totalPieces.toLocaleString()} pieces\n`;
    msg += `Please provide proforma pricing, lead time, and container availability.`;
    return encodeURIComponent(msg);
  };

  const whatsappUrl = `https://wa.me/${companyConfig.contact.whatsapp}?text=${generateWhatsAppMessage()}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.fullName.trim() || !formData.companyName.trim() || !formData.email.trim()) {
      setErrorMessage('Please provide your Name, Company, and Business Email.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMessage('Please provide a valid business email address.');
      return;
    }

    const selectedCountry = getCountryByCode(formData.phoneCountryCode);
    const phoneValidation = validatePhoneForCountry(formData.phone, selectedCountry, false);
    if (!phoneValidation.valid) {
      setErrorMessage(phoneValidation.error || 'Please enter a valid phone number.');
      return;
    }
    const combinedPhone = phoneValidation.formatted;

    const ref = `STE-QTN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const summaryProducts = items
      .map(
        (i) =>
          `${i.productName} (${i.color}, ${i.size}, ${
            i.isSampleRequest ? 'Sample' : i.quantity.toLocaleString() + ' pcs'
          })`
      )
      .join('; ');

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          referenceId: ref,
          fullName: formData.fullName.trim(),
          companyName: formData.companyName.trim(),
          email: formData.email.trim(),
          phone: combinedPhone,
          country: formData.country.trim(),
          buyerType: 'Importer / Wholesaler',
          productOfInterest: `Multi-Product Quotation (${items.length} items)`,
          estimatedQuantity: `${totalPieces.toLocaleString()} pieces total`,
          preferredSpecifications: summaryProducts,
          incoterm: formData.incoterm,
          destinationPort: formData.destinationPort || formData.country,
          message: formData.additionalNotes.trim(),
          sourcePage: 'Quotation Basket Drawer',
          items,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data?.success) {
        setErrorMessage(
          data?.error ||
            'Unable to send your quotation request right now. Please try again or contact us via WhatsApp.'
        );
        return;
      }

      setReferenceId(data.referenceId || ref);

      // Save quotation to local admin view after confirmed backend email dispatch
      saveEnquiry({
        referenceId: data.referenceId || ref,
        fullName: formData.fullName.trim(),
        companyName: formData.companyName.trim(),
        email: formData.email.trim(),
        phone: combinedPhone,
        country: formData.country.trim(),
        buyerType: 'Importer / Wholesaler',
        productOfInterest: `Multi-Product Quotation (${items.length} items)`,
        estimatedQuantity: `${totalPieces.toLocaleString()} pieces total`,
        preferredSpecifications: summaryProducts,
        message: formData.additionalNotes.trim(),
        sourcePage: 'Quotation Basket Drawer',
        status: 'NEW_UNASSIGNED',
        items,
        incoterm: formData.incoterm,
        destinationPort: formData.destinationPort,
      });

      setFormStep('success');
    } catch {
      setErrorMessage(
        'Network error while submitting your quotation request. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1E201E]/60 backdrop-blur-sm transition-opacity"
        onClick={closeDrawer}
      />

      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-lg bg-[#F8F6F1] shadow-2xl flex flex-col border-l border-[#E8E3DA]">
          {/* Header */}
          <div className="p-6 bg-white border-b border-[#E8E3DA] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-[#F0ECE4] text-[#A88B68] flex items-center justify-center">
                <PackageCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1E201E]">
                  Quotation Basket
                </h3>
                <p className="text-[11px] uppercase tracking-wider text-[#8E7F6C]">
                  Your Selected Products
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              className="p-2 text-[#575A57] hover:text-[#1E201E] rounded-sm hover:bg-[#F8F6F1] transition-colors"
              aria-label="Close quote drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {formStep === 'success' ? (
              <div className="text-center py-12 space-y-4 bg-white p-8 rounded-sm border border-[#E8E3DA]">
                <div className="w-14 h-14 bg-[#F0ECE4] text-[#A88B68] rounded-full flex items-center justify-center mx-auto border border-[#DDD5C9]">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-[#1E201E]">
                  Quotation Request Received
                </h4>
                <p className="text-xs uppercase tracking-wider text-[#8E7F6C] font-semibold">
                  Reference: <span className="text-[#1E201E] font-mono">{referenceId}</span>
                </p>
                <p className="text-xs text-[#575A57] leading-relaxed max-w-sm mx-auto">
                  Thank you for your enquiry! Your quotation request has been received. Our team will contact you shortly.
                </p>
                <div className="pt-4 flex flex-col gap-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="luxury-button-gold text-xs py-3 justify-center"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send Copy to WhatsApp Desk</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setFormStep('items');
                      closeDrawer();
                    }}
                    className="text-xs uppercase tracking-wider font-semibold text-[#8E7F6C] hover:text-[#1E201E] py-2"
                  >
                    Close Drawer
                  </button>
                </div>
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#E8E3DA]/60 flex items-center justify-center mx-auto text-[#8E7F6C]">
                  <PackageCheck className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-xl font-bold text-[#1E201E]">
                  Your Quotation Basket is Empty
                </h4>
                <p className="text-xs text-[#575A57] max-w-xs mx-auto leading-relaxed">
                  Browse our towel collection and add products, colorways, or sample swatches to build your commercial quotation.
                </p>
                <div className="pt-4 flex flex-col gap-2 max-w-xs mx-auto">
                  <Link
                    href="/products"
                    onClick={closeDrawer}
                    className="luxury-button-primary text-xs py-2.5 justify-center"
                  >
                    <span>Browse Towel Collections</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ) : formStep === 'items' ? (
              <>
                {/* Items List */}
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white p-4 rounded-sm border border-[#E8E3DA] flex gap-3.5 items-start shadow-sm relative group"
                    >
                      {item.image && (
                        <div className="relative w-16 h-16 rounded-sm overflow-hidden bg-[#F0ECE4] shrink-0 border border-[#E8E3DA]">
                          <Image
                            src={item.image}
                            alt={item.productName}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                      )}

                      <div className="flex-1 min-w-0 pr-6">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-[#1E201E] text-white rounded-xs">
                            {item.gsm} GSM
                          </span>
                          {item.isSampleRequest && (
                            <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-[#A88B68] text-white rounded-xs">
                              Sample Swatch
                            </span>
                          )}
                        </div>
                        <h5 className="font-serif text-sm font-bold text-[#1E201E] truncate mt-1">
                          {item.productName}
                        </h5>
                        <p className="text-[11px] text-[#575A57]">
                          Color: <strong className="text-[#1E201E]">{item.color}</strong> • Size: {item.size}
                        </p>

                        {/* Quantity Adjuster */}
                        {!item.isSampleRequest ? (
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center border border-[#DDD5C9] rounded-sm bg-[#F8F6F1]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.id, Math.max(100, item.quantity - (item.quantity > 1000 ? 500 : 100)))
                                }
                                className="p-1.5 hover:bg-[#E8E3DA] text-[#575A57] transition-colors"
                                title="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <div className="flex items-center bg-white border-x border-[#DDD5C9] px-1.5">
                                <input
                                  type="number"
                                  min={100}
                                  step={100}
                                  value={item.quantity}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value, 10);
                                    updateQuantity(item.id, isNaN(val) ? 100 : Math.max(100, val));
                                  }}
                                  className="w-14 py-0.5 text-center text-xs font-semibold text-[#1E201E] bg-transparent focus:outline-none font-mono"
                                  title="Type any custom quantity"
                                />
                                <span className="text-[10px] text-[#8E7F6C] font-medium">pcs</span>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + (item.quantity >= 1000 ? 500 : 100))
                                }
                                className="p-1.5 hover:bg-[#E8E3DA] text-[#575A57] transition-colors"
                                title="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-[10px] text-[#8E7F6C]">
                              ~{Math.ceil(item.quantity / 36)} Master Cartons
                            </span>
                          </div>
                        ) : (
                          <div className="mt-2 text-[11px] text-[#A88B68] font-medium">
                            Physical swatch fabric kit & quality card
                          </div>
                        )}
                      </div>

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="absolute top-3 right-3 text-[#B7AA98] hover:text-red-600 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Direct Action: Instant WhatsApp Link */}
                <div className="bg-[#1E201E] text-white p-4 rounded-sm space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#D8C8B2] font-semibold uppercase tracking-wider">
                      Fastest Option
                    </span>
                    <span className="text-[11px] text-[#A88B68]">Direct to Trade Desk</span>
                  </div>
                  <p className="text-[11px] text-[#B7AA98] leading-relaxed">
                    Have an urgent quotation requirement? Send this full itemized list directly to our WhatsApp commercial export desk in one click.
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full luxury-button-gold text-xs py-2.5 justify-center flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send Quote on WhatsApp</span>
                  </a>
                </div>
              </>
            ) : (
              /* Step: Checkout Form */
              <form onSubmit={handleSubmit} className="space-y-4 bg-white p-5 rounded-sm border border-[#E8E3DA]">
                <div className="border-b border-[#E8E3DA] pb-3 mb-2">
                  <h4 className="font-serif text-base font-bold text-[#1E201E]">
                    Commercial Contact Details
                  </h4>
                  <p className="text-[11px] text-[#575A57]">
                    Where should we send your proforma invoice and export schedule?
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 rounded-sm">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#1E201E] mb-1">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. David Vance"
                    className="w-full px-3 py-2 text-xs bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] focus:outline-none focus:border-[#A88B68]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#1E201E] mb-1">
                    Company / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g. Pacific Hotel Linen Group Ltd."
                    className="w-full px-3 py-2 text-xs bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] focus:outline-none focus:border-[#A88B68]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#1E201E] mb-1">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="david@company.com"
                      className="w-full px-3 py-2 text-xs bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] focus:outline-none focus:border-[#A88B68]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-drawer-phone"
                      className="block text-[11px] uppercase tracking-wider font-semibold text-[#1E201E] mb-1"
                    >
                      Phone / WhatsApp
                    </label>
                    <PhoneCountryInput
                      id="quote-drawer-phone"
                      size="sm"
                      countryCode={formData.phoneCountryCode}
                      phoneNumber={formData.phone}
                      onCountryChange={(c) =>
                        setFormData((prev) => ({ ...prev, phoneCountryCode: c.code }))
                      }
                      onPhoneChange={(val) =>
                        setFormData((prev) => ({ ...prev, phone: val }))
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#1E201E] mb-1">
                      Destination Country / Port
                    </label>
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      placeholder="e.g. Port of Rotterdam, Netherlands"
                      className="w-full px-3 py-2 text-xs bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] focus:outline-none focus:border-[#A88B68]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#1E201E] mb-1">
                      Preferred Incoterm
                    </label>
                    <select
                      value={formData.incoterm}
                      onChange={(e) => setFormData({ ...formData, incoterm: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] focus:outline-none focus:border-[#A88B68]"
                    >
                      <option value="FOB (Free on Board)">FOB (Nhava Sheva / Mundra)</option>
                      <option value="CIF (Cost, Insurance & Freight)">CIF (Destination Port)</option>
                      <option value="CFR (Cost and Freight)">CFR</option>
                      <option value="EXW (Ex Works)">EXW (Factory gate)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#1E201E] mb-1">
                    Special Packaging, Barcoding or Label Requirements
                  </label>
                  <textarea
                    rows={2}
                    value={formData.additionalNotes}
                    onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                    placeholder="e.g. Custom woven labels, individual polybag with EAN barcode sticker..."
                    className="w-full px-3 py-2 text-xs bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] focus:outline-none focus:border-[#A88B68]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setFormStep('items')}
                    className="text-xs uppercase tracking-wider font-semibold text-[#8E7F6C] hover:text-[#1E201E]"
                  >
                    Back to Items
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="luxury-button-primary text-xs py-3 px-6"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transmitting Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Quotation Request</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Footer Actions */}
          {items.length > 0 && formStep === 'items' && (
            <div className="p-6 bg-white border-t border-[#E8E3DA] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#8E7F6C]">Total Selected Volume:</span>
                <span className="font-bold text-[#1E201E]">~{totalPieces.toLocaleString()} pieces</span>
              </div>
              <button
                type="button"
                onClick={() => setFormStep('checkout')}
                className="w-full luxury-button-primary text-xs py-3.5 justify-center"
              >
                <span>Proceed to Quote Submission</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={clearQuote}
                  className="text-[11px] text-[#8E7F6C] hover:text-red-600 transition-colors flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear All Items</span>
                </button>
                <span className="text-[10px] text-[#A88B68]">Official response SLA: &lt;24 hours</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
