/**
 * ============================================================================
 * STERLING EXIM — HERO SHOWCASE & SLIDER STORE
 * ============================================================================
 * Manages runtime homepage hero slider settings:
 * - Auto-scroll ON / OFF toggle
 * - Rotation interval (default 5 seconds)
 * - Pause on hover preference
 * - Slide CRUD (Add, Edit, Delete, Reorder, Toggle Active)
 * - Real-time synchronization across public site and admin portal
 * ============================================================================
 */

export interface HeroSlide {
  id: string;
  name: string;
  tag: string;
  spec: string;
  image: string;
  alt: string;
  active: boolean;
  order: number;
}

export interface HeroSliderSettings {
  autoScrollEnabled: boolean;
  intervalSeconds: number; // 3, 5, 7, 10
  pauseOnHover: boolean;
  slides: HeroSlide[];
}

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slate-blue',
    name: '400 GSM Slate Blue Collection',
    tag: 'Everyday Luxury Terry',
    spec: '100% Cotton • Double-Stripe Dobby',
    image: '/images/hero/hero-slate-blue-bench.webp',
    alt: 'STERLING EXIM 400 GSM Slate Blue bath towels folded on natural wood bench',
    active: true,
    order: 0,
  },
  {
    id: 'milky-white',
    name: 'Milky White Hotel & Spa Collection',
    tag: 'Hospitality & Commercial',
    spec: '100% Cotton • Dual Chevron Satin Dobby',
    image: '/images/products/milky-white-bed-stack.webp',
    alt: 'STERLING EXIM Milky White Hotel bath towels with dual chevron dobby border',
    active: true,
    order: 1,
  },
  {
    id: 'maroon',
    name: 'Classic Dobby Luxury Maroon',
    tag: 'Boutique & Premium Bath',
    spec: '100% Cotton • Rich Dobby Header',
    image: '/images/hero/hero-maroon-stack.webp',
    alt: 'STERLING EXIM Classic Maroon luxury bath towels stack on marble',
    active: true,
    order: 2,
  },
  {
    id: 'terracotta',
    name: 'Tuscan Terracotta Collection',
    tag: 'Earthy Warm Tones',
    spec: '100% Cotton • Calibrated Density',
    image: '/images/hero/hero-terracotta-bench.webp',
    alt: 'STERLING EXIM Tuscan Terracotta bath towels in natural spa setting',
    active: true,
    order: 3,
  },
];

export const DEFAULT_HERO_SETTINGS: HeroSliderSettings = {
  autoScrollEnabled: true,
  intervalSeconds: 5,
  pauseOnHover: true,
  slides: DEFAULT_HERO_SLIDES,
};

const STORAGE_KEY = 'sterling_hero_settings_v1';

/**
 * Get current hero slider settings
 */
export function getHeroSettings(): HeroSliderSettings {
  if (typeof window === 'undefined') {
    return DEFAULT_HERO_SETTINGS;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_HERO_SETTINGS;
    }
    const parsed = JSON.parse(raw);
    return {
      autoScrollEnabled:
        typeof parsed.autoScrollEnabled === 'boolean'
          ? parsed.autoScrollEnabled
          : DEFAULT_HERO_SETTINGS.autoScrollEnabled,
      intervalSeconds:
        typeof parsed.intervalSeconds === 'number' && parsed.intervalSeconds > 0
          ? parsed.intervalSeconds
          : DEFAULT_HERO_SETTINGS.intervalSeconds,
      pauseOnHover:
        typeof parsed.pauseOnHover === 'boolean'
          ? parsed.pauseOnHover
          : DEFAULT_HERO_SETTINGS.pauseOnHover,
      slides:
        Array.isArray(parsed.slides) && parsed.slides.length > 0
          ? parsed.slides
          : DEFAULT_HERO_SLIDES,
    };
  } catch {
    return DEFAULT_HERO_SETTINGS;
  }
}

/**
 * Save hero slider settings and broadcast update
 */
export function saveHeroSettings(
  updated: Partial<HeroSliderSettings>
): HeroSliderSettings {
  const current = getHeroSettings();

  const newSettings: HeroSliderSettings = {
    autoScrollEnabled:
      updated.autoScrollEnabled !== undefined
        ? updated.autoScrollEnabled
        : current.autoScrollEnabled,
    intervalSeconds:
      updated.intervalSeconds !== undefined
        ? updated.intervalSeconds
        : current.intervalSeconds,
    pauseOnHover:
      updated.pauseOnHover !== undefined
        ? updated.pauseOnHover
        : current.pauseOnHover,
    slides:
      updated.slides !== undefined
        ? updated.slides
        : current.slides,
  };

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
      window.dispatchEvent(new Event('sterling_hero_settings_updated'));

      // Asynchronously sync with server route
      fetch('/api/admin/hero', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings),
      }).catch(() => {});
    } catch (e) {
      console.error('Failed to save hero settings:', e);
    }
  }

  return newSettings;
}

/**
 * Reset hero slider settings to default collections
 */
export function resetHeroSettingsToDefault(): HeroSliderSettings {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_HERO_SETTINGS));
      window.dispatchEvent(new Event('sterling_hero_settings_updated'));

      fetch('/api/admin/hero', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(DEFAULT_HERO_SETTINGS),
      }).catch(() => {});
    } catch (e) {
      console.error('Failed to reset hero settings:', e);
    }
  }
  return DEFAULT_HERO_SETTINGS;
}

/**
 * Fetch and sync hero settings from server
 */
export async function syncHeroSettingsFromServer(): Promise<HeroSliderSettings> {
  if (typeof window === 'undefined') return DEFAULT_HERO_SETTINGS;
  try {
    const res = await fetch('/api/admin/hero');
    if (res.ok) {
      const data = await res.json();
      if (data?.settings) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data.settings));
        window.dispatchEvent(new Event('sterling_hero_settings_updated'));
        return data.settings;
      }
    }
  } catch {
    // fallback to local storage
  }
  return getHeroSettings();
}
