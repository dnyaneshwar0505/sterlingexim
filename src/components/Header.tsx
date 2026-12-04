'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, Phone, Mail, ShoppingBag } from 'lucide-react';
import { companyConfig } from '@/data/company';
import { useQuote } from '@/context/QuoteContext';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Quality', href: '/quality' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { items, openDrawer } = useQuote();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#121312]/98 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.5)] border-b border-[#C5A265]/25'
            : 'bg-[#121312] border-b border-[#C5A265]/20'
        }`}
      >
        {/* Top utility announcement bar (matching logo noir & gold) */}
        <div className="bg-[#0C0D0C] text-[#C5A265] text-xs py-1.5 px-4 sm:px-8 border-b border-[#C5A265]/15">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-[11px] sm:text-xs">
            <div className="flex items-center space-x-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A265] animate-pulse" />
              <span className="hidden sm:inline font-medium text-[#F5F5F7] tracking-wide">
                STERLING EXIM &bull; International B2B Towel Sourcing & Export
              </span>
              <span className="inline-block sm:hidden text-[#F5F5F7]">
                Towel Sourcing & Global Trade
              </span>
            </div>
            <div className="flex items-center space-x-6 text-[11px]">
              <a
                href={`mailto:${companyConfig.contact.email}`}
                className="hover:text-white transition-colors flex items-center gap-1.5 text-[#D4AF37]"
              >
                <Mail className="w-3 h-3 text-[#C5A265]" />
                <span className="hidden md:inline">{companyConfig.contact.email}</span>
                <span className="md:hidden">Email Desk</span>
              </a>
              <a
                href={`https://wa.me/${companyConfig.contact.whatsapp}?text=${encodeURIComponent('Hello STERLING EXIM, I would like to inquire about your towel collections and sourcing requirements.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1.5 font-medium text-[#25D366]"
              >
                <Phone className="w-3 h-3" />
                <span className="hidden md:inline">WhatsApp Inquiries</span>
                <span className="md:hidden">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 sm:h-22">
            {/* Logo Brand Link */}
            <Link
              href="/"
              className="group flex items-center gap-3.5 focus:outline-none"
              aria-label="STERLING EXIM Home"
            >
              <div className="relative h-11 w-11 sm:h-12 sm:w-12 rounded-sm overflow-hidden bg-[#08080A] border border-[#C5A265]/40 shadow-sm shrink-0 flex items-center justify-center p-0.5">
                <Image
                  src={companyConfig.logoSymbol}
                  alt="STERLING EXIM Logo"
                  width={64}
                  height={64}
                  className="object-contain h-full w-full transition-transform duration-300 group-hover:scale-105"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl tracking-[0.14em] font-bold text-white group-hover:text-[#C5A265] transition-colors leading-none">
                  STERLING <span className="text-[#C5A265]">EXIM</span>
                </span>
                <span className="text-[9px] tracking-[0.24em] uppercase text-[#C5A265] font-semibold mt-1">
                  Towel Sourcing &bull; Global Trade
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-9">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-xs uppercase tracking-[0.14em] font-medium transition-colors py-1 relative ${
                      isActive
                        ? 'text-[#C5A265] font-semibold'
                        : 'text-[#D0D0D0] hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#C5A265] rounded-full shadow-[0_0_8px_rgba(197,162,101,0.6)]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right-Side Actions */}
            <div className="hidden sm:flex items-center space-x-3.5">
              {/* Quote Basket */}
              <button
                type="button"
                onClick={openDrawer}
                className="px-3.5 py-2 rounded-xs text-xs font-medium tracking-wide text-white bg-[#1A1C1A] border border-[#C5A265]/40 hover:border-[#C5A265] hover:text-[#C5A265] transition-all duration-200 flex items-center gap-2 shadow-xs"
                aria-label="View Quotation Basket"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#C5A265]" />
                <span>Quote Basket</span>
                {items.length > 0 && (
                  <span className="min-w-4 h-4 px-1 rounded-full bg-[#C5A265] text-[#121312] text-[10px] font-bold flex items-center justify-center">
                    {items.length}
                  </span>
                )}
              </button>

              {/* Request a Quote Button */}
              <button
                type="button"
                onClick={openDrawer}
                className="px-4 py-2 rounded-xs text-xs font-bold uppercase tracking-wider text-[#121312] bg-[#C5A265] hover:bg-[#D4AF37] transition-all duration-200 flex items-center gap-2 shadow-[0_2px_12px_rgba(197,162,101,0.3)]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile Actions: Basket + Hamburger */}
            <div className="flex items-center space-x-2 sm:hidden">
              <button
                type="button"
                onClick={openDrawer}
                className="p-2 text-white hover:text-[#C5A265] relative"
                aria-label="Open Quote Basket"
              >
                <ShoppingBag className="w-5 h-5 text-[#C5A265]" />
                {items.length > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-[#C5A265] text-[#121312] text-[9px] font-bold flex items-center justify-center">
                    {items.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-white hover:text-[#C5A265] focus:outline-none"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer content */}
          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-[#121312] shadow-2xl p-6 flex flex-col justify-between z-50 border-l border-[#C5A265]/25">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#2C2E2C]">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 rounded-sm overflow-hidden bg-[#08080A] border border-[#C5A265]/40 shadow-xs shrink-0 flex items-center justify-center p-0.5">
                    <Image
                      src={companyConfig.logoSymbol}
                      alt="STERLING EXIM"
                      width={48}
                      height={48}
                      className="object-contain h-full w-full"
                    />
                  </div>
                  <div>
                    <span className="font-serif text-lg tracking-[0.14em] font-bold text-white block">
                      STERLING <span className="text-[#C5A265]">EXIM</span>
                    </span>
                    <p className="text-[9px] tracking-[0.2em] uppercase text-[#C5A265]">
                      Towel Sourcing &bull; Global Trade
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-white hover:text-[#C5A265]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-7 flex flex-col space-y-2">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`text-xs uppercase tracking-[0.14em] font-medium py-3 px-3.5 rounded-sm transition-colors ${
                        isActive
                          ? 'bg-[#1E201E] text-[#C5A265] border-l-2 border-[#C5A265] font-semibold'
                          : 'text-[#D0D0D0] hover:bg-[#1A1C1A] hover:text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-[#2C2E2C] space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openDrawer();
                }}
                className="w-full py-3 px-4 rounded-xs text-xs font-bold uppercase tracking-wider text-[#121312] bg-[#C5A265] hover:bg-[#D4AF37] transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openDrawer();
                }}
                className="w-full py-2.5 px-4 rounded-xs text-xs font-medium tracking-wide text-white bg-[#1A1C1A] border border-[#C5A265]/40 hover:border-[#C5A265] flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#C5A265]" />
                <span>View Quote Basket ({items.length})</span>
              </button>

              <a
                href={`https://wa.me/${companyConfig.contact.whatsapp}?text=${encodeURIComponent('Hello STERLING EXIM, I would like to inquire about your towel collections and sourcing requirements.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xs text-xs font-medium text-white bg-emerald-950/60 border border-emerald-700/60 hover:bg-emerald-900/60 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp Instant Inquiry</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}