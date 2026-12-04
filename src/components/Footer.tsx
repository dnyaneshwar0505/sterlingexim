import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, ShieldCheck, Globe, ArrowUpRight } from 'lucide-react';
import { companyConfig } from '@/data/company';
import { products } from '@/data/products';

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#1E201E] text-[#F8F6F1] border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-white/10">
          {/* Col 1: Brand & Overview (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block group focus:outline-none">
              <div className="relative h-14 sm:h-16 w-auto p-2 rounded bg-[#121312] border border-[#A88B68]/30 shadow-md transition-all duration-300 group-hover:border-[#A88B68]/60 group-hover:shadow-[0_0_20px_rgba(168,139,104,0.15)] flex items-center">
                <Image
                  src={companyConfig.logoFull}
                  alt="STERLING EXIM — Import • Export • Global Trade"
                  width={280}
                  height={95}
                  className="h-full w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-sm text-[#B7AA98] leading-relaxed max-w-sm">
              Connecting international wholesalers, distributors, hospitality groups, and institutional buyers with premium 100% cotton terry towels. Built for commercial durability, rapid absorbency, and consistent export standards.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded text-[#D8C8B2]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#A88B68]" />
                100% Natural Cotton
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded text-[#D8C8B2]">
                <Globe className="w-3.5 h-3.5 text-[#A88B68]" />
                Worldwide B2B Supply
              </span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.16em] text-[#D8C8B2] font-semibold mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#B7AA98]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Product Catalog
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About the Company
                </Link>
              </li>
              <li>
                <Link href="/quality" className="hover:text-white transition-colors">
                  Quality & Documentation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Inquiries
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Product Collections */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.16em] text-[#D8C8B2] font-semibold mb-4">
              Products
            </h4>
            <ul className="space-y-2.5 text-sm text-[#B7AA98]">
              {products.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span>{p.name}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#A88B68] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Commercial Inquiries */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.16em] text-[#D8C8B2] font-semibold mb-4">
              Commercial Desk
            </h4>
            <div className="space-y-3.5 text-xs text-[#B7AA98]">
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#A88B68] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium">Export Inquiries</span>
                  <a
                    href={`mailto:${companyConfig.contact.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {companyConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#A88B68] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-medium">WhatsApp Trade Desk</span>
                  <a
                    href={`https://wa.me/${companyConfig.contact.whatsapp}?text=${encodeURIComponent('Hello Sterling Exim, I am interested in towel sourcing.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {companyConfig.contact.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A88B68] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block text-white font-medium">Registered Office Address</span>
                  <address className="not-italic text-xs text-[#B7AA98] leading-relaxed">
                    <span className="block">{companyConfig.contact.address.line1},</span>
                    <span className="block">{companyConfig.contact.address.line2},</span>
                    <span className="block">{companyConfig.contact.address.city} – {companyConfig.contact.address.postalCode}, {companyConfig.contact.address.state}, {companyConfig.contact.address.country}.</span>
                  </address>
                  <a
                    href={companyConfig.contact.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#A88B68] hover:text-[#D8C8B2] transition-colors pt-0.5"
                    aria-label="View STERLING EXIM Registered Office on Google Maps"
                  >
                    <span>View on Google Maps</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#A88B68] hover:text-[#C9B294] transition-colors"
              >
                <span>Request B2B Quotation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#8E7F6C] gap-4">
          <p>© {currentYear} STERLING EXIM. All rights reserved. International towel trade & export.</p>
          <div className="flex items-center space-x-6 text-[11px]">
            <Link href="/privacy-policy" className="hover:text-[#D8C8B2] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/quality" className="hover:text-[#D8C8B2] transition-colors">
              Quality Assurance
            </Link>
            <Link href="/admin" className="hover:text-[#D8C8B2] transition-colors">
              Client Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
