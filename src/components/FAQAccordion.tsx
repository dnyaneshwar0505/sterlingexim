'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'What types and specifications of towels does STERLING EXIM supply?',
    answer:
      'STERLING EXIM specializes in 100% pure natural cotton terry towels. Our verified product collections include 400 GSM Everyday Luxury bath towels (light-to-medium plush, quick-drying with a dual-stripe satin dobby border), 500 GSM Premium Plush bath towels (heavyweight luxury with a triple satin dobby border), and Classic Chevron Dobby towels in deep wine maroon. Matching hand towels, face towels, and bath sheets can be quoted on inquiry.',
  },
  {
    question: 'What are the typical Minimum Order Quantities (MOQs)?',
    answer:
      'Standard wholesale MOQs generally begin at 1,000 to 1,200 pieces per color for catalogue specifications. For full container shipments (20ft FCL or 40ft HQ FCL), we can coordinate mixed assortments across different GSMs and colorways. Commercial buyers seeking trial sampling or initial evaluation batches are invited to discuss feasible minimums with our trade desk.',
  },
  {
    question: 'Are product samples available before placing a commercial order?',
    answer:
      'Yes. We provide physical product quality swatches and sample pieces to qualified importers, wholesalers, hotel procurement teams, and commercial buyers to evaluate fiber feel, weave density, dobby craftsmanship, and absorbency before placing bulk production orders.',
  },
  {
    question: 'Can products be customized with private label branding or packaging?',
    answer:
      'Yes. Depending on order volume, we support private label customization including custom woven brand labels, barcode hangtags, individual retail polybagging, satin ribbon wrapping, and export-compliant outer carton markings.',
  },
  {
    question: 'Which international trade terms (Incoterms) and ports are supported?',
    answer:
      'We regularly quote under standard Incoterms including FOB (Free on Board), CIF (Cost, Insurance & Freight), CFR (Cost and Freight), and EXW (Ex Works). Shipments are coordinated through premier Indian container gateways such as Nhava Sheva (JNPT Mumbai) and Mundra Port.',
  },
  {
    question: 'What trade documentation is provided with export shipments?',
    answer:
      'All commercial export shipments are accompanied by standard global trade documents: Commercial Invoice, Packing List, Ocean Bill of Lading (B/L) or Sea Waybill, Certificate of Origin (COO), and factory batch inspection reports. Additional inspection certifications can be coordinated as needed.',
  },
  {
    question: 'What information should I provide to obtain an accurate commercial quotation?',
    answer:
      'To provide a fast and precise proforma quotation, please indicate your required GSM or collection of interest, desired sizes, estimated quantity per colorway, destination port, and preferred delivery schedule via our enquiry form or direct WhatsApp line.',
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`border rounded-sm transition-all duration-200 ${
              isOpen
                ? 'bg-white border-[#B7AA98] shadow-sm'
                : 'bg-white/80 border-[#E8E3DA] hover:border-[#DDD5C9]'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full py-4 px-5 sm:px-6 flex items-center justify-between text-left focus:outline-none"
              aria-expanded={isOpen}
            >
              <span className="font-serif text-base sm:text-lg font-semibold text-[#1E201E] pr-4">
                {faq.question}
              </span>
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                  isOpen
                    ? 'bg-[#1E201E] text-white rotate-180'
                    : 'bg-[#F0ECE4] text-[#1E201E]'
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>

            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-[#575A57] leading-relaxed border-t border-[#E8E3DA]/50">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
