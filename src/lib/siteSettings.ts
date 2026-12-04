/**
 * ============================================================================
 * STERLING EXIM — SITE SETTINGS & WHATSAPP CONTROLS
 * ============================================================================
 * Manages runtime communication settings:
 * - WhatsApp Floating Button ON / OFF toggle
 * - Active WhatsApp business phone number
 * - Custom prefilled inquiry message
 * - Real-time synchronization across public site and admin portal
 * ============================================================================
 */

export interface SiteSettings {
  whatsappEnabled: boolean;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappPrefilledMessage: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  whatsappEnabled: true,
  whatsappNumber: '918999393831',
  whatsappDisplay: '+91 89993 93831',
  whatsappPrefilledMessage:
    'Hello STERLING EXIM, I visited your website and would like to know more about your towel products and business enquiries.',
};

const SETTINGS_KEY = 'sterling_site_settings_v1';

/**
 * Clean phone number to WhatsApp Click-to-Chat standard:
 * Digits only, no +, no spaces, no dashes
 */
export function sanitizeWhatsAppNumber(input: string): string {
  return input.replace(/[^\d]/g, '');
}

/**
 * Format raw digits for friendly display (e.g. 918999393831 -> +91 89993 93831)
 */
export function formatWhatsAppDisplay(digits: string): string {
  const clean = sanitizeWhatsAppNumber(digits);
  if (clean.length === 12 && clean.startsWith('91')) {
    return `+91 ${clean.slice(2, 7)} ${clean.slice(7)}`;
  }
  if (clean.length >= 10) {
    return `+${clean}`;
  }
  return clean;
}

/**
 * Get current site settings
 */
export function getSiteSettings(): SiteSettings {
  if (typeof window === 'undefined') {
    return DEFAULT_SITE_SETTINGS;
  }

  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) {
      return DEFAULT_SITE_SETTINGS;
    }
    const parsed = JSON.parse(raw);
    return {
      whatsappEnabled: typeof parsed.whatsappEnabled === 'boolean' ? parsed.whatsappEnabled : true,
      whatsappNumber: parsed.whatsappNumber ? sanitizeWhatsAppNumber(parsed.whatsappNumber) : DEFAULT_SITE_SETTINGS.whatsappNumber,
      whatsappDisplay: parsed.whatsappDisplay || formatWhatsAppDisplay(parsed.whatsappNumber || DEFAULT_SITE_SETTINGS.whatsappNumber),
      whatsappPrefilledMessage: parsed.whatsappPrefilledMessage || DEFAULT_SITE_SETTINGS.whatsappPrefilledMessage,
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

/**
 * Save site settings and broadcast update
 */
export function saveSiteSettings(updated: Partial<SiteSettings>): SiteSettings {
  const current = getSiteSettings();
  const cleanNumber = updated.whatsappNumber !== undefined
    ? sanitizeWhatsAppNumber(updated.whatsappNumber)
    : current.whatsappNumber;

  const newSettings: SiteSettings = {
    whatsappEnabled: updated.whatsappEnabled !== undefined ? updated.whatsappEnabled : current.whatsappEnabled,
    whatsappNumber: cleanNumber,
    whatsappDisplay: updated.whatsappDisplay || formatWhatsAppDisplay(cleanNumber),
    whatsappPrefilledMessage: updated.whatsappPrefilledMessage !== undefined
      ? updated.whatsappPrefilledMessage.trim()
      : current.whatsappPrefilledMessage,
  };

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
      window.dispatchEvent(new Event('sterling_settings_updated'));
      // Sync with server API route asynchronously
      fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings),
      }).catch(() => {});
    } catch (e) {
      console.error('Failed to save site settings:', e);
    }
  }

  return newSettings;
}

/**
 * Reset site settings to verified defaults
 */
export function resetSiteSettingsToDefault(): SiteSettings {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SITE_SETTINGS));
      window.dispatchEvent(new Event('sterling_settings_updated'));
      // Sync reset with server API route
      fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_SITE_SETTINGS),
      }).catch(() => {});
    } catch (e) {
      console.error('Failed to reset site settings:', e);
    }
  }
  return DEFAULT_SITE_SETTINGS;
}

/**
 * Fetch and sync settings from server
 */
export async function syncSiteSettingsFromServer(): Promise<SiteSettings> {
  if (typeof window === 'undefined') return DEFAULT_SITE_SETTINGS;
  try {
    const res = await fetch('/api/admin/settings');
    if (res.ok) {
      const data = await res.json();
      if (data?.settings) {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(data.settings));
        window.dispatchEvent(new Event('sterling_settings_updated'));
        return data.settings;
      }
    }
  } catch {
    // fallback to local storage
  }
  return getSiteSettings();
}
