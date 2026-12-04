'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Sliders,
  Play,
  Pause,
  Plus,
  Trash2,
  Edit2,
  Check,
  RotateCcw,
  Eye,
  EyeOff,
  MoveUp,
  MoveDown,
  Sparkles,
  Image as ImageIcon,
  CheckCircle2,
  X,
  ExternalLink,
} from 'lucide-react';
import {
  HeroSlide,
  HeroSliderSettings,
  DEFAULT_HERO_SETTINGS,
  DEFAULT_HERO_SLIDES,
  getHeroSettings,
  saveHeroSettings,
  resetHeroSettingsToDefault,
} from '@/lib/heroSliderStore';

interface HeroSliderSettingsCardProps {
  onNotify?: (message: string) => void;
}

// Curated authentic photo library for quick selection
const PRESET_PHOTO_LIBRARY = [
  {
    name: '400 GSM Slate Blue (Bench)',
    url: '/images/hero/hero-slate-blue-bench.webp',
  },
  {
    name: '500 GSM Terracotta (Bench)',
    url: '/images/hero/hero-terracotta-bench.webp',
  },
  {
    name: 'Classic Maroon (Marble Stack)',
    url: '/images/hero/hero-maroon-stack.webp',
  },
  {
    name: 'Milky White (Hotel Bed)',
    url: '/images/products/milky-white-bed-stack.webp',
  },
  {
    name: '400 GSM Tuscan Terracotta',
    url: '/images/products/400gsm-terracotta-bench.webp',
  },
  {
    name: '400 GSM Sunset Coral Red',
    url: '/images/products/400gsm-coral-red-bench.webp',
  },
  {
    name: '400 GSM Blush Pink',
    url: '/images/products/400gsm-blush-pink-bench.webp',
  },
  {
    name: '400 GSM Royal Cobalt Blue',
    url: '/images/products/400gsm-royal-blue-bench.webp',
  },
  {
    name: '500 GSM Royal Cobalt Blue',
    url: '/images/products/500gsm-royal-blue-bench.webp',
  },
  {
    name: '500 GSM Crimson Coral',
    url: '/images/products/500gsm-coral-red-bench.webp',
  },
];

export default function HeroSliderSettingsCard({ onNotify }: HeroSliderSettingsCardProps) {
  const [settings, setSettings] = useState<HeroSliderSettings>(DEFAULT_HERO_SETTINGS);
  const [isEditingModalOpen, setIsEditingModalOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState<Partial<HeroSlide> | null>(null);
  const [slideToDelete, setSlideToDelete] = useState<HeroSlide | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Load settings on mount
  useEffect(() => {
    setSettings(getHeroSettings());

    const handleUpdate = () => {
      setSettings(getHeroSettings());
    };

    window.addEventListener('sterling_hero_settings_updated', handleUpdate);
    return () => window.removeEventListener('sterling_hero_settings_updated', handleUpdate);
  }, []);

  const handleToggleAutoScroll = () => {
    const nextVal = !settings.autoScrollEnabled;
    const updated = saveHeroSettings({ autoScrollEnabled: nextVal });
    setSettings(updated);
    triggerSaved();
    if (onNotify) {
      onNotify(
        nextVal
          ? 'Hero auto-scroll enabled (changes every ' + settings.intervalSeconds + 's)'
          : 'Hero auto-scroll paused/turned off'
      );
    }
  };

  const handleIntervalChange = (seconds: number) => {
    const updated = saveHeroSettings({ intervalSeconds: seconds });
    setSettings(updated);
    triggerSaved();
    if (onNotify) {
      onNotify(`Hero slide transition speed set to ${seconds} seconds`);
    }
  };

  const handleTogglePauseOnHover = () => {
    const nextVal = !settings.pauseOnHover;
    const updated = saveHeroSettings({ pauseOnHover: nextVal });
    setSettings(updated);
    triggerSaved();
    if (onNotify) {
      onNotify(nextVal ? 'Pause on hover enabled' : 'Pause on hover disabled');
    }
  };

  const handleToggleSlideActive = (id: string) => {
    const updatedSlides = settings.slides.map((s) =>
      s.id === id ? { ...s, active: !s.active } : s
    );
    const updated = saveHeroSettings({ slides: updatedSlides });
    setSettings(updated);
    triggerSaved();
    if (onNotify) {
      onNotify('Slide visibility toggled');
    }
  };

  const handleMoveSlide = (index: number, direction: 'up' | 'down') => {
    const newSlides = [...settings.slides];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newSlides.length) return;

    const temp = newSlides[index];
    newSlides[index] = newSlides[targetIndex];
    newSlides[targetIndex] = temp;

    // reindex order
    newSlides.forEach((s, idx) => (s.order = idx));

    const updated = saveHeroSettings({ slides: newSlides });
    setSettings(updated);
    triggerSaved();
    if (onNotify) {
      onNotify('Hero slides reordered');
    }
  };

  const handleDeleteSlide = (slide: HeroSlide) => {
    if (settings.slides.length <= 1) {
      alert('You must keep at least 1 hero slide active.');
      return;
    }
    const updatedSlides = settings.slides.filter((s) => s.id !== slide.id);
    const updated = saveHeroSettings({ slides: updatedSlides });
    setSettings(updated);
    setSlideToDelete(null);
    triggerSaved();
    if (onNotify) {
      onNotify(`Removed "${slide.name}" from hero showcase`);
    }
  };

  const handleOpenAddModal = () => {
    setEditingSlide({
      id: `hero-${Date.now()}`,
      name: '',
      tag: 'Luxury Towel Collection',
      spec: '100% Pure Natural Cotton • Dobby Border',
      image: PRESET_PHOTO_LIBRARY[0].url,
      alt: 'STERLING EXIM Luxury bath towel display',
      active: true,
      order: settings.slides.length,
    });
    setIsEditingModalOpen(true);
  };

  const handleOpenEditModal = (slide: HeroSlide) => {
    setEditingSlide({ ...slide });
    setIsEditingModalOpen(true);
  };

  const handleSaveModalSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlide || !editingSlide.name || !editingSlide.image) {
      alert('Please provide a slide title and image.');
      return;
    }

    const isNew = !settings.slides.some((s) => s.id === editingSlide.id);
    let newSlides: HeroSlide[];

    if (isNew) {
      newSlides = [...settings.slides, editingSlide as HeroSlide];
    } else {
      newSlides = settings.slides.map((s) =>
        s.id === editingSlide.id ? (editingSlide as HeroSlide) : s
      );
    }

    const updated = saveHeroSettings({ slides: newSlides });
    setSettings(updated);
    setIsEditingModalOpen(false);
    setEditingSlide(null);
    triggerSaved();
    if (onNotify) {
      onNotify(isNew ? 'New hero slide added successfully' : 'Hero slide updated');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setEditingSlide((prev) => (prev ? { ...prev, image: reader.result as string } : null));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetToDefault = () => {
    const updated = resetHeroSettingsToDefault();
    setSettings(updated);
    setIsResetConfirmOpen(false);
    triggerSaved();
    if (onNotify) {
      onNotify('Hero showcase reset to 4 verified default collections');
    }
  };

  const triggerSaved = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="bg-[#161716] border border-[#2C2E2C] rounded-sm p-5 sm:p-6 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-[#232423] gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-sm bg-[#C5A265]/15 border border-[#C5A265]/30 text-[#C5A265] flex items-center justify-center shrink-0">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-lg font-bold text-white tracking-wide">
                Homepage Hero Showcase & Auto-Scroller
              </h2>
              {savedSuccess && (
                <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1 animate-fade-in">
                  <Check className="w-3 h-3" /> Live Synced
                </span>
              )}
            </div>
            <p className="text-xs text-[#8E7F6C] mt-0.5">
              Control the automatic 5-second image rotation on the homepage and customize showcase photos.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleOpenAddModal}
            className="luxury-button-primary text-xs py-2 px-3.5 flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Slide</span>
          </button>
        </div>
      </div>

      {/* Global Rotation Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Auto-scroll Toggle */}
        <div className="p-4 bg-[#121312] border border-[#242624] rounded-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-white block">
              Auto-Rotate Slides
            </span>
            <span className="text-[11px] text-[#8E7F6C] block">
              {settings.autoScrollEnabled
                ? `Changes every ${settings.intervalSeconds} seconds`
                : 'Turned off (manual navigation only)'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleAutoScroll}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              settings.autoScrollEnabled ? 'bg-[#C5A265]' : 'bg-[#2A2C2A]'
            }`}
            role="switch"
            aria-checked={settings.autoScrollEnabled}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                settings.autoScrollEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Rotation Speed Interval */}
        <div className="p-4 bg-[#121312] border border-[#242624] rounded-sm space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-white">Rotation Interval</span>
            <span className="text-[#C5A265] font-mono font-bold">
              {settings.intervalSeconds}s
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1.5 pt-1">
            {[3, 5, 7, 10].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => handleIntervalChange(sec)}
                className={`py-1.5 px-2 rounded-xs text-[11px] font-medium transition-all ${
                  settings.intervalSeconds === sec
                    ? 'bg-[#C5A265] text-[#121312] font-bold shadow-xs'
                    : 'bg-[#1C1E1C] text-[#A0A0A0] hover:text-white hover:bg-[#252725] border border-[#2A2C2A]'
                }`}
              >
                {sec}s {sec === 5 && '★'}
              </button>
            ))}
          </div>
        </div>

        {/* Pause on Hover */}
        <div className="p-4 bg-[#121312] border border-[#242624] rounded-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-white block">
              Pause on Hover
            </span>
            <span className="text-[11px] text-[#8E7F6C] block">
              Allows buyer to inspect cotton texture
            </span>
          </div>

          <button
            type="button"
            onClick={handleTogglePauseOnHover}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              settings.pauseOnHover ? 'bg-[#C5A265]' : 'bg-[#2A2C2A]'
            }`}
            role="switch"
            aria-checked={settings.pauseOnHover}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                settings.pauseOnHover ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Slide List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#8E7F6C]">
          <span className="uppercase tracking-wider font-semibold">
            Active Showcase Slides ({settings.slides.filter((s) => s.active).length} of{' '}
            {settings.slides.length})
          </span>
          <button
            type="button"
            onClick={() => setIsResetConfirmOpen(true)}
            className="text-xs text-[#C5A265] hover:underline flex items-center gap-1"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset to Default 4 Collections</span>
          </button>
        </div>

        <div className="divide-y divide-[#232423] border border-[#232423] rounded-sm bg-[#121312] overflow-hidden">
          {settings.slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                !slide.active ? 'opacity-50 bg-black/20' : 'hover:bg-[#161716]'
              }`}
            >
              {/* Left thumbnail and info */}
              <div className="flex items-center gap-3.5">
                <div className="relative w-14 h-11 sm:w-16 sm:h-12 rounded-xs overflow-hidden bg-black shrink-0 border border-[#2C2E2C]">
                  <Image
                    src={slide.image}
                    alt={slide.name}
                    fill
                    className="object-cover object-center"
                    sizes="64px"
                  />
                </div>

                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-[#C5A265] font-mono font-bold">
                      0{index + 1}
                    </span>
                    <h4 className="text-xs sm:text-sm font-semibold text-white">
                      {slide.name}
                    </h4>
                    {!slide.active && (
                      <span className="text-[9px] uppercase px-1.5 py-0.5 bg-rose-950/60 border border-rose-800/40 text-rose-300 rounded-xs">
                        Hidden
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#8E7F6C]">{slide.spec}</p>
                </div>
              </div>

              {/* Right controls */}
              <div className="flex items-center gap-1 self-end sm:self-center">
                {/* Move Up / Down */}
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => handleMoveSlide(index, 'up')}
                  className="p-1.5 text-[#8E7F6C] hover:text-white disabled:opacity-30 disabled:pointer-events-none rounded-xs hover:bg-[#222422]"
                  title="Move Up"
                >
                  <MoveUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={index === settings.slides.length - 1}
                  onClick={() => handleMoveSlide(index, 'down')}
                  className="p-1.5 text-[#8E7F6C] hover:text-white disabled:opacity-30 disabled:pointer-events-none rounded-xs hover:bg-[#222422]"
                  title="Move Down"
                >
                  <MoveDown className="w-3.5 h-3.5" />
                </button>

                {/* Toggle Active */}
                <button
                  type="button"
                  onClick={() => handleToggleSlideActive(slide.id)}
                  className="p-1.5 text-[#8E7F6C] hover:text-[#C5A265] rounded-xs hover:bg-[#222422]"
                  title={slide.active ? 'Hide slide' : 'Show slide'}
                >
                  {slide.active ? (
                    <Eye className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5 text-rose-400" />
                  )}
                </button>

                {/* Edit */}
                <button
                  type="button"
                  onClick={() => handleOpenEditModal(slide)}
                  className="p-1.5 text-[#8E7F6C] hover:text-white rounded-xs hover:bg-[#222422]"
                  title="Edit slide"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>

                {/* Delete */}
                <button
                  type="button"
                  onClick={() => setSlideToDelete(slide)}
                  className="p-1.5 text-[#8E7F6C] hover:text-rose-400 rounded-xs hover:bg-[#222422]"
                  title="Delete slide"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add / Edit Slide Modal */}
      {isEditingModalOpen && editingSlide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#161716] border border-[#C5A265]/40 rounded-sm w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#2C2E2C]">
              <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#C5A265]" />
                <span>
                  {settings.slides.some((s) => s.id === editingSlide.id)
                    ? 'Edit Hero Showcase Slide'
                    : 'Add New Hero Slide'}
                </span>
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingModalOpen(false)}
                className="text-[#8E7F6C] hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModalSlide} className="space-y-4 text-xs">
              {/* Slide Title */}
              <div className="space-y-1.5">
                <label className="text-white font-medium block">
                  Collection Title / Label <span className="text-[#C5A265]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 500 GSM Royal Cobalt Collection"
                  value={editingSlide.name || ''}
                  onChange={(e) =>
                    setEditingSlide((prev) => (prev ? { ...prev, name: e.target.value } : null))
                  }
                  className="w-full px-3 py-2 bg-[#121312] border border-[#333633] rounded-xs text-white placeholder-[#777] focus:outline-none focus:border-[#C5A265]"
                />
              </div>

              {/* Tag / Category */}
              <div className="space-y-1.5">
                <label className="text-white font-medium block">
                  Provenance Tag / Category
                </label>
                <input
                  type="text"
                  placeholder="e.g. Hospitality & Commercial Terry"
                  value={editingSlide.tag || ''}
                  onChange={(e) =>
                    setEditingSlide((prev) => (prev ? { ...prev, tag: e.target.value } : null))
                  }
                  className="w-full px-3 py-2 bg-[#121312] border border-[#333633] rounded-xs text-white placeholder-[#777] focus:outline-none focus:border-[#C5A265]"
                />
              </div>

              {/* Technical Spec */}
              <div className="space-y-1.5">
                <label className="text-white font-medium block">
                  Technical Specification Badge <span className="text-[#C5A265]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 100% Cotton • Double-Stripe Dobby"
                  value={editingSlide.spec || ''}
                  onChange={(e) =>
                    setEditingSlide((prev) => (prev ? { ...prev, spec: e.target.value } : null))
                  }
                  className="w-full px-3 py-2 bg-[#121312] border border-[#333633] rounded-xs text-white placeholder-[#777] focus:outline-none focus:border-[#C5A265]"
                />
              </div>

              {/* Image Selection */}
              <div className="space-y-2 pt-2 border-t border-[#232423]">
                <label className="text-white font-medium block">
                  Select Photography <span className="text-[#C5A265]">*</span>
                </label>

                {/* Current Image Preview */}
                {editingSlide.image && (
                  <div className="relative aspect-[16/9] w-full rounded-xs overflow-hidden border border-[#C5A265]/40 bg-black">
                    <Image
                      src={editingSlide.image}
                      alt="Preview"
                      fill
                      className="object-cover object-center"
                    />
                    <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/80 rounded-xs text-[10px] text-white">
                      Selected: {editingSlide.image.slice(0, 45)}...
                    </div>
                  </div>
                )}

                {/* Preset Library Buttons */}
                <div className="space-y-1 pt-1">
                  <span className="text-[11px] text-[#8E7F6C] block">
                    Choose from verified STERLING EXIM textile photography:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-36 overflow-y-auto p-1 bg-[#121312] border border-[#252725] rounded-xs">
                    {PRESET_PHOTO_LIBRARY.map((item) => (
                      <button
                        key={item.url}
                        type="button"
                        onClick={() =>
                          setEditingSlide((prev) =>
                            prev ? { ...prev, image: item.url } : null
                          )
                        }
                        className={`p-1.5 text-left rounded-xs text-[10px] truncate transition-all ${
                          editingSlide.image === item.url
                            ? 'bg-[#C5A265] text-[#121312] font-bold'
                            : 'bg-[#1C1E1C] text-[#C0C0C0] hover:text-white hover:bg-[#252725]'
                        }`}
                        title={item.name}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Or Custom URL */}
                <div className="pt-1">
                  <span className="text-[11px] text-[#8E7F6C] block mb-1">
                    Or enter a custom image URL / path:
                  </span>
                  <input
                    type="text"
                    value={editingSlide.image || ''}
                    onChange={(e) =>
                      setEditingSlide((prev) =>
                        prev ? { ...prev, image: e.target.value } : null
                      )
                    }
                    placeholder="/images/products/..."
                    className="w-full px-3 py-2 bg-[#121312] border border-[#333633] rounded-xs text-white placeholder-[#777] focus:outline-none focus:border-[#C5A265]"
                  />
                </div>

                {/* Or Upload file */}
                <div className="pt-1">
                  <span className="text-[11px] text-[#8E7F6C] block mb-1">
                    Or upload an image file from your device:
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="w-full text-xs text-[#8E7F6C] file:mr-3 file:py-1.5 file:px-3 file:rounded-xs file:border-0 file:text-xs file:font-semibold file:bg-[#252725] file:text-white hover:file:bg-[#C5A265] hover:file:text-[#121312] cursor-pointer"
                  />
                </div>
              </div>

              {/* Active Toggle */}
              <div className="pt-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="slideActive"
                  checked={editingSlide.active ?? true}
                  onChange={(e) =>
                    setEditingSlide((prev) =>
                      prev ? { ...prev, active: e.target.checked } : null
                    )
                  }
                  className="rounded-xs bg-[#121312] border-[#333633] text-[#C5A265] focus:ring-0"
                />
                <label htmlFor="slideActive" className="text-white text-xs cursor-pointer">
                  Publish this slide in the active homepage showcase
                </label>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#232423] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditingModalOpen(false)}
                  className="luxury-button-secondary text-xs py-2 px-4 text-white border-[#333]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="luxury-button-primary text-xs py-2 px-5"
                >
                  Save Slide
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {slideToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#161716] border border-rose-900/50 rounded-sm w-full max-w-md p-6 space-y-4 shadow-2xl">
            <h3 className="font-serif text-lg font-bold text-white">
              Delete Hero Slide?
            </h3>
            <p className="text-xs text-[#A0A0A0] leading-relaxed">
              Are you sure you want to remove{' '}
              <strong className="text-white">&quot;{slideToDelete.name}&quot;</strong> from
              the homepage hero showcase?
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSlideToDelete(null)}
                className="luxury-button-secondary text-xs py-2 px-4 text-white border-[#333]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDeleteSlide(slideToDelete)}
                className="bg-rose-700 hover:bg-rose-600 text-white font-bold text-xs py-2 px-4 rounded-xs transition-colors"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {isResetConfirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#161716] border border-[#C5A265]/40 rounded-sm w-full max-w-md p-6 space-y-4 shadow-2xl">
            <h3 className="font-serif text-lg font-bold text-white">
              Reset Hero Showcase to Defaults?
            </h3>
            <p className="text-xs text-[#A0A0A0] leading-relaxed">
              This will restore the 4 verified STERLING EXIM collections (400 GSM Slate Blue,
              Milky White Hotel, Classic Maroon, and Tuscan Terracotta) with 5-second auto-scroll.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsResetConfirmOpen(false)}
                className="luxury-button-secondary text-xs py-2 px-4 text-white border-[#333]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleResetToDefault}
                className="luxury-button-primary text-xs py-2 px-4"
              >
                Yes, Reset Defaults
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
