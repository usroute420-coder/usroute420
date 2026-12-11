import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Calendar, 
  ExternalLink, 
  Sparkles, 
  Download, 
  Trash2, 
  Save, 
  UserCheck, 
  CreditCard, 
  Mail, 
  Lock,
  ArrowRight,
  Info
} from 'lucide-react';
import { CertificationTrackerState } from '../types';
import { getSavedCertState, saveCertState, clearCertState, DEFAULT_CERT_STATE } from '../utils/storage';

export const CertificationTracker: React.FC = () => {
  const [trackerState, setTrackerState] = useState<CertificationTrackerState>(getSavedCertState());
  const [saveToast, setSaveToast] = useState(false);

  useEffect(() => {
    setTrackerState(getSavedCertState());
  }, []);

  const handleUpdate = (updates: Partial<CertificationTrackerState>) => {
    const updated = { ...trackerState, ...updates, hasStarted: true };
    setTrackerState(updated);
    saveCertState(updated);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to clear your local certification tracking data? This cannot be undone.')) {
      clearCertState();
      setTrackerState(DEFAULT_CERT_STATE);
    }
  };

  // Calculate card delivery and expiration timelines
  const getDeliveryProgress = () => {
    if (!trackerState.feePaidDate && !trackerState.certDate) return 0;
    const baseDate = new Date(trackerState.feePaidDate || trackerState.certDate);
    const now = new Date();
    const diffTime = Math.max(0, now.getTime() - baseDate.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return Math.min(100, Math.round((diffDays / 21) * 100));
  };

  const getDaysUntilExpiration = () => {
    if (!trackerState.cardExpirationDate) return null;
    const exp = new Date(trackerState.cardExpirationDate);
    const now = new Date();
    const diffTime = exp.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const daysToExpiration = getDaysUntilExpiration();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Title & Privacy Assurance Banner */}
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
              <Clock className="w-3.5 h-3.5 text-blue-700" />
              <span>Patient Privacy Protected</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-black text-slate-900">
              Pennsylvania Certification Status Tracker
            </h1>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl leading-relaxed">
              Track each milestone of your PA Medical Marijuana Program journey — from state registration to your 21-day card delivery countdown and annual renewal reminders.
            </p>
          </div>

          <a
            href="https://www.pa.gov/agencies/health/programs/medical-marijuana.html?utm_source=chatgpt.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs shrink-0 transition-colors shadow-sm"
          >
            <span>PA DOH Official Portal</span>
            <ExternalLink className="w-4 h-4 text-yellow-400" />
          </a>
        </div>

        {/* Strict Patient Privacy Callout */}
        <div className="p-4 rounded-xl bg-blue-50 border-2 border-blue-200 text-blue-950 text-xs flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-blue-800 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="block text-blue-950 font-bold text-sm">Strict Patient Privacy Standards</strong>
            <p className="text-blue-900/90 leading-relaxed font-medium">
              Route 420 does not store your patient data on any remote server, database, or analytics platform. All dates, IDs, and clinician notes are saved inside your personal device's local browser memory. No third party ever has access to your medical timeline.
            </p>
          </div>
        </div>
      </div>

      {/* Save Notification Toast */}
      {saveToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-blue-950 text-white px-4 py-2.5 rounded-xl shadow-xl border-2 border-yellow-400 flex items-center gap-2 text-xs animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-yellow-400" />
          <span>Tracker updated and saved privately to device</span>
        </div>
      )}

      {/* Card Status High-Level Overview Widget */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Milestone 1: Current Stage */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 shadow-sm space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Current Program Stage</span>
          <div className="text-xl font-serif font-black text-slate-900 capitalize">
            {trackerState.cardStatus === 'not_started' && 'Getting Started'}
            {trackerState.cardStatus === 'registered' && 'DOH Portal Registered'}
            {trackerState.cardStatus === 'certified' && 'Physician Approved'}
            {trackerState.cardStatus === 'fee_paid' && 'State Fee Submitted'}
            {trackerState.cardStatus === 'in_production' && 'Card In Production'}
            {trackerState.cardStatus === 'mailed' && 'Mailed via USPS'}
            {trackerState.cardStatus === 'active' && 'Card Active & Certified'}
            {trackerState.cardStatus === 'renewal_due' && 'Annual Renewal Window Open'}
          </div>
          <p className="text-xs text-slate-500">
            {trackerState.cardStatus === 'active' 
              ? 'You are fully authorized to enter any licensed PA dispensary.'
              : 'Follow the steps below to track each stage of certification.'}
          </p>
        </div>

        {/* Milestone 2: 21-Day Delivery Window */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 shadow-sm space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">21-Day Delivery Window</span>
          <div className="text-xl font-serif font-black text-blue-900">
            {trackerState.feePaidDate || trackerState.certDate ? `${getDeliveryProgress()}% of 21-day window` : 'Awaiting Payment/Cert'}
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
            <div 
              className="bg-yellow-400 h-full transition-all duration-500" 
              style={{ width: `${getDeliveryProgress()}%` }} 
            />
          </div>
          <p className="text-[11px] text-slate-500">
            PennDOT prints cards in Harrisburg; arrival is typically 7-21 business days.
          </p>
        </div>

        {/* Milestone 3: Expiration & Renewal */}
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 shadow-sm space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Annual Card Renewal</span>
          <div className={`text-xl font-serif font-black ${
            daysToExpiration !== null && daysToExpiration <= 60 
              ? 'text-amber-700' 
              : 'text-slate-900'
          }`}>
            {daysToExpiration !== null 
              ? `${daysToExpiration} days remaining` 
              : 'Set Expiration Date'}
          </div>
          <p className="text-[11px] text-slate-500">
            {daysToExpiration !== null && daysToExpiration <= 60
              ? '⚠️ You are within the 60-day PA renewal window. You can recertify now!'
              : 'PA law permits physician recertification 60 days before your card expires.'}
          </p>
        </div>
      </div>

      {/* Interactive Milestone Checkpoints Form */}
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
        <div>
          <h2 className="text-2xl font-serif font-bold text-slate-900">
            Your Pennsylvania Certification Milestones
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Update your dates and notes below. Your changes are automatically saved to your browser.
          </p>
        </div>

        <div className="space-y-6">
          
          {/* Step 1 Checkpoint: PA DOH Registration */}
          <div className="p-5 rounded-xl bg-slate-50 border-2 border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-blue-900 text-yellow-400 flex items-center justify-center font-bold text-xs">
                  1
                </span>
                <div>
                  <h3 className="font-serif font-bold text-slate-900 text-base">
                    Register with the PA Department of Health
                  </h3>
                  <p className="text-xs text-slate-600">Create profile on the state portal using your PA driver's license.</p>
                </div>
              </div>
              <a
                href="https://padohmmp.custhelp.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-900 font-bold hover:underline inline-flex items-center gap-1 self-start sm:self-auto"
              >
                <span>State Portal Login</span>
                <ExternalLink className="w-3.5 h-3.5 text-yellow-600" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  7-Digit PA Patient ID Number
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1234567"
                  value={trackerState.dohPatientId}
                  onChange={(e) => handleUpdate({ dohPatientId: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm font-mono focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">Your doctor will ask for this ID during your visit.</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Date Profile Created
                </label>
                <input
                  type="date"
                  value={trackerState.registrationDate}
                  onChange={(e) => handleUpdate({ registrationDate: e.target.value, cardStatus: trackerState.cardStatus === 'not_started' ? 'registered' : trackerState.cardStatus })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Step 2 Checkpoint: Doctor Consultation */}
          <div className="p-5 rounded-xl bg-slate-50 border-2 border-slate-200 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-900 text-yellow-400 flex items-center justify-center font-bold text-xs">
                2
              </span>
              <div>
                <h3 className="font-serif font-bold text-slate-900 text-base">
                  Approved Physician Certification
                </h3>
                <p className="text-xs text-slate-600">Consult with an approved PA certifying doctor to confirm your qualifying condition.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Certifying Physician / Clinic Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Sarah Jenkins, MD"
                  value={trackerState.physicianName}
                  onChange={(e) => handleUpdate({ physicianName: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Certification Date
                </label>
                <input
                  type="date"
                  value={trackerState.certDate}
                  onChange={(e) => handleUpdate({ certDate: e.target.value, physicianCertified: true, cardStatus: 'certified' })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div className="flex items-center sm:pt-6">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={trackerState.physicianCertified}
                    onChange={(e) => handleUpdate({ physicianCertified: e.target.checked, cardStatus: e.target.checked ? 'certified' : 'registered' })}
                    className="w-4 h-4 rounded text-blue-900 focus:ring-blue-600"
                  />
                  <span>Physician Approved Certification</span>
                </label>
              </div>
            </div>
          </div>

          {/* Step 3 Checkpoint: State $50 Card Fee */}
          <div className="p-5 rounded-xl bg-slate-50 border-2 border-slate-200 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-900 text-yellow-400 flex items-center justify-center font-bold text-xs">
                3
              </span>
              <div>
                <h3 className="font-serif font-bold text-slate-900 text-base">
                  State Fee Payment ($50 or $0 Hardship Waiver)
                </h3>
                <p className="text-xs text-slate-600">Log back into the PA DOH portal to pay the state card printing fee.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Fee Paid / Waiver Approved Date
                </label>
                <input
                  type="date"
                  value={trackerState.feePaidDate}
                  onChange={(e) => handleUpdate({ feePaidDate: e.target.value, stateFeePaid: true, cardStatus: 'in_production' })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div className="flex items-center sm:pt-6">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={trackerState.stateFeePaid}
                    onChange={(e) => handleUpdate({ stateFeePaid: e.target.checked, cardStatus: e.target.checked ? 'in_production' : 'certified' })}
                    className="w-4 h-4 rounded text-blue-900 focus:ring-blue-600"
                  />
                  <span>Payment Confirmed / Waiver Applied</span>
                </label>
              </div>
            </div>
          </div>

          {/* Step 4 Checkpoint: Card Status & Expiration */}
          <div className="p-5 rounded-xl bg-slate-50 border-2 border-slate-200 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-blue-900 text-yellow-400 flex items-center justify-center font-bold text-xs">
                4
              </span>
              <div>
                <h3 className="font-serif font-bold text-slate-900 text-base">
                  Card Arrival & Expiration Tracking
                </h3>
                <p className="text-xs text-slate-600">Track when your card arrived in the mail and when your 1-year renewal is due.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Current Official Card Status
                </label>
                <select
                  value={trackerState.cardStatus}
                  onChange={(e) => handleUpdate({ cardStatus: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none bg-white font-medium"
                >
                  <option value="not_started">Not Started</option>
                  <option value="registered">Registered on PA Portal</option>
                  <option value="certified">Physician Approved</option>
                  <option value="fee_paid">Fee Paid / Pending Print</option>
                  <option value="in_production">Card In Production (PennDOT)</option>
                  <option value="mailed">Mailed via USPS</option>
                  <option value="active">Active Card In Hand</option>
                  <option value="renewal_due">Renewal Window Open (60 Days)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Card Issue Date
                </label>
                <input
                  type="date"
                  value={trackerState.cardIssueDate}
                  onChange={(e) => handleUpdate({ cardIssueDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Card Expiration Date (1 Year)
                </label>
                <input
                  type="date"
                  value={trackerState.cardExpirationDate}
                  onChange={(e) => handleUpdate({ cardExpirationDate: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Personal Notes */}
            <div className="pt-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Personal Certification Notes (Clinic phone, password reminder hint, next appointment)
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Certifying clinic phone (555) 123-4567, remember to submit renewed license next August..."
                value={trackerState.notes}
                onChange={(e) => handleUpdate({ notes: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Data Management Actions */}
        <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-slate-400 font-medium">
            Last saved to your device: {new Date(trackerState.lastUpdated).toLocaleDateString()}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(trackerState, null, 2));
                const downloadAnchor = document.createElement('a');
                downloadAnchor.setAttribute("href", dataStr);
                downloadAnchor.setAttribute("download", "PA_Route420_Certification_Backup.json");
                document.body.appendChild(downloadAnchor);
                downloadAnchor.click();
                downloadAnchor.remove();
              }}
              className="px-3.5 py-1.5 rounded-lg border-2 border-slate-300 text-slate-700 hover:bg-slate-100 font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-blue-900" />
              <span>Export Private Backup</span>
            </button>

            <button
              onClick={handleReset}
              className="px-3.5 py-1.5 rounded-lg border-2 border-rose-200 text-rose-700 hover:bg-rose-50 font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-500" />
              <span>Clear Tracker</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
