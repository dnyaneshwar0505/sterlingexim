export interface CompanyConfig {
  name: string;
  legalName: string;
  tagline: string;
  logo: string;
  logoFull: string;
  logoSymbol: string;
  logoJpg: string;
  shortDescription: string;
  fullDescription: string;
  establishedNotice: string;
  businessModel: string;
  contact: {
    email: string;
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    whatsappDisplay: string;
    address: {
      line1: string;
      line2: string;
      street: string;
      city: string;
      state: string;
      country: string;
      postalCode: string;
      full: string;
      mapsUrl: string;
      isPlaceholder: boolean;
    };
    workingHours: string;
    responseTime: string;
  };
  social: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
  };
  tradeCapabilities: {
    incoterms: string[];
    portsOfLoading: string[];
    containerTypes: string[];
    exportDocuments: string[];
    inspectionProtocols: string[];
  };
}

export const companyConfig: CompanyConfig = {
  name: 'STERLING EXIM',
  legalName: 'STERLING EXIM',
  tagline: 'Premium Towels. Built for Business.',
  logo: '/images/logo/sterling-exim-logo-full.webp',
  logoFull: '/images/logo/sterling-exim-logo-full.webp',
  logoSymbol: '/images/logo/sterling-exim-symbol.webp',
  logoJpg: '/images/logo/sterling-exim-logo.jpg',
  shortDescription:
    'International towel sourcing, export, and B2B trade specialists connecting commercial buyers, wholesalers, and hospitality partners with premium 100% cotton terry products.',
  fullDescription:
    'STERLING EXIM operates in the towel trade and international import-export industry. We specialize in sourcing and supplying high-grade 100% cotton terry bath towels, hand towels, and bespoke hospitality linens tailored to international buyer specifications, grammage requirements, and private label packaging.',
  establishedNotice:
    'Operating as an established international towel sourcing and export partner.',
  businessModel:
    'International Towel Trade, Sourcing, Export & Wholesale Supply',
  contact: {
    email: 'sterlingexim01@gmail.com',
    phone: '+918999393831',
    phoneDisplay: '+91 89993 93831',
    whatsapp: '918999393831',
    whatsappDisplay: '+91 89993 93831',
    address: {
      line1: 'B-302, Bhoomi Blessings, Near Baby English School',
      line2: 'Tapkir Nagar, Rahatani',
      street: 'B-302, Bhoomi Blessings, Near Baby English School, Tapkir Nagar, Rahatani',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      postalCode: '411017',
      full: 'B-302, Bhoomi Blessings, Near Baby English School, Tapkir Nagar, Rahatani, Pune – 411017, Maharashtra, India.',
      mapsUrl: 'https://maps.google.com/?q=B-302,+Bhoomi+Blessings,+Near+Baby+English+School,+Tapkir+Nagar,+Rahatani,+Pune+-+411017,+Maharashtra,+India',
      isPlaceholder: false,
    },
    workingHours: 'Monday – Saturday: 09:00 – 19:00 (IST / UTC+05:30)',
    responseTime: 'All international commercial inquiries answered within 24 business hours',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/sterling-exim',
  },
  tradeCapabilities: {
    incoterms: [
      'FOB (Free on Board)',
      'CIF (Cost, Insurance & Freight)',
      'CFR (Cost and Freight)',
      'EXW (Ex Works)',
    ],
    portsOfLoading: [
      'Nhava Sheva (JNPT), Mumbai, India',
      'Mundra Port, Gujarat, India',
    ],
    containerTypes: [
      '20ft Standard Dry Container (FCL)',
      '40ft High Cube Container (40ft HQ FCL)',
      'LCL (Less than Container Load) Consolidated Cargo',
    ],
    exportDocuments: [
      'Commercial Invoice',
      'Detailed Packing List',
      'Bill of Lading (B/L)',
      'Certificate of Origin (COO)',
      'Mill Quality Inspection Certificate',
      'Fumigation Certificate (where mandated)',
    ],
    inspectionProtocols: [
      'Grammage (GSM) precision verification',
      '100% natural long-staple cotton fiber check',
      'AATCC colorfastness to commercial laundering & rubbing',
      'Hem and dobby border double-stitch integrity audit',
      'Drop-absorbency rate testing (< 5 seconds)',
    ],
  },
};
