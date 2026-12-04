'use client';

/**
 * ============================================================================
 * STERLING EXIM — COMMERCIAL ENQUIRY & QUOTATION FORM
 * ============================================================================
 * Validates buyer inputs and dispatches quotation requests securely through the
 * backend `/api/quote` endpoint to deliver email alerts to STERLING EXIM.
 * ============================================================================
 */

import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Phone, Mail, RefreshCw, Loader2 } from 'lucide-react';
import { products } from '@/data/products';
import { companyConfig } from '@/data/company';
import { BuyerType } from '@/types';
import { saveEnquiry } from '@/utils/enquiryStore';
import PhoneCountryInput from '@/components/PhoneCountryInput';
import {
  DEFAULT_COUNTRY_CODE,
  getCountryByCode,
  validatePhoneForCountry,
} from '@/data/countryCodes';

interface EnquiryFormProps {
  initialProduct?: string;
  sourcePage?: string;
}

const buyerTypes: BuyerType[] = [
  'Importer',
  'Wholesaler',
  'Distributor',
  'Retailer',
  'Hotel / Hospitality Business',
  'Gym / Fitness Chain',
  'Spa / Wellness Resort',
  'Other Commercial Business',
];

const quantityOptions = [
  'Select estimated volume',
  '500 – 1,200 pcs (Trial / Sample Batch)',
  '1,200 – 5,000 pcs (Wholesale Order)',
  '5,000 – 15,000 pcs (Multi-Color Batch)',
  '15,000+ pcs (Full 20ft/40ft Container)',
  'Custom Volume (Specify in message)',
];

export default function EnquiryForm({ initialProduct = '', sourcePage = 'General' }: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phoneCountryCode: DEFAULT_COUNTRY_CODE,
    phone: '',
    country: '',
    buyerType: 'Wholesaler' as BuyerType,
    productOfInterest: initialProduct || 'All Collections / General Inquiry',
    estimatedQuantity: '1,200 – 5,000 pcs (Wholesale Order)',
    preferredSpecifications: '',
    message: '',
    consent: true,
  });

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [refId, setRefId] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, consent: e.target.checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validations
    if (!formData.fullName.trim()) {
      setStatus('error');
      setErrorMessage('Please provide your Full Name.');
      return;
    }
    if (!formData.companyName.trim()) {
      setStatus('error');
      setErrorMessage('Please provide your Company / Business Name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please provide a valid business email address.');
      return;
    }
    const selectedPhoneCountry = getCountryByCode(formData.phoneCountryCode);
    const phoneValidation = validatePhoneForCountry(formData.phone, selectedPhoneCountry, true);
    if (!phoneValidation.valid) {
      setStatus('error');
      setErrorMessage(phoneValidation.error || 'Please provide your Phone or WhatsApp Number.');
      return;
    }
    const combinedPhone = phoneValidation.formatted;

    if (!formData.country.trim()) {
      setStatus('error');
      setErrorMessage('Please specify your Country or Port of Destination.');
      return;
    }
    if (!formData.consent) {
      setStatus('error');
      setErrorMessage('Please confirm agreement to our commercial inquiry terms.');
      return;
    }

    const generatedRef = `STE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setStatus('idle');
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          referenceId: generatedRef,
          fullName: formData.fullName.trim(),
          companyName: formData.companyName.trim(),
          email: formData.email.trim(),
          phone: combinedPhone,
          country: formData.country.trim(),
          buyerType: formData.buyerType,
          productOfInterest: formData.productOfInterest,
          estimatedQuantity: formData.estimatedQuantity,
          preferredSpecifications: formData.preferredSpecifications.trim(),
          message: formData.message.trim(),
          sourcePage,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data?.success) {
        setStatus('error');
        setErrorMessage(
          data?.error ||
            'Unable to send your enquiry right now. Please try again or contact us via WhatsApp or Email.'
        );
        return;
      }

      const confirmedRef = data.referenceId || generatedRef;
      setRefId(confirmedRef);

      // Save to persistent client enquiry store for instant admin viewing after backend email succeeds
      saveEnquiry({
        referenceId: confirmedRef,
        fullName: formData.fullName.trim(),
        companyName: formData.companyName.trim(),
        email: formData.email.trim(),
        phone: combinedPhone,
        country: formData.country.trim(),
        buyerType: formData.buyerType,
        productOfInterest: formData.productOfInterest,
        estimatedQuantity: formData.estimatedQuantity,
        preferredSpecifications: formData.preferredSpecifications.trim(),
        message: formData.message.trim(),
        sourcePage,
        status: 'NEW_UNASSIGNED',
      });

      setStatus('success');
      setErrorMessage('');
    } catch {
      setStatus('error');
      setErrorMessage(
        'Network error while sending your enquiry. Please check your connection and try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const getFormattedPhone = () => {
    const res = validatePhoneForCountry(
      formData.phone,
      getCountryByCode(formData.phoneCountryCode),
      false
    );
    return res.formatted || formData.phone;
  };

  // Compile pre-filled WhatsApp link
  const getWhatsAppUrl = () => {
    const text = `*New Commercial Inquiry — STERLING EXIM*
*Ref ID:* ${refId}
*Name:* ${formData.fullName}
*Company:* ${formData.companyName}
*Email:* ${formData.email}
*Phone:* ${getFormattedPhone()}
*Country/Port:* ${formData.country}
*Buyer Type:* ${formData.buyerType}
*Product of Interest:* ${formData.productOfInterest}
*Estimated Quantity:* ${formData.estimatedQuantity}
*Specifications:* ${formData.preferredSpecifications || 'Standard Export Specs'}
*Message:* ${formData.message || 'Please share detailed quotation and catalogue.'}
*Source Page:* ${sourcePage}`;
    return `https://wa.me/${companyConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  };

  // Compile mailto link
  const getMailtoUrl = () => {
    const subject = `Commercial Inquiry [${refId}] — ${formData.companyName} (${formData.productOfInterest})`;
    const body = `Dear Sterling Exim Commercial Desk,

Please find our commercial sourcing requirements below:

Reference ID: ${refId}
Full Name: ${formData.fullName}
Company Name: ${formData.companyName}
Email: ${formData.email}
Phone: ${getFormattedPhone()}
Country / Destination: ${formData.country}
Buyer Category: ${formData.buyerType}

Product of Interest: ${formData.productOfInterest}
Estimated Order Volume: ${formData.estimatedQuantity}
Custom Specifications: ${formData.preferredSpecifications || 'Standard Export Specification'}

Additional Notes:
${formData.message || 'Please provide quotation, sample policy, and shipping schedule.'}

Best regards,
${formData.fullName}
${formData.companyName}`;
    return `mailto:${companyConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (status === 'success') {
    return (
      <div className="bg-white p-6 sm:p-10 rounded-sm border border-[#E8E3DA] shadow-sm space-y-6">
        <div className="text-center max-w-xl mx-auto">
          <div className="w-14 h-14 bg-[#F0ECE4] text-[#A88B68] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#DDD5C9]">
            <CheckCircle className="w-8 h-8" />
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#A88B68] font-bold block mb-1">
            Enquiry Submitted
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1E201E]">
            Quotation Request Received
          </h3>
          <p className="text-xs uppercase tracking-wider text-[#8E7F6C] font-semibold mt-1">
            Official Reference ID: <span className="text-[#1E201E] font-mono font-bold">{refId}</span>
          </p>
          <p className="text-xs sm:text-sm text-[#575A57] mt-3 leading-relaxed">
            Thank you for your enquiry! Your quotation request has been received. Our team will contact you shortly.
          </p>
        </div>

        {/* Compiled Summary Box */}
        <div className="bg-[#F8F6F1] p-5 sm:p-6 rounded-sm border border-[#E8E3DA] text-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[#DDD5C9] pb-2 font-semibold text-[#1E201E]">
            <span className="uppercase tracking-wider">Inquiry Specification Breakdown</span>
            <span className="text-[#A88B68]">{formData.buyerType}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[#575A57]">
            <div>
              <span className="font-semibold text-[#1E201E]">Contact Person:</span> {formData.fullName}
            </div>
            <div>
              <span className="font-semibold text-[#1E201E]">Company:</span> {formData.companyName}
            </div>
            <div>
              <span className="font-semibold text-[#1E201E]">Email:</span> {formData.email}
            </div>
            <div>
              <span className="font-semibold text-[#1E201E]">Phone / WhatsApp:</span> {getFormattedPhone()}
            </div>
            <div>
              <span className="font-semibold text-[#1E201E]">Country / Destination:</span> {formData.country}
            </div>
            <div>
              <span className="font-semibold text-[#1E201E]">Product:</span> {formData.productOfInterest}
            </div>
            <div className="sm:col-span-2">
              <span className="font-semibold text-[#1E201E]">Estimated Volume:</span> {formData.estimatedQuantity}
            </div>
            {formData.preferredSpecifications && (
              <div className="sm:col-span-2">
                <span className="font-semibold text-[#1E201E]">Preferred Specifications:</span> {formData.preferredSpecifications}
              </div>
            )}
            {formData.message && (
              <div className="sm:col-span-2">
                <span className="font-semibold text-[#1E201E]">Notes:</span> {formData.message}
              </div>
            )}
          </div>
        </div>

        {/* Direct Transmission Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-button-gold text-xs py-3.5 px-4 justify-center text-center shadow flex items-center gap-2"
          >
            <Phone className="w-4 h-4" />
            <span>Send to Official WhatsApp</span>
          </a>
          <a
            href={getMailtoUrl()}
            className="luxury-button-primary text-xs py-3.5 px-4 justify-center text-center shadow flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Send via Email Client</span>
          </a>
        </div>

        {/* Reset button */}
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setFormData({
                fullName: '',
                companyName: '',
                email: '',
                phoneCountryCode: DEFAULT_COUNTRY_CODE,
                phone: '',
                country: '',
                buyerType: 'Wholesaler',
                productOfInterest: 'All Collections / General Inquiry',
                estimatedQuantity: '1,200 – 5,000 pcs (Wholesale Order)',
                preferredSpecifications: '',
                message: '',
                consent: true,
              });
            }}
            className="text-xs text-[#A88B68] hover:text-[#8A6E4C] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Submit Another Inquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 sm:p-8 lg:p-10 rounded-sm border border-[#E8E3DA] shadow-sm space-y-6"
      noValidate
    >
      {status === 'error' && (
        <div className="p-4 rounded-sm bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Row 1: Name & Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs uppercase tracking-wider font-semibold text-[#1E201E] mb-1.5"
          >
            Full Name <span className="text-[#A88B68]">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Johnathan Davis"
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] placeholder-[#8E7F6C]/60 focus:outline-none focus:border-[#A88B68] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-xs uppercase tracking-wider font-semibold text-[#1E201E] mb-1.5"
          >
            Company / Business Name <span className="text-[#A88B68]">*</span>
          </label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            required
            value={formData.companyName}
            onChange={handleChange}
            placeholder="e.g. Pacific Linen Imports LLC"
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] placeholder-[#8E7F6C]/60 focus:outline-none focus:border-[#A88B68] focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Row 2: Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="block text-xs uppercase tracking-wider font-semibold text-[#1E201E] mb-1.5"
          >
            Business Email <span className="text-[#A88B68]">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="johnathan@company.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] placeholder-[#8E7F6C]/60 focus:outline-none focus:border-[#A88B68] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs uppercase tracking-wider font-semibold text-[#1E201E] mb-1.5"
          >
            Phone / WhatsApp Number <span className="text-[#A88B68]">*</span>
          </label>
          <PhoneCountryInput
            id="phone"
            size="md"
            required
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

      {/* Row 3: Country & Buyer Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="country"
            className="block text-xs uppercase tracking-wider font-semibold text-[#1E201E] mb-1.5"
          >
            Country / Destination Port <span className="text-[#A88B68]">*</span>
          </label>
          <input
            type="text"
            id="country"
            name="country"
            required
            value={formData.country}
            onChange={handleChange}
            placeholder="e.g. United States, United Kingdom, UAE, Germany"
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] placeholder-[#8E7F6C]/60 focus:outline-none focus:border-[#A88B68] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="buyerType"
            className="block text-xs uppercase tracking-wider font-semibold text-[#1E201E] mb-1.5"
          >
            Buyer Type <span className="text-[#A88B68]">*</span>
          </label>
          <select
            id="buyerType"
            name="buyerType"
            value={formData.buyerType}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] focus:outline-none focus:border-[#A88B68] focus:bg-white transition-colors"
          >
            {buyerTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 4: Product of Interest & Estimated Quantity */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="productOfInterest"
            className="block text-xs uppercase tracking-wider font-semibold text-[#1E201E] mb-1.5"
          >
            Product of Interest <span className="text-[#A88B68]">*</span>
          </label>
          <select
            id="productOfInterest"
            name="productOfInterest"
            value={formData.productOfInterest}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] focus:outline-none focus:border-[#A88B68] focus:bg-white transition-colors"
          >
            <option value="All Collections / General Inquiry">
              All Collections / Full Catalogue Inquiry
            </option>
            {products.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name} ({p.gsm} GSM)
              </option>
            ))}
            <option value="Custom Specification / Private Label">
              Custom Specification / Private Label Development
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="estimatedQuantity"
            className="block text-xs uppercase tracking-wider font-semibold text-[#1E201E] mb-1.5"
          >
            Estimated Order Volume <span className="text-[#A88B68]">*</span>
          </label>
          <select
            id="estimatedQuantity"
            name="estimatedQuantity"
            value={formData.estimatedQuantity}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] focus:outline-none focus:border-[#A88B68] focus:bg-white transition-colors"
          >
            {quantityOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 5: Specifications & Customization Requirements */}
      <div>
        <label
          htmlFor="preferredSpecifications"
          className="block text-xs uppercase tracking-wider font-semibold text-[#1E201E] mb-1.5"
        >
          Preferred Sizes, Colors, or Packaging Requirements
        </label>
        <input
          type="text"
          id="preferredSpecifications"
          name="preferredSpecifications"
          value={formData.preferredSpecifications}
          onChange={handleChange}
          placeholder="e.g. 70x140cm Bath Towels, Slate Blue & Milky White, Custom barcode labels, FOB Nhava Sheva"
          className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] placeholder-[#8E7F6C]/60 focus:outline-none focus:border-[#A88B68] focus:bg-white transition-colors"
        />
      </div>

      {/* Row 6: Detailed Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-xs uppercase tracking-wider font-semibold text-[#1E201E] mb-1.5"
        >
          Additional Commercial Details or Questions
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Please share any target delivery timelines, Incoterm preferences (FOB/CIF), sampling requirements, or port of destination..."
          className="w-full px-3.5 py-2.5 text-sm bg-[#F8F6F1] border border-[#DDD5C9] rounded-sm text-[#1E201E] placeholder-[#8E7F6C]/60 focus:outline-none focus:border-[#A88B68] focus:bg-white transition-colors resize-y"
        />
      </div>

      {/* Consent Checkbox */}
      <div className="flex items-start space-x-2.5 pt-1">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          checked={formData.consent}
          onChange={handleCheckbox}
          className="mt-1 h-4 w-4 rounded border-[#DDD5C9] text-[#A88B68] focus:ring-[#A88B68]"
        />
        <label htmlFor="consent" className="text-xs text-[#575A57] leading-relaxed">
          I consent to STERLING EXIM using the provided business contact details to prepare and supply requested quotations.
        </label>
      </div>

      {/* Submit Button */}
      <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto luxury-button-primary text-xs py-3.5 px-8 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Commercial Enquiry</span>
              <Send className="w-3.5 h-3.5" />
            </>
          )}
        </button>

        <span className="text-xs text-[#8E7F6C]">
          Direct response via WhatsApp or Email within 24 business hours.
        </span>
      </div>
    </form>
  );
}
