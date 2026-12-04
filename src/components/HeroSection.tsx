'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from 'lucide-react';
import {
  HeroSlide,
  DEFAULT_HERO_SLIDES,
  DEFAULT_HERO_SETTINGS,
  getHeroSettings,
  syncHeroSettingsFromServer,
} from '@/lib/heroSliderStore';

export default function HeroSection() {
  const [sliderSettings, setSliderSettings] = useState(DEFAULT_HERO_SETTINGS);
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  // Filter only active slides
  const slides: HeroSlide[] = React.useMemo(() => {
    const active = sliderSettings.slides.filter((s) => s.active !== false);
    return active.length > 0 ? active : DEFAULT_HERO_SLIDES;
  }, [sliderSettings.slides]);

  // Safe active hero slide
  const activeHero = slides[activeHeroIndex] || slides[0] || DEFAULT_HERO_SLIDES[0];

  // Sync settings on mount and listen to broadcast events
  useEffect(() => {
    const loadSettings = () => {
      const current = getHeroSettings();
      setSliderSettings(current);
    };

    loadSettings();
    syncHeroSettingsFromServer().then((latest) => {
      if (latest) setSliderSettings(latest);
    });

    const handleUpdate = () => {
      loadSettings();
    };

    window.addEventListener('sterling_hero_settings_updated', handleUpdate);
    return () => window.removeEventListener('sterling_hero_settings_updated', handleUpdate);
  }, []);

  // Ensure index remains in bounds when slides change
  useEffect(() => {
    if (activeHeroIndex >= slides.length) {
      setActiveHeroIndex(0);
    }
  }, [slides.length, activeHeroIndex]);

  // Next & Previous slide navigation
  const nextSlide = useCallback(() => {
    setActiveHeroIndex((prev) => (prev + 1) % slides.length);
    setProgress(0);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setActiveHeroIndex((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setActiveHeroIndex(index);
    setProgress(0);
  };

  // Auto-scroll Timer & Progress Animation (Default 5 Seconds)
  const isAutoPlaying =
    sliderSettings.autoScrollEnabled &&
    !isUserPaused &&
    (!isHovered || !sliderSettings.pauseOnHover) &&
    slides.length > 1;

  useEffect(() => {
    if (!isAutoPlaying) return;

    const intervalMs = (sliderSettings.intervalSeconds || 5) * 1000;
    const stepMs = 50;
    const increment = (stepMs / intervalMs) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => clearInterval(timer);
  }, [isAutoPlaying, sliderSettings.intervalSeconds, nextSlide]);

  return (
    <section className="relative bg-[#121312] text-white overflow-hidden border-b border-[#C5A265]/20">
      {/* Subtle background ambient gold vignette */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#C5A265]/5 rounded-full blur-[140px] pointer-events-none -z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-14 items-center">
          {/* =====================================================================
              LEFT COLUMN: EDITORIAL COPY & CONVERSION ACTIONS (45–50%)
          ===================================================================== */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center space-y-7 sm:space-y-8">
            {/* Small Eyebrow in Logo Gold */}
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.22em] font-semibold text-[#C5A265]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A265] shadow-[0_0_8px_#C5A265]" />
              <span>STERLING EXIM | TOWEL SOURCING & GLOBAL TRADE</span>
            </div>

            {/* Main Headline matching logo platinum white + gold */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-bold text-white tracking-tight leading-[1.08]">
              The Right Towels.
              <br />
              <span className="text-[#C5A265] italic font-normal">
                The Right Supply Partner.
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg text-[#C8C8C8] leading-relaxed max-w-xl font-normal">
              Discover towel collections for businesses that value quality, consistency and dependable supply. Explore our range and connect with us to discuss your sourcing requirements.
            </p>

            {/* Primary & Secondary Calls to Action */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xs text-xs font-bold uppercase tracking-[0.14em] text-[#121312] bg-[#C5A265] hover:bg-[#D4AF37] transition-all duration-200 shadow-[0_4px_20px_rgba(197,162,101,0.35)] group"
              >
                <span>EXPLORE OUR COLLECTION</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xs text-xs font-semibold uppercase tracking-[0.12em] text-white bg-transparent hover:bg-white hover:text-[#121312] border border-white/40 transition-all duration-200"
              >
                <span>DISCUSS YOUR REQUIREMENTS</span>
              </Link>
            </div>

            {/* Factual Credibility Strip */}
            <div className="pt-6 sm:pt-7 border-t border-[#2C2E2C] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-3 bg-[#181A18] rounded-xs border border-[#C5A265]/15">
                <span className="block font-serif text-sm sm:text-base font-bold text-white">
                  100% Cotton
                </span>
                <span className="text-[11px] text-[#A0A0A0] mt-0.5 block leading-tight">
                  Ring-spun natural fibers
                </span>
              </div>

              <div className="p-3 bg-[#181A18] rounded-xs border border-[#C5A265]/15">
                <span className="block font-serif text-sm sm:text-base font-bold text-white">
                  400 & 500 GSM
                </span>
                <span className="text-[11px] text-[#A0A0A0] mt-0.5 block leading-tight">
                  Calibrated density
                </span>
              </div>

              <div className="p-3 bg-[#181A18] rounded-xs border border-[#C5A265]/15">
                <span className="block font-serif text-sm sm:text-base font-bold text-white">
                  Direct Sourcing
                </span>
                <span className="text-[11px] text-[#A0A0A0] mt-0.5 block leading-tight">
                  Wholesale & private label
                </span>
              </div>

              <div className="p-3 bg-[#181A18] rounded-xs border border-[#C5A265]/15">
                <span className="block font-serif text-sm sm:text-base font-bold text-white">
                  Global Export
                </span>
                <span className="text-[11px] text-[#A0A0A0] mt-0.5 block leading-tight">
                  FOB & CIF ocean freight
                </span>
              </div>
            </div>
          </div>

          {/* =====================================================================
              RIGHT COLUMN: REAL TOWEL PHOTOGRAPHY & AUTO-SCROLLER (50–55%)
          ===================================================================== */}
          <div
            className="lg:col-span-6 xl:col-span-7 flex flex-col items-center group/scroller"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Primary Framed Photography with Auto-Carousel */}
            <div className="w-full relative rounded-sm overflow-hidden bg-[#181A18] border border-[#C5A265]/35 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)]">
              {/* Aspect Ratio Box showing authentic cotton loops and folds */}
              <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] xl:aspect-[5/4] w-full overflow-hidden">
                {/* Cross-fading image container */}
                {slides.map((slide, idx) => {
                  const isActive = idx === activeHeroIndex;
                  return (
                    <div
                      key={slide.id || slide.image}
                      className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                        isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.alt || slide.name}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover object-center transform transition-transform duration-1000 ease-out scale-100 group-hover/scroller:scale-102"
                      />
                    </div>
                  );
                })}

                {/* Subtle Luxury Gradient for Badge Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 z-10 pointer-events-none" />

                {/* Upper Provenance Label & Slide Indicator */}
                <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
                  <div className="px-3 py-1.5 rounded-xs bg-[#0C0D0C]/90 backdrop-blur-xs text-white border border-[#C5A265]/40 text-[11px] font-medium tracking-wide flex items-center gap-2 shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A265] shadow-[0_0_6px_#C5A265]" />
                    <span className="font-semibold">{activeHero.name}</span>
                  </div>

                  {/* Slide Counter & Play/Pause Button */}
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-xs bg-[#0C0D0C]/85 backdrop-blur-xs text-[10px] tracking-widest text-[#C5A265] font-mono border border-[#C5A265]/30">
                      0{activeHeroIndex + 1} / 0{slides.length}
                    </span>

                    {sliderSettings.autoScrollEnabled && (
                      <button
                        type="button"
                        onClick={() => setIsUserPaused(!isUserPaused)}
                        title={isUserPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
                        aria-label={isUserPaused ? 'Play slide show' : 'Pause slide show'}
                        className="w-7 h-7 rounded-xs bg-[#0C0D0C]/85 hover:bg-[#C5A265] hover:text-[#121312] text-[#C5A265] border border-[#C5A265]/30 flex items-center justify-center transition-colors shadow-xs"
                      >
                        {isUserPaused ? (
                          <Play className="w-3 h-3 fill-current ml-0.5" />
                        ) : (
                          <Pause className="w-3 h-3 fill-current" />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {/* Navigation Arrows (Prev / Next) on Hover */}
                {slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous towel collection"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#0C0D0C]/80 hover:bg-[#C5A265] text-[#C5A265] hover:text-[#121312] border border-[#C5A265]/40 backdrop-blur-xs flex items-center justify-center transition-all duration-200 opacity-80 sm:opacity-0 group-hover/scroller:opacity-100 shadow-lg hover:scale-105"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next towel collection"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-[#0C0D0C]/80 hover:bg-[#C5A265] text-[#C5A265] hover:text-[#121312] border border-[#C5A265]/40 backdrop-blur-xs flex items-center justify-center transition-all duration-200 opacity-80 sm:opacity-0 group-hover/scroller:opacity-100 shadow-lg hover:scale-105"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                {/* Bottom Technical Specification Badge */}
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <div className="px-3.5 py-2.5 rounded-xs bg-[#0C0D0C]/95 backdrop-blur-xs border border-[#C5A265]/30 text-white text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1 shadow-md">
                    <span className="font-semibold text-[#C5A265]">{activeHero.spec}</span>
                    <span className="text-[11px] text-[#A8A8A8]">
                      Authentic Textile Photography &bull; Genuine Product
                    </span>
                  </div>
                </div>

                {/* Auto-Scroll 5-Second Progress Line Indicator */}
                {sliderSettings.autoScrollEnabled && (
                  <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-white/10 z-30">
                    <div
                      className="h-full bg-gradient-to-r from-[#C5A265] to-[#D4AF37] transition-all duration-75 ease-linear"
                      style={{
                        width: isAutoPlaying ? `${progress}%` : progress > 0 ? `${progress}%` : '0%',
                      }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Collection Selector Tabs in Logo Noir & Gold */}
            <div className="w-full mt-4 flex items-center justify-between gap-2 overflow-x-auto pb-1">
              <span className="text-[11px] uppercase tracking-wider text-[#C5A265] font-semibold shrink-0 hidden sm:inline">
                View Collection:
              </span>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                {slides.map((col, idx) => {
                  const isActive = activeHeroIndex === idx;
                  return (
                    <button
                      key={col.id || col.image}
                      type="button"
                      onClick={() => goToSlide(idx)}
                      className={`flex-1 sm:flex-initial text-left px-3 py-2 rounded-xs text-[11px] font-medium transition-all duration-200 border relative ${
                        isActive
                          ? 'bg-[#C5A265] text-[#121312] font-bold border-[#C5A265] shadow-xs'
                          : 'bg-[#181A18] text-[#D0D0D0] border-[#2C2E2C] hover:border-[#C5A265]/60 hover:text-white'
                      }`}
                    >
                      <span className="block truncate max-w-[130px]">
                        {col.name.replace(' Collection', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
