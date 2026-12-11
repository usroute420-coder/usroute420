import { CertificationTrackerState, ProductLogEntry } from '../types';

const CERT_STORAGE_KEY = 'paroute420_cert_tracker';
const LOG_STORAGE_KEY = 'paroute420_product_logs';

export const DEFAULT_CERT_STATE: CertificationTrackerState = {
  hasStarted: false,
  dohPatientId: '',
  registrationDate: '',
  physicianCertified: false,
  physicianName: '',
  certDate: '',
  stateFeePaid: false,
  feePaidDate: '',
  cardStatus: 'not_started',
  cardIssueDate: '',
  cardExpirationDate: '',
  notes: '',
  lastUpdated: new Date().toISOString()
};

export const getSavedCertState = (): CertificationTrackerState => {
  try {
    const raw = localStorage.getItem(CERT_STORAGE_KEY);
    if (!raw) return DEFAULT_CERT_STATE;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_CERT_STATE;
  }
};

export const saveCertState = (state: CertificationTrackerState): void => {
  try {
    localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify({
      ...state,
      lastUpdated: new Date().toISOString()
    }));
  } catch (e) {
    console.error('Failed to save to local storage', e);
  }
};

export const clearCertState = (): void => {
  localStorage.removeItem(CERT_STORAGE_KEY);
};

export const getSavedProductLogs = (): ProductLogEntry[] => {
  try {
    const raw = localStorage.getItem(LOG_STORAGE_KEY);
    if (!raw) {
      // Seed with 1 friendly sample log entry so new users understand how it works
      return [
        {
          id: 'sample-entry-1',
          date: '2026-10-15',
          productName: 'Extra Strength 1:1 THC:CBD Sublingual Tincture',
          brand: 'Organic Remedies',
          category: 'tinctures',
          dispensary: 'Organic Remedies - Enola / Harrisburg',
          doseTaken: '0.25 ml (approx 4mg THC / 4mg CBD)',
          onsetMinutes: 30,
          reliefRating: 8,
          primarySymptom: 'Evening neck tension and stress',
          notes: 'Felt very gentle, no panic or racy heart. Muscles loosened up nicely after about half an hour.',
          unwantedEffects: 'Slight dry mouth, drinking plenty of water helped.',
          wouldBuyAgain: true
        }
      ];
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
};

export const saveProductLogs = (logs: ProductLogEntry[]): void => {
  try {
    localStorage.setItem(LOG_STORAGE_KEY, JSON.stringify(logs));
  } catch (e) {
    console.error('Failed to save product logs to local storage', e);
  }
};
