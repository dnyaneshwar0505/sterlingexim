'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Settings,
  Shield,
  MessageCircle,
  Building,
  Mail,
  Phone,
  CheckCircle2,
  ChevronLeft,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import AdminGuard from '@/components/admin/AdminGuard';
import WhatsAppSettingsCard from '@/components/admin/WhatsAppSettingsCard';
import HeroSliderSettingsCard from '@/components/admin/HeroSliderSettingsCard';
import AdminPasswordCard from '@/components/admin/AdminPasswordCard';
import { companyConfig } from '@/data/company';

export default function AdminSettingsPage() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <AdminGuard>
      <div className="space-y-8 max-w-5xl">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-[#161716] border border-[#A88B68] text-white px-5 py-3 rounded-sm shadow-2xl flex items-center gap-3 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-[#A88B68]" />
            <span className="text-xs font-medium">{toastMessage}</span>
          </div>
        )}

        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#232423]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Link
                href="/admin/dashboard"
                className="text-xs text-[#8E7F6C] hover:text-[#D8C8B2] flex items-center gap-1 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Back to Dashboard</span>
              </Link>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Website & Communication Settings
            </h1>
            <p className="text-xs text-[#B7AA98] mt-1">
              Configure visitor contact channels, WhatsApp chatbot visibility, and verified business credentials.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/dashboard"
              className="luxury-button-secondary text-xs py-2 px-4 border-[#333633] text-white"
            >
              Inventory Dashboard
            </Link>
          </div>
        </div>

        {/* Admin Account & Password Management */}
        <AdminPasswordCard onNotify={showToast} />

        {/* Homepage Hero Showcase & Auto-Scroller Controls */}
        <HeroSliderSettingsCard onNotify={showToast} />

        {/* WhatsApp Chatbot Control Card */}
        <WhatsAppSettingsCard onNotify={showToast} />

        {/* Business Office & Contact Verification Reference Card */}
        <div className="bg-[#161716] border border-[#2C2E2C] rounded-sm p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-[#232423]">
            <div className="w-8 h-8 rounded-sm bg-[#A88B68]/15 border border-[#A88B68]/30 text-[#A88B68] flex items-center justify-center shrink-0">
              <Building className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-white">
                Verified Business Entity & Registered Office
              </h3>
              <p className="text-xs text-[#8E7F6C]">
                Registered company contact details displayed in public website footer and Contact Us page.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
            <div className="p-3.5 bg-[#121312] border border-[#2C2E2C] rounded-sm space-y-2">
              <div className="flex items-center gap-2 text-[#A88B68] font-semibold uppercase tracking-wider text-[10px]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Registered Office Address</span>
              </div>
              <p className="text-white leading-relaxed">
                B-302, Bhoomi Blessings, Near Baby English School, Tapkir Nagar, Rahatani, Pune &ndash; 411017, Maharashtra, India.
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=B-302%2C+Bhoomi+Blessings%2C+Near+Baby+English+School%2C+Tapkir+Nagar%2C+Rahatani%2C+Pune+%E2%80%93+411017%2C+Maharashtra%2C+India"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-[#A88B68] hover:text-[#D8C8B2] transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="p-3.5 bg-[#121312] border border-[#2C2E2C] rounded-sm space-y-3">
              <div className="flex items-center gap-2 text-[#A88B68] font-semibold uppercase tracking-wider text-[10px]">
                <Mail className="w-3.5 h-3.5" />
                <span>Inquiry Channels</span>
              </div>
              <div className="space-y-1.5 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-[#8E7F6C]">Official Email:</span>
                  <span className="font-mono">{companyConfig.contact.email}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#8E7F6C]">Export Desk Phone:</span>
                  <span className="font-mono">{companyConfig.contact.phone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#8E7F6C]">WhatsApp Default:</span>
                  <span className="font-mono text-[#25D366]">{companyConfig.contact.whatsappDisplay}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminGuard>
  );
}