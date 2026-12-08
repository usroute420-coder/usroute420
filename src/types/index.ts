export type ProductCategory = 
  | 'all'
  | 'flower'
  | 'vapes'
  | 'tinctures'
  | 'capsules'
  | 'rso'
  | 'topicals'
  | 'cbd-ratio';

export interface TerpeneProfile {
  name: string;
  percentage: number;
  aroma: string;
  potentialEffects: string;
}

export interface MenuItem {
  id: string;
  name: string;
  brand: string;
  category: 'flower' | 'vapes' | 'tinctures' | 'capsules' | 'rso' | 'topicals' | 'cbd-ratio';
  strainType: 'Indica-leaning' | 'Sativa-leaning' | 'Balanced Hybrid' | 'High CBD / 1:1';
  thcPercent: number;
  cbdPercent: number;
  weight: string;
  price: number;
  originalPrice?: number;
  description: string;
  dominantTerpenes: TerpeneProfile[];
  onsetEstimate: string;
  durationEstimate: string;
  bestFor: string[];
  paComplianceNote?: string;
  inStock: boolean;
}

export interface Dispensary {
  id: string;
  name: string;
  brand: string;
  region: 'Philadelphia & SE' | 'Pittsburgh & SW' | 'Harrisburg & Central' | 'Lehigh Valley & Berks' | 'Scranton & NE' | 'Erie & NW' | string;
  county?: string;
  address: string;
  city: string;
  zip: string;
  phone: string;
  hours: string;
  features: string[];
  firstTimeDiscount?: string;
  veteranDiscount?: string;
  seniorDiscount?: string;
  websiteUrl?: string;
  onSitePharmacist: boolean;
  curbsideAvailable: boolean;
  onlineOrdering: boolean;
  menu?: MenuItem[];
}

export interface CertificationTrackerState {
  hasStarted: boolean;
  dohPatientId: string;
  registrationDate: string;
  physicianCertified: boolean;
  physicianName: string;
  certDate: string;
  stateFeePaid: boolean;
  feePaidDate: string;
  cardStatus: 'not_started' | 'registered' | 'certified' | 'fee_paid' | 'in_production' | 'mailed' | 'active' | 'renewal_due';
  cardIssueDate: string;
  cardExpirationDate: string;
  notes: string;
  lastUpdated: string;
}

export interface ProductLogEntry {
  id: string;
  date: string;
  productName: string;
  brand: string;
  category: string;
  dispensary: string;
  doseTaken: string;
  onsetMinutes: number;
  reliefRating: number; // 1 to 10
  primarySymptom: string;
  notes: string;
  unwantedEffects: string;
  wouldBuyAgain: boolean;
}

export interface QualifyingCondition {
  id: string;
  name: string;
  category: string;
  description: string;
}
