'use client';

import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Phone,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  Save,
  Eye,
  EyeOff,
  Sparkles,
  Info,
  ShieldCheck,
} from 'lucide-react';
import {
  SiteSettings,
  DEFAULT_SITE_SETTINGS,
  getSiteSettings,
  saveSiteSettings,
  resetSiteSettingsToDefault,
  sanitizeWhatsAppNumber,
  formatWhatsAppDisplay,
  syncSiteSettingsFromServer,
} from '@/lib/siteSettings';

interface WhatsAppSettingsCardProps {
  onNotify?: (message: string) => void;
}

export default function WhatsAppSettingsCard({ onNotify }: WhatsAppSettingsCardProps) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [phoneNumberInput, setPhoneNumberInput] = useState<string>(DEFAULT_SITE_SETTINGS.whatsappNumber);
  const [enabled, setEnabled] = useState<boolean>(true);
  const [message, setMessage] = useState<string>(DEFAULT_SITE_SETTINGS.whatsappPrefilledMessage);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  // Load existing settings on mount
  useEffect(() => {
    const current = getSiteSettings();
    setSettings(current);
    setEnabled(current.whatsappEnabled);
    setPhoneNumberInput(current.whatsappNumber);
    setMessage(current.whatsappPrefilledMessage);

    // Sync from server
    syncSiteSettingsFromServer().then((synced) => {
      setSettings(synced);
      setEnabled(synced.whatsappEnabled);
      setPhoneNumberInput(synced.whatsappNumber);
      setMessage(synced.whatsappPrefilledMessage);
    });

    const handleExternalUpdate = () => {
      const updated = getSiteSettings();
      setSettings(updated);
      setEnabled(updated.whatsappEnabled);
      setPhoneNumberInput(updated.whatsappNumber);
      setMessage(updated.whatsappPrefilledMessage);
    };

    window.addEventListener('sterling_settings_updated', handleExternalUpdate);
    return () => window.removeEventListener('sterling_settings_updated', handleExternalUpdate);
  }, []);

  const cleanNumber = sanitizeWhatsAppNumber(phoneNumberInput);
  const displayFormatted = formatWhatsAppDisplay(cleanNumber);
  const testUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message.trim())}`;

  // Validate number format
  const isValidNumber = cleanNumber.length >= 10 && cleanNumber.length <= 15;

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorText(null);

    if (!cleanNumber) {
      setErrorText('Please enter a valid WhatsApp business phone number with country code.');
      return;
    }

    if (cleanNumber.length < 10) {
      setErrorText('Phone number is too short. Include country code (e.g. 91 for India).');
      return;
    }

    setIsSaving(true);

    const saved = saveSiteSettings({
      whatsappEnabled: enabled,
      whatsappNumber: cleanNumber,
      whatsappDisplay: displayFormatted,
      whatsappPrefilledMessage: message.trim(),
    });

    setSettings(saved);
    setPhoneNumberInput(saved.whatsappNumber);
    setIsSaving(false);
    setSavedSuccess(true);

    const toastMsg = enabled
      ? `WhatsApp floating chat updated & ACTIVE on website (${displayFormatted})`
      : 'WhatsApp floating chat is now DISABLED on public website';

    if (onNotify) {
      onNotify(toastMsg);
    }

    setTimeout(() => {
      setSavedSuccess(false);
    }, 4000);
  };

  const handleToggle = () => {
    const nextState = !enabled;
    setEnabled(nextState);
  };

  const handleReset = () => {
    if (confirm('Reset WhatsApp number and message back to default verified number (+91 89993 93831)?')) {
      const def = resetSiteSettingsToDefault();
      setSettings(def);
      setEnabled(def.whatsappEnabled);
      setPhoneNumberInput(def.whatsappNumber);
      setMessage(def.whatsappPrefilledMessage);
      setErrorText(null);
      if (onNotify) {
        onNotify('WhatsApp settings restored to verified default (+91 89993 93831).');
      }
    }
  };

  return (
    <div className="bg-[#161716] border border-[#2C2E2C] rounded-sm p-5 sm:p-7 shadow-lg space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#232423]">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 rounded-sm bg-[#25D366]/15 border border-[#25D366]/30 text-[#25D366] flex items-center justify-center shrink-0">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-white tracking-tight">
                WhatsApp Floating Chat & Widget Controls
              </h2>
              {enabled ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-emerald-950/60 text-emerald-400 border border-emerald-700/50">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                  Live on Website
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-zinc-900 text-zinc-400 border border-zinc-700/50">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                  Disabled / Hidden
                </span>
              )}
            </div>
            <p className="text-xs text-[#B7AA98] mt-1">
              Toggle the floating WhatsApp chatbot on or off and update the business phone number anytime.
            </p>
          </div>
        </div>

        {/* Quick Reset */}
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs text-[#8E7F6C] hover:text-[#D8C8B2] border border-[#2C2E2C] hover:border-white/20 transition-colors self-start sm:self-auto"
          title="Restore verified default (+91 89993 93831)"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Toggle & Number */}
          <div className="lg:col-span-6 space-y-5">
            {/* 1. ON / OFF TOGGLE SWITCH */}
            <div className="bg-[#121312] border border-[#2C2E2C] p-4 rounded-sm flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider text-[#A88B68] font-bold block">
                  Chatbot Widget Visibility
                </span>
                <p className="text-xs font-medium text-white">
                  {enabled ? 'WhatsApp Floating Button is ON' : 'WhatsApp Floating Button is OFF'}
                </p>
                <p className="text-[11px] text-[#8E7F6C]">
                  {enabled
                    ? 'Prospective buyers see the floating WhatsApp chat button in the bottom-right corner.'
                    : 'The button is completely hidden from all public website pages.'}
                </p>
              </div>

              {/* Big Interactive Toggle Switch */}
              <button
                type="button"
                role="switch"
                aria-checked={enabled}
                onClick={handleToggle}
                className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-[#121312] ${
                  enabled ? 'bg-[#25D366]' : 'bg-[#2C2E2C]'
                }`}
              >
                <span className="sr-only">Toggle WhatsApp floating chatbot</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    enabled ? 'translate-x-7' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* 2. PHONE NUMBER INPUT */}
            <div className="space-y-2">
              <label htmlFor="whatsapp-number-input" className="block text-xs font-semibold uppercase tracking-wider text-[#D8C8B2]">
                WhatsApp Business Phone Number <span className="text-[#A88B68]">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8E7F6C]">
                  <Phone className="w-4 h-4 text-[#25D366]" />
                </div>
                <input
                  id="whatsapp-number-input"
                  type="text"
                  value={phoneNumberInput}
                  onChange={(e) => {
                    setPhoneNumberInput(e.target.value);
                    if (errorText) setErrorText(null);
                  }}
                  placeholder="e.g. 918999393831"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#0F100F] border border-[#333633] rounded-sm text-sm text-white placeholder-[#575A57] font-mono focus:outline-none focus:border-[#A88B68]"
                />
              </div>

              {/* Validation / Formatted Display */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-[#8E7F6C] pt-0.5">
                <span>
                  Digits with country code (e.g. <strong className="text-[#D8C8B2]">91</strong> for India). No + or dashes.
                </span>
                {cleanNumber && (
                  <span className="font-mono text-emerald-400">
                    Live Display: <strong>{displayFormatted}</strong>
                  </span>
                )}
              </div>

              {errorText && (
                <p className="text-xs text-rose-400 mt-1 flex items-center gap-1.5 font-medium">
                  <span>&bull;</span> {errorText}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Prefilled Message & Live Preview */}
          <div className="lg:col-span-6 space-y-4">
            {/* 3. PREFILLED MESSAGE */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="whatsapp-message-input" className="block text-xs font-semibold uppercase tracking-wider text-[#D8C8B2]">
                  Prefilled Greeting / Inquiry Message
                </label>
                <span className="text-[10px] text-[#8E7F6C]">{message.length} chars</span>
              </div>
              <textarea
                id="whatsapp-message-input"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter the initial inquiry message visitors will send to your WhatsApp..."
                className="w-full p-3 bg-[#0F100F] border border-[#333633] rounded-sm text-xs text-white placeholder-[#575A57] focus:outline-none focus:border-[#A88B68] leading-relaxed resize-none"
              />
              <p className="text-[11px] text-[#8E7F6C]">
                When buyers tap the button, WhatsApp opens with this message automatically typed in their chat bar.
              </p>
            </div>

            {/* Live WhatsApp Action Preview */}
            <div className="p-3.5 bg-[#121312] border border-[#2C2E2C] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MessageCircle className="w-4 h-4 fill-current" />
                </div>
                <div className="min-w-0">
                  <div className="text-white font-medium truncate">
                    wa.me/{cleanNumber || '918999393831'}
                  </div>
                  <div className="text-[10px] text-[#8E7F6C] truncate max-w-xs">
                    &ldquo;{message.slice(0, 50)}...&rdquo;
                  </div>
                </div>
              </div>

              <a
                href={testUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium bg-[#25D366]/20 text-[#25D366] hover:bg-[#25D366] hover:text-white border border-[#25D366]/40 transition-colors shrink-0"
                title="Verify Click-to-Chat in WhatsApp Web or Mobile"
              >
                <span>Test Chat Link</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#232423]">
          <div className="flex items-center gap-2 text-xs text-[#8E7F6C]">
            <ShieldCheck className="w-4 h-4 text-[#A88B68]" />
            <span>Updates take effect immediately across all website visitors.</span>
          </div>

          <div className="flex items-center gap-3">
            {savedSuccess && (
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium animate-fade-in">
                <CheckCircle2 className="w-4 h-4" />
                <span>Saved & Live!</span>
              </span>
            )}

            <button
              type="submit"
              disabled={isSaving}
              className="luxury-button-gold text-xs py-2.5 px-6 shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Saving Changes...' : 'Save WhatsApp Settings'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}