'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Search, Check, X } from 'lucide-react';
import {
  COUNTRY_DIAL_CODES,
  CountryDialCode,
  getCountryByCode,
} from '@/data/countryCodes';
import CountryFlag from '@/components/CountryFlag';

interface PhoneCountryInputProps {
  id?: string;
  countryCode: string;
  phoneNumber: string;
  onCountryChange: (country: CountryDialCode) => void;
  onPhoneChange: (value: string) => void;
  required?: boolean;
  size?: 'sm' | 'md';
}

export default function PhoneCountryInput({
  id = 'phone',
  countryCode,
  phoneNumber,
  onCountryChange,
  onPhoneChange,
  required = false,
  size = 'md',
}: PhoneCountryInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const wrapperRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  const selectedCountry = useMemo(
    () => getCountryByCode(countryCode),
    [countryCode]
  );

  const filteredCountries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return COUNTRY_DIAL_CODES;
    const numericQuery = q.replace(/^\+/, '');
    return COUNTRY_DIAL_CODES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.dialCode.toLowerCase().includes(q) ||
        c.dialCode.replace(/^\+/, '').includes(numericQuery)
    );
  }, [searchQuery]);

  // Close dropdown on click/touch outside or Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  // Focus search bar when opening dropdown
  useEffect(() => {
    if (isOpen) {
      setSearchQuery('');
      const t = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  const handleSelectCountry = (country: CountryDialCode) => {
    onCountryChange(country);
    setIsOpen(false);
    phoneInputRef.current?.focus();
  };

  const handlePhoneInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow digits, spaces, hyphens, parentheses, and leading '+' (in case user pastes full international number)
    const cleaned = e.target.value.replace(/[^\d\s\-()+]/g, '');
    onPhoneChange(cleaned);
  };

  const isSmall = size === 'sm';

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className="flex items-stretch w-full flex-nowrap">
        {/* Country Code Selector Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={`Country dialing code: ${selectedCountry.name} (${selectedCountry.dialCode})`}
          className={`shrink-0 inline-flex items-center gap-1.5 bg-[#F0ECE4] hover:bg-[#E8E3DA] border border-[#DDD5C9] border-r-0 rounded-l-sm text-[#1E201E] transition-colors focus:outline-none focus:border-[#A88B68] ${
            isSmall ? 'px-2.5 py-2 text-xs' : 'px-3 py-2.5 text-sm'
          }`}
        >
          <CountryFlag code={selectedCountry.code} className="w-5 h-3.5" />
          <span className="font-mono font-semibold text-[#1E201E]">
            {selectedCountry.dialCode}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#8E7F6C] transition-transform duration-150 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* Phone Number Input */}
        <input
          ref={phoneInputRef}
          id={id}
          name={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          required={required}
          value={phoneNumber}
          onChange={handlePhoneInputChange}
          placeholder={selectedCountry.placeholder}
          className={`flex-1 min-w-0 bg-[#F8F6F1] border border-[#DDD5C9] rounded-r-sm text-[#1E201E] placeholder-[#8E7F6C]/60 focus:outline-none focus:border-[#A88B68] focus:bg-white transition-colors ${
            isSmall ? 'px-3 py-2 text-xs' : 'px-3.5 py-2.5 text-sm'
          }`}
        />
      </div>

      {/* Searchable Dropdown List */}
      {isOpen && (
        <div
          role="listbox"
          aria-label="Select country dialing code"
          className="absolute left-0 top-full mt-1 z-50 w-72 max-w-[calc(100vw-3rem)] bg-white border border-[#DDD5C9] rounded-sm shadow-xl overflow-hidden"
        >
          {/* Search Input */}
          <div className="p-2 border-b border-[#E8E3DA] bg-[#FAF8F5]">
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-[#8E7F6C] absolute left-2.5 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search country or code (e.g. +91, UAE)..."
                className="w-full pl-8 pr-7 py-1.5 text-xs bg-white border border-[#DDD5C9] rounded-sm text-[#1E201E] placeholder-[#8E7F6C]/70 focus:outline-none focus:border-[#A88B68]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear country search"
                  className="absolute right-2 text-[#8E7F6C] hover:text-[#1E201E]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Country Options */}
          <div className="max-h-60 overflow-y-auto divide-y divide-[#F0ECE4]">
            {filteredCountries.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-[#8E7F6C]">
                No matching countries found.
              </div>
            ) : (
              filteredCountries.map((country) => {
                const isSelected = country.code === selectedCountry.code;
                return (
                  <button
                    key={`${country.code}-${country.name}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCountry(country)}
                    className={`w-full px-3 py-2 text-xs flex items-center gap-2.5 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#F0ECE4] text-[#1E201E] font-semibold'
                        : 'text-[#1E201E] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <CountryFlag code={country.code} className="w-5 h-3.5" />
                    <span className="flex-1 truncate">{country.name}</span>
                    <span className="font-mono text-[#8A6E4C] font-medium shrink-0">
                      {country.dialCode}
                    </span>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-[#A88B68] shrink-0" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
