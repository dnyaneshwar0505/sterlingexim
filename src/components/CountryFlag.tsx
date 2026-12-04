import React from 'react';

interface CountryFlagProps {
  code: string;
  className?: string;
}

export default function CountryFlag({ code, className = 'w-5 h-3.5' }: CountryFlagProps) {
  const upper = code.toUpperCase();

  switch (upper) {
    case 'IN':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="5.33" y="0" fill="#FF9933" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#138808" />
          <circle cx="12" cy="8" r="2" fill="none" stroke="#000080" strokeWidth="0.6" />
          <circle cx="12" cy="8" r="0.5" fill="#000080" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="24" height="1.3" y="0" fill="#B22234" />
          <rect width="24" height="1.3" y="2.6" fill="#B22234" />
          <rect width="24" height="1.3" y="5.2" fill="#B22234" />
          <rect width="24" height="1.3" y="7.8" fill="#B22234" />
          <rect width="24" height="1.3" y="10.4" fill="#B22234" />
          <rect width="24" height="1.3" y="13" fill="#B22234" />
          <rect width="24" height="1" y="15" fill="#B22234" />
          <rect width="10" height="8.5" fill="#3C3B6E" />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFFFFF" strokeWidth="2.6" />
          <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.2" />
          <path d="M12 0 V16 M0 8 H24" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="2.4" />
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="18" height="5.33" x="6" y="0" fill="#00732F" />
          <rect width="18" height="5.34" x="6" y="5.33" fill="#FFFFFF" />
          <rect width="18" height="5.33" x="6" y="10.67" fill="#000000" />
          <rect width="6" height="16" x="0" y="0" fill="#FF0000" />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="16" fill="#00008B" />
          <rect width="11" height="8" fill="#012169" />
          <path d="M0 0 L11 8 M11 0 L0 8" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M5.5 0 V8 M0 4 H11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M5.5 0 V8 M0 4 H11" stroke="#C8102E" strokeWidth="1.2" />
          <circle cx="5.5" cy="12" r="1.2" fill="#FFFFFF" />
          <circle cx="17" cy="5" r="0.9" fill="#FFFFFF" />
          <circle cx="19" cy="9" r="0.9" fill="#FFFFFF" />
          <circle cx="16" cy="12" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="6" height="16" x="0" fill="#FF0000" />
          <rect width="12" height="16" x="6" fill="#FFFFFF" />
          <rect width="6" height="16" x="18" fill="#FF0000" />
          <path d="M12 3 L13 6 L15 5.5 L13.8 8 L15.5 9 L12.5 9.5 L12.5 12.5 H11.5 V9.5 L8.5 9 L10.2 8 L9 5.5 L11 6 Z" fill="#FF0000" />
        </svg>
      );
    case 'CN':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="16" fill="#DE2910" />
          <circle cx="5" cy="5" r="2" fill="#FFDE00" />
          <circle cx="9" cy="3" r="0.7" fill="#FFDE00" />
          <circle cx="10" cy="5" r="0.7" fill="#FFDE00" />
          <circle cx="9" cy="7" r="0.7" fill="#FFDE00" />
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="5.33" y="0" fill="#000000" />
          <rect width="24" height="5.34" y="5.33" fill="#DD0000" />
          <rect width="24" height="5.33" y="10.67" fill="#FFCE00" />
        </svg>
      );
    case 'FR':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="8" height="16" x="0" fill="#0055A4" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#EF4135" />
        </svg>
      );
    case 'SG':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="8" y="0" fill="#EF3340" />
          <rect width="24" height="8" y="8" fill="#FFFFFF" />
          <circle cx="5.5" cy="4" r="2.2" fill="#FFFFFF" />
          <circle cx="6.5" cy="4" r="1.9" fill="#EF3340" />
        </svg>
      );
    case 'JP':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.2" fill="#BC002D" />
        </svg>
      );
    case 'IT':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="8" height="16" x="0" fill="#009246" />
          <rect width="8" height="16" x="8" fill="#FFFFFF" />
          <rect width="8" height="16" x="16" fill="#CE2B37" />
        </svg>
      );
    case 'NL':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="5.33" y="0" fill="#AE1C28" />
          <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
          <rect width="24" height="5.33" y="10.67" fill="#21468B" />
        </svg>
      );
    case 'ES':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="4" y="0" fill="#AA151B" />
          <rect width="24" height="8" y="4" fill="#F1BF00" />
          <rect width="24" height="4" y="12" fill="#AA151B" />
        </svg>
      );
    case 'CH':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="16" fill="#FF0000" />
          <rect width="3" height="9" x="10.5" y="3.5" fill="#FFFFFF" />
          <rect width="9" height="3" x="7.5" y="6.5" fill="#FFFFFF" />
        </svg>
      );
    case 'SA':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="16" fill="#006C35" />
          <rect width="12" height="1.5" x="6" y="10" fill="#FFFFFF" />
          <rect width="10" height="2" x="7" y="6" fill="#FFFFFF" />
        </svg>
      );
    case 'QA':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="16" fill="#8D1B3D" />
          <rect width="7" height="16" x="0" fill="#FFFFFF" />
        </svg>
      );
    case 'KR':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="3.5" fill="#CD2E3A" />
          <path d="M8.5 8 A3.5 3.5 0 0 0 15.5 8 Z" fill="#0047A0" />
        </svg>
      );
    case 'BR':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="16" fill="#009B3A" />
          <polygon points="12,2 21,8 12,14 3,8" fill="#FEDF00" />
          <circle cx="12" cy="8" r="2.8" fill="#002776" />
        </svg>
      );
    case 'ZA':
      return (
        <svg viewBox="0 0 24 16" className={`${className} rounded-[2px] border border-black/15 shrink-0`} aria-hidden="true">
          <rect width="24" height="5.5" y="0" fill="#E03C31" />
          <rect width="24" height="5.5" y="10.5" fill="#001489" />
          <rect width="24" height="5" y="5.5" fill="#FFFFFF" />
          <path d="M0 0 L10 8 L0 16" fill="#000000" stroke="#FFB81C" strokeWidth="1.5" />
          <path d="M0 2 L8 8 L24 8" fill="none" stroke="#007749" strokeWidth="2.8" />
        </svg>
      );
    default:
      return (
        <span
          className={`${className} inline-flex items-center justify-center rounded-[2px] bg-[#1E201E] text-[#C5A265] text-[8px] font-bold tracking-tight border border-[#C5A265]/40 shrink-0 leading-none`}
          aria-hidden="true"
        >
          {upper}
        </span>
      );
  }
}
