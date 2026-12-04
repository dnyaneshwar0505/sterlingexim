'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Inbox,
  ExternalLink,
  LogOut,
  User,
  Menu,
  X,
  Shield,
  Layers,
  Settings,
} from 'lucide-react';
import { companyConfig } from '@/data/company';
import { getAdminSession, logoutAdmin } from '@/lib/auth';

export default function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [sessionUser, setSessionUser] = useState<string>('Executive Desk');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const session = getAdminSession();
    if (session?.email) {
      setSessionUser(session.email);
    }
  }, []);

  const handleLogout = () => {
    logoutAdmin();
    router.push('/admin/login');
  };

  const navLinks = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Products', href: '/admin/products', icon: Package },
    { name: 'Add Product', href: '/admin/products/add', icon: PlusCircle },
    { name: 'Inquiries Desk', href: '/admin/enquiries', icon: Inbox },
    { name: 'Showcase & Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <header className="bg-[#161716] border-b border-[#2C2E2C] text-[#F8F6F1] sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand & Portal Badge */}
          <div className="flex items-center gap-3">
            <Link href="/admin/dashboard" className="flex items-center gap-3 group focus:outline-none">
              <div className="relative h-9 w-9 rounded-sm overflow-hidden bg-[#121312] border border-[#A88B68]/40 shadow-sm shrink-0 flex items-center justify-center p-0.5">
                <Image
                  src={companyConfig.logoSymbol}
                  alt="STERLING EXIM"
                  width={36}
                  height={36}
                  className="object-contain h-full w-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base font-bold tracking-wider text-white group-hover:text-[#D8C8B2] transition-colors leading-none">
                  STERLING EXIM
                </span>
                <span className="text-[9px] tracking-widest uppercase text-[#A88B68] font-semibold mt-0.5 flex items-center gap-1">
                  <Shield className="w-2.5 h-2.5 text-[#A88B68]" />
                  Product Admin Panel
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || (link.href === '/admin/products' && pathname.startsWith('/admin/products/edit'));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#A88B68] text-white shadow-sm'
                      : 'text-[#B7AA98] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* User & Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="/products"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs text-[#D8C8B2] hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
              title="View Public Catalogue in New Tab"
            >
              <span>Public Website</span>
              <ExternalLink className="w-3 h-3 text-[#A88B68]" />
            </a>

            <div className="h-4 w-[1px] bg-white/20" />

            <div className="flex items-center gap-2 text-xs text-[#B7AA98]">
              <div className="w-6 h-6 rounded-full bg-[#252525] border border-white/10 flex items-center justify-center text-[#A88B68]">
                <User className="w-3.5 h-3.5" />
              </div>
              <span className="hidden xl:inline max-w-[160px] truncate">{sessionUser}</span>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs text-rose-300 hover:text-white hover:bg-rose-950/40 border border-rose-900/40 transition-colors"
              title="Log out from admin session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm text-[#D8C8B2] hover:text-white hover:bg-white/5 focus:outline-none"
              aria-label="Toggle admin navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#2C2E2C] bg-[#121312] px-4 pt-3 pb-4 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-sm text-xs font-medium ${
                  isActive
                    ? 'bg-[#A88B68] text-white'
                    : 'text-[#B7AA98] hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.name}</span>
              </Link>
            );
          })}

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <a
              href="/products"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3 py-2 rounded-sm text-xs text-[#D8C8B2] bg-white/5 border border-white/10"
            >
              <span className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-[#A88B68]" />
                <span>View Public Catalogue</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 w-full px-3 py-2 rounded-sm text-xs text-rose-300 bg-rose-950/30 border border-rose-900/40"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
