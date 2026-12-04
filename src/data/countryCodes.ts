export interface CountryDialCode {
  code: string; // ISO 3166-1 alpha-2
  name: string;
  dialCode: string; // e.g. '+91'
  minLength: number;
  maxLength: number;
  placeholder: string;
}

export const DEFAULT_COUNTRY_CODE = 'IN';

export const COUNTRY_DIAL_CODES: CountryDialCode[] = [
  // Primary & Priority International Markets (India default first)
  { code: 'IN', name: 'India', dialCode: '+91', minLength: 10, maxLength: 10, placeholder: '9374924083' },
  { code: 'US', name: 'United States', dialCode: '+1', minLength: 10, maxLength: 10, placeholder: '5550192834' },
  { code: 'GB', name: 'United Kingdom', dialCode: '+44', minLength: 10, maxLength: 11, placeholder: '7911123456' },
  { code: 'AE', name: 'UAE', dialCode: '+971', minLength: 8, maxLength: 9, placeholder: '501234567' },
  { code: 'AU', name: 'Australia', dialCode: '+61', minLength: 9, maxLength: 10, placeholder: '412345678' },
  { code: 'CA', name: 'Canada', dialCode: '+1', minLength: 10, maxLength: 10, placeholder: '4165550199' },
  { code: 'DE', name: 'Germany', dialCode: '+49', minLength: 7, maxLength: 12, placeholder: '15123456789' },
  { code: 'FR', name: 'France', dialCode: '+33', minLength: 9, maxLength: 10, placeholder: '612345678' },
  { code: 'SG', name: 'Singapore', dialCode: '+65', minLength: 8, maxLength: 8, placeholder: '81234567' },
  { code: 'JP', name: 'Japan', dialCode: '+81', minLength: 9, maxLength: 11, placeholder: '9012345678' },
  { code: 'CN', name: 'China', dialCode: '+86', minLength: 11, maxLength: 11, placeholder: '13800138000' },

  // Global Trading Partners (Alphabetical)
  { code: 'AR', name: 'Argentina', dialCode: '+54', minLength: 10, maxLength: 11, placeholder: '91123456789' },
  { code: 'AT', name: 'Austria', dialCode: '+43', minLength: 7, maxLength: 13, placeholder: '6641234567' },
  { code: 'BH', name: 'Bahrain', dialCode: '+973', minLength: 8, maxLength: 8, placeholder: '36001234' },
  { code: 'BD', name: 'Bangladesh', dialCode: '+880', minLength: 10, maxLength: 10, placeholder: '1712345678' },
  { code: 'BE', name: 'Belgium', dialCode: '+32', minLength: 8, maxLength: 9, placeholder: '470123456' },
  { code: 'BR', name: 'Brazil', dialCode: '+55', minLength: 10, maxLength: 11, placeholder: '11912345678' },
  { code: 'CL', name: 'Chile', dialCode: '+56', minLength: 9, maxLength: 9, placeholder: '912345678' },
  { code: 'CO', name: 'Colombia', dialCode: '+57', minLength: 10, maxLength: 10, placeholder: '3001234567' },
  { code: 'CZ', name: 'Czech Republic', dialCode: '+420', minLength: 9, maxLength: 9, placeholder: '601123456' },
  { code: 'DK', name: 'Denmark', dialCode: '+45', minLength: 8, maxLength: 8, placeholder: '20123456' },
  { code: 'EG', name: 'Egypt', dialCode: '+20', minLength: 9, maxLength: 10, placeholder: '1001234567' },
  { code: 'FI', name: 'Finland', dialCode: '+358', minLength: 7, maxLength: 11, placeholder: '401234567' },
  { code: 'GR', name: 'Greece', dialCode: '+30', minLength: 10, maxLength: 10, placeholder: '6912345678' },
  { code: 'HK', name: 'Hong Kong', dialCode: '+852', minLength: 8, maxLength: 8, placeholder: '91234567' },
  { code: 'ID', name: 'Indonesia', dialCode: '+62', minLength: 9, maxLength: 12, placeholder: '81234567890' },
  { code: 'IE', name: 'Ireland', dialCode: '+353', minLength: 8, maxLength: 9, placeholder: '851234567' },
  { code: 'IL', name: 'Israel', dialCode: '+972', minLength: 8, maxLength: 9, placeholder: '501234567' },
  { code: 'IT', name: 'Italy', dialCode: '+39', minLength: 9, maxLength: 11, placeholder: '3123456789' },
  { code: 'JO', name: 'Jordan', dialCode: '+962', minLength: 8, maxLength: 9, placeholder: '790123456' },
  { code: 'KE', name: 'Kenya', dialCode: '+254', minLength: 9, maxLength: 10, placeholder: '712345678' },
  { code: 'KR', name: 'South Korea', dialCode: '+82', minLength: 9, maxLength: 11, placeholder: '1012345678' },
  { code: 'KW', name: 'Kuwait', dialCode: '+965', minLength: 8, maxLength: 8, placeholder: '50012345' },
  { code: 'MY', name: 'Malaysia', dialCode: '+60', minLength: 9, maxLength: 10, placeholder: '123456789' },
  { code: 'MV', name: 'Maldives', dialCode: '+960', minLength: 7, maxLength: 7, placeholder: '7771234' },
  { code: 'MU', name: 'Mauritius', dialCode: '+230', minLength: 8, maxLength: 8, placeholder: '51234567' },
  { code: 'MX', name: 'Mexico', dialCode: '+52', minLength: 10, maxLength: 10, placeholder: '5512345678' },
  { code: 'MA', name: 'Morocco', dialCode: '+212', minLength: 9, maxLength: 9, placeholder: '612345678' },
  { code: 'NP', name: 'Nepal', dialCode: '+977', minLength: 10, maxLength: 10, placeholder: '9801234567' },
  { code: 'NL', name: 'Netherlands', dialCode: '+31', minLength: 9, maxLength: 9, placeholder: '612345678' },
  { code: 'NZ', name: 'New Zealand', dialCode: '+64', minLength: 8, maxLength: 10, placeholder: '211234567' },
  { code: 'NG', name: 'Nigeria', dialCode: '+234', minLength: 10, maxLength: 10, placeholder: '8021234567' },
  { code: 'NO', name: 'Norway', dialCode: '+47', minLength: 8, maxLength: 8, placeholder: '41234567' },
  { code: 'OM', name: 'Oman', dialCode: '+968', minLength: 8, maxLength: 8, placeholder: '91234567' },
  { code: 'PK', name: 'Pakistan', dialCode: '+92', minLength: 10, maxLength: 10, placeholder: '3001234567' },
  { code: 'PH', name: 'Philippines', dialCode: '+63', minLength: 10, maxLength: 10, placeholder: '9171234567' },
  { code: 'PL', name: 'Poland', dialCode: '+48', minLength: 9, maxLength: 9, placeholder: '501234567' },
  { code: 'PT', name: 'Portugal', dialCode: '+351', minLength: 9, maxLength: 9, placeholder: '912345678' },
  { code: 'QA', name: 'Qatar', dialCode: '+974', minLength: 8, maxLength: 8, placeholder: '55123456' },
  { code: 'RU', name: 'Russia', dialCode: '+7', minLength: 10, maxLength: 10, placeholder: '9123456789' },
  { code: 'SA', name: 'Saudi Arabia', dialCode: '+966', minLength: 9, maxLength: 9, placeholder: '501234567' },
  { code: 'ZA', name: 'South Africa', dialCode: '+27', minLength: 9, maxLength: 9, placeholder: '711234567' },
  { code: 'ES', name: 'Spain', dialCode: '+34', minLength: 9, maxLength: 9, placeholder: '612345678' },
  { code: 'LK', name: 'Sri Lanka', dialCode: '+94', minLength: 9, maxLength: 9, placeholder: '712345678' },
  { code: 'SE', name: 'Sweden', dialCode: '+46', minLength: 7, maxLength: 10, placeholder: '701234567' },
  { code: 'CH', name: 'Switzerland', dialCode: '+41', minLength: 9, maxLength: 9, placeholder: '781234567' },
  { code: 'TW', name: 'Taiwan', dialCode: '+886', minLength: 9, maxLength: 9, placeholder: '912345678' },
  { code: 'TH', name: 'Thailand', dialCode: '+66', minLength: 9, maxLength: 9, placeholder: '812345678' },
  { code: 'TR', name: 'Turkey', dialCode: '+90', minLength: 10, maxLength: 10, placeholder: '5321234567' },
  { code: 'VN', name: 'Vietnam', dialCode: '+84', minLength: 9, maxLength: 10, placeholder: '912345678' },
];

export function getCountryByCode(code: string): CountryDialCode {
  return (
    COUNTRY_DIAL_CODES.find((c) => c.code === code) ||
    COUNTRY_DIAL_CODES[0]
  );
}

/**
 * Extract pure local digits from user input, stripping formatting or duplicate dial code prefix.
 */
export function normalizeLocalPhoneDigits(rawPhone: string, country: CountryDialCode): string {
  let trimmed = rawPhone.trim();
  const dialDigits = country.dialCode.replace(/\D/g, '');

  // If user pasted full "+91..." or "+91 ..." matching the selected dial code, strip duplicate prefix
  if (trimmed.startsWith('+') && trimmed.replace(/\D/g, '').startsWith(dialDigits)) {
    const allDigits = trimmed.replace(/\D/g, '');
    return allDigits.slice(dialDigits.length);
  }

  // Extract digits only
  let digits = trimmed.replace(/\D/g, '');

  // Strip accidental single leading trunk zero for countries where mobile numbers drop '0' internationally
  if (
    digits.length === country.maxLength + 1 &&
    digits.startsWith('0') &&
    ['IN', 'GB', 'AU', 'DE', 'FR', 'AE', 'SG', 'JP', 'SA', 'MY', 'NL'].includes(country.code)
  ) {
    digits = digits.slice(1);
  }

  return digits;
}

/**
 * Validate phone number against selected country's expected digit length.
 */
export function validatePhoneForCountry(
  rawPhone: string,
  country: CountryDialCode,
  required = false
): { valid: boolean; formatted: string; error?: string } {
  const trimmed = rawPhone.trim();

  if (!trimmed) {
    if (required) {
      return {
        valid: false,
        formatted: '',
        error: 'Please provide your Phone or WhatsApp Number.',
      };
    }
    return { valid: true, formatted: '' };
  }

  // Reject alphabetic characters
  if (/[a-zA-Z]/.test(trimmed)) {
    return {
      valid: false,
      formatted: '',
      error: `Phone number for ${country.name} (${country.dialCode}) should contain digits only.`,
    };
  }

  const digits = normalizeLocalPhoneDigits(trimmed, country);

  if (digits.length < country.minLength || digits.length > country.maxLength) {
    const expectedText =
      country.minLength === country.maxLength
        ? `${country.minLength}-digit`
        : `${country.minLength} to ${country.maxLength}-digit`;

    return {
      valid: false,
      formatted: '',
      error: `Please enter a valid ${expectedText} phone number for ${country.name} (${country.dialCode}).`,
    };
  }

  return {
    valid: true,
    formatted: `${country.dialCode} ${digits}`,
  };
}
