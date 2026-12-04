import { EnquiryRecord, QuoteItem } from '@/types';

const STORAGE_KEY = 'sterling_exim_enquiries';

const INITIAL_ENQUIRIES: EnquiryRecord[] = [
  {
    referenceId: 'STE-2026-8841',
    fullName: 'David Harrington',
    companyName: 'Nordic Hospitality Group',
    email: 'd.harrington@nordichotels.se',
    phone: '+46 8 123 4567',
    country: 'Sweden (Port of Gothenburg)',
    buyerType: 'Hotel / Hospitality Business',
    productOfInterest: 'Milky White Pure Cotton Hotel & Spa Towel',
    estimatedQuantity: '15,000+ pcs (Full 20ft/40ft Container)',
    preferredSpecifications: '450 GSM, 70x140cm Bath Towels + 50x70cm Bath Mats, Champagne dobby border with custom woven label',
    message: 'Seeking FOB quotation for JNPT/Nhava Sheva dispatch. Please send 2 physical sample sets for laboratory laundry testing.',
    sourcePage: 'Milky White Detail Page',
    receivedAt: '2026-11-14T09:30:00.000Z',
    status: 'SAMPLE_DISPATCHED',
    incoterm: 'FOB (Free on Board)',
    destinationPort: 'Port of Gothenburg, Sweden',
  },
  {
    referenceId: 'STE-2026-7214',
    fullName: 'Fatima Al-Mansoor',
    companyName: 'Gulf Linen Trading LLC',
    email: 'fatima@gulflinen.ae',
    phone: '+971 4 987 6543',
    country: 'UAE (Jebel Ali Port)',
    buyerType: 'Wholesaler',
    productOfInterest: '400 GSM Everyday Luxury Bath Towel',
    estimatedQuantity: '5,000 – 15,000 pcs (Multi-Color Batch)',
    preferredSpecifications: 'Assorted 5 colorways (Slate Blue, Terracotta, Coral Red, Blush Pink, Royal Blue) in equal proportions.',
    message: 'Requesting CIF Jebel Ali pricing for trial 20ft container consignment. Delivery timeframe within 35 days.',
    sourcePage: 'Homepage',
    receivedAt: '2026-11-13T14:15:00.000Z',
    status: 'QUOTED',
    incoterm: 'CIF (Cost, Insurance & Freight)',
    destinationPort: 'Jebel Ali, UAE',
  },
  {
    referenceId: 'STE-2026-9052',
    fullName: 'Marcus Vance',
    companyName: 'Apex Athletic Clubs Inc.',
    email: 'procurement@apexfitness.co.uk',
    phone: '+44 20 7946 0912',
    country: 'United Kingdom (Felixstowe)',
    buyerType: 'Gym / Fitness Chain',
    productOfInterest: '500 GSM Premium Plush Bath Towel',
    estimatedQuantity: '1,200 – 5,000 pcs (Wholesale Order)',
    preferredSpecifications: '500 GSM heavy terry in Charcoal & Slate Blue, double-stitched reinforced borders.',
    message: 'Need high-absorbency towels for 12 executive fitness centers across London. Initial order 3,600 pieces with quarterly reorders.',
    sourcePage: 'Products Page',
    receivedAt: '2026-11-15T08:45:00.000Z',
    status: 'NEW_UNASSIGNED',
    incoterm: 'CIF (Cost, Insurance & Freight)',
    destinationPort: 'Felixstowe, UK',
  },
];

export function getEnquiries(): EnquiryRecord[] {
  if (typeof window === 'undefined') return INITIAL_ENQUIRIES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ENQUIRIES));
      return INITIAL_ENQUIRIES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : INITIAL_ENQUIRIES;
  } catch (e) {
    console.error('Failed to parse enquiries from localStorage', e);
    return INITIAL_ENQUIRIES;
  }
}

export function saveEnquiry(record: Omit<EnquiryRecord, 'receivedAt' | 'status'> & Partial<Pick<EnquiryRecord, 'receivedAt' | 'status'>>): EnquiryRecord {
  const fullRecord: EnquiryRecord = {
    ...record,
    receivedAt: record.receivedAt || new Date().toISOString(),
    status: record.status || 'NEW_UNASSIGNED',
  };

  if (typeof window !== 'undefined') {
    try {
      const current = getEnquiries();
      const updated = [fullRecord, ...current.filter(e => e.referenceId !== fullRecord.referenceId)];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      window.dispatchEvent(new Event('enquiry_updated'));
    } catch (e) {
      console.error('Failed to save enquiry to localStorage', e);
    }
  }

  return fullRecord;
}

export function updateEnquiryStatus(referenceId: string, status: EnquiryRecord['status']): void {
  if (typeof window === 'undefined') return;
  try {
    const current = getEnquiries();
    const updated = current.map(item => item.referenceId === referenceId ? { ...item, status } : item);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('enquiry_updated'));
  } catch (e) {
    console.error('Failed to update enquiry status in localStorage', e);
  }
}

export function deleteEnquiry(referenceId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const current = getEnquiries();
    const updated = current.filter(item => item.referenceId !== referenceId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('enquiry_updated'));
  } catch (e) {
    console.error('Failed to delete enquiry from localStorage', e);
  }
}

export function resetEnquiriesToDefault(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ENQUIRIES));
    window.dispatchEvent(new Event('enquiry_updated'));
  } catch (e) {
    console.error('Failed to reset enquiries', e);
  }
}
