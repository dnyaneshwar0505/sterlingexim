'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { getSiteSettings, SiteSettings, DEFAULT_SITE_SETTINGS } from '@/lib/siteSettings';
import { useQuote } from '@/context/QuoteContext';

const VIEWPORT_MARGIN = 12;
const DRAG_THRESHOLD_PX = 5;

interface Position {
  x: number;
  y: number;
}

export default function WhatsAppFloatingButton() {
  const pathname = usePathname();
  const { isDrawerOpen } = useQuote();
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [mounted, setMounted] = useState(false);

  const [position, setPosition] = useState<Position | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef<Position | null>(null);
  const didDragRef = useRef(false);
  const resetDragFlagTimerRef = useRef<number | null>(null);
  const cleanupListenersRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setMounted(true);
    setSettings(getSiteSettings());

    // Fetch latest settings from server to ensure multi-device sync
    fetch('/api/admin/settings')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.settings) {
          setSettings(data.settings);
        }
      })
      .catch(() => {});

    const handleUpdate = () => {
      setSettings(getSiteSettings());
    };

    window.addEventListener('sterling_settings_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('sterling_settings_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
      if (cleanupListenersRef.current) {
        cleanupListenersRef.current();
      }
      if (resetDragFlagTimerRef.current) {
        window.clearTimeout(resetDragFlagTimerRef.current);
      }
    };
  }, []);

  const clampPosition = useCallback((x: number, y: number, width: number, height: number): Position => {
    const vw = Math.min(window.innerWidth, document.documentElement.clientWidth || window.innerWidth);
    const vh = Math.min(window.innerHeight, document.documentElement.clientHeight || window.innerHeight);

    const maxX = Math.max(VIEWPORT_MARGIN, vw - width - VIEWPORT_MARGIN);
    const maxY = Math.max(VIEWPORT_MARGIN, vh - height - VIEWPORT_MARGIN);

    return {
      x: Math.min(Math.max(VIEWPORT_MARGIN, x), maxX),
      y: Math.min(Math.max(VIEWPORT_MARGIN, y), maxY),
    };
  }, []);

  // Keep custom dragged position inside viewport when window resizes or device rotates
  useEffect(() => {
    const handleResize = () => {
      if (!positionRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const clamped = clampPosition(
        positionRef.current.x,
        positionRef.current.y,
        rect.width || 56,
        rect.height || 56
      );
      positionRef.current = clamped;
      setPosition(clamped);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [clampPosition]);

  const handlePointerDown = (e: React.PointerEvent<HTMLAnchorElement>) => {
    // Only respond to primary button on mouse pointers; allow all touch/pen pointers
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    const container = containerRef.current;
    if (!container) return;

    if (resetDragFlagTimerRef.current) {
      window.clearTimeout(resetDragFlagTimerRef.current);
      resetDragFlagTimerRef.current = null;
    }

    if (cleanupListenersRef.current) {
      cleanupListenersRef.current();
      cleanupListenersRef.current = null;
    }

    didDragRef.current = false;

    const startClientX = e.clientX;
    const startClientY = e.clientY;
    const rect = container.getBoundingClientRect();
    const startX = positionRef.current ? positionRef.current.x : rect.left;
    const startY = positionRef.current ? positionRef.current.y : rect.top;
    const width = rect.width || 56;
    const height = rect.height || 56;
    const activePointerId = e.pointerId;

    let draggingActivated = false;

    const previousUserSelect = document.body.style.userSelect;
    const previousWebkitUserSelect = document.body.style.webkitUserSelect;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== activePointerId) return;

      const dx = moveEvent.clientX - startClientX;
      const dy = moveEvent.clientY - startClientY;

      if (!draggingActivated) {
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) {
          return;
        }
        draggingActivated = true;
        didDragRef.current = true;
        setIsDragging(true);
        document.body.style.userSelect = 'none';
        document.body.style.webkitUserSelect = 'none';
      }

      const clamped = clampPosition(startX + dx, startY + dy, width, height);
      positionRef.current = clamped;

      // Apply transform directly for lag-free 60fps movement during drag
      if (containerRef.current) {
        containerRef.current.style.top = '0px';
        containerRef.current.style.left = '0px';
        containerRef.current.style.right = 'auto';
        containerRef.current.style.bottom = 'auto';
        containerRef.current.style.transform = `translate3d(${clamped.x}px, ${clamped.y}px, 0)`;
      }
    };

    const finishDrag = (endEvent: PointerEvent) => {
      if (endEvent.pointerId !== activePointerId) return;

      cleanup();

      document.body.style.userSelect = previousUserSelect;
      document.body.style.webkitUserSelect = previousWebkitUserSelect;

      if (draggingActivated) {
        setIsDragging(false);
        if (positionRef.current) {
          setPosition({ ...positionRef.current });
        }
        // Clear flag shortly after pointerup in case synthetic click does not fire
        resetDragFlagTimerRef.current = window.setTimeout(() => {
          didDragRef.current = false;
        }, 120);
      }
    };

    const cleanup = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', finishDrag);
      window.removeEventListener('pointercancel', finishDrag);
      cleanupListenersRef.current = null;
    };

    cleanupListenersRef.current = cleanup;
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (didDragRef.current) {
      e.preventDefault();
      e.stopPropagation();
      didDragRef.current = false;
    }
  };

  // Hide on admin routes
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  // If disabled by administrator, do not render
  if (mounted && !settings.whatsappEnabled) {
    return null;
  }

  const cleanNumber = settings.whatsappNumber || DEFAULT_SITE_SETTINGS.whatsappNumber;
  const message = settings.whatsappPrefilledMessage || DEFAULT_SITE_SETTINGS.whatsappPrefilledMessage;
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

  const hasCustomPosition = position !== null;

  return (
    <div
      ref={containerRef}
      style={
        hasCustomPosition
          ? {
              top: 0,
              left: 0,
              right: 'auto',
              bottom: 'auto',
              transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
            }
          : undefined
      }
      className={`fixed select-none ${
        hasCustomPosition ? '' : 'bottom-5 right-5 sm:bottom-6 sm:right-6'
      } ${isDrawerOpen ? 'z-40' : 'z-[55]'}`}
    >
      {/* Idle Floating Animation Wrapper (paused cleanly while dragging) */}
      <div className={isDragging ? '' : 'animate-whatsapp-float'}>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with STERLING EXIM on WhatsApp"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          onPointerDown={handlePointerDown}
          onClick={handleClick}
          style={{ touchAction: 'none', WebkitUserSelect: 'none', userSelect: 'none' }}
          className={`group relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white select-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366] ${
            isDragging
              ? 'cursor-grabbing scale-105 bg-[#20BA5A] shadow-[0_0_0_6px_rgba(37,211,102,0.2),0_12px_32px_rgba(37,211,102,0.65)] transition-shadow duration-150'
              : 'cursor-grab hover:bg-[#20BA5A] shadow-[0_0_0_4px_rgba(37,211,102,0.14),0_6px_22px_rgba(37,211,102,0.45)] hover:shadow-[0_0_0_6px_rgba(37,211,102,0.22),0_10px_30px_rgba(37,211,102,0.7)] hover:scale-110 active:scale-95 transition-all duration-300'
          }`}
        >
          {/* Centered Official White WhatsApp Icon */}
          <svg
            className={`w-6 h-6 sm:w-7 sm:h-7 fill-current pointer-events-none transition-transform duration-300 ${
              isDragging ? '' : 'group-hover:rotate-6'
            }`}
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M17.507 14.307l-.009.075c-.238-.12-1.406-.694-1.624-.774-.219-.079-.378-.119-.538.12-.159.239-.617.774-.756.934-.14.159-.279.179-.518.06-.239-.12-1.01-.372-1.924-1.186-.712-.635-1.192-1.419-1.332-1.658-.14-.239-.015-.368.105-.487.108-.107.239-.279.359-.418.12-.14.159-.239.239-.398.079-.16.04-.299-.02-.419-.06-.119-.538-1.294-.737-1.772-.194-.467-.393-.404-.539-.411l-.459-.008c-.16 0-.418.06-.637.299-.219.239-.837.817-.837 1.992s.856 2.311.976 2.47c.12.16 1.684 2.572 4.079 3.605.57.246 1.015.393 1.362.504.573.183 1.095.157 1.507.095.46-.069 1.406-.575 1.605-1.13.199-.556.199-1.033.14-1.131-.06-.098-.219-.158-.458-.278z" />
            <path d="M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.893c0 2.096.549 4.14 1.595 5.945L0 24l6.335-1.652c1.746.948 3.71 1.444 5.71 1.447h.005c6.58 0 11.942-5.336 11.945-11.896 0-3.176-1.24-6.16-3.475-8.45zM12.05 21.785h-.004c-1.776 0-3.517-.476-5.04-1.38l-.362-.215-3.75.98.999-3.642-.236-.374a9.86 9.86 0 0 1-1.515-5.26c.002-5.45 4.453-9.887 9.905-9.887 2.64 0 5.12 1.024 6.985 2.884a9.82 9.82 0 0 1 2.895 6.994c-.003 5.45-4.456 9.894-9.912 9.894z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
