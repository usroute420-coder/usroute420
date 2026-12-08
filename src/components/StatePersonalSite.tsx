import React, { useState, useEffect } from 'react';
import MedicalCannabisGuide from './MedicalCannabisGuide';
import { 
  ArrowLeft, 
  ExternalLink, 
  Sparkles, 
  FileText, 
  ShoppingBag, 
  CheckCircle2, 
  AlertTriangle, 
  HeartHandshake, 
  MapPin, 
  Phone, 
  Clock, 
  Search, 
  Filter, 
  SlidersHorizontal, 
  HelpCircle, 
  ChevronRight, 
  BookOpen, 
  Eye, 
  ZoomIn, 
  Printer, 
  X, 
  Building2, 
  Plus, 
  Trash2, 
  Star,
  Info,
  Calendar,
  Layers,
  Thermometer,
  ShieldCheck,
  Compass
} from 'lucide-react';
import { StateCannabisInfo, US_STATES_DATA } from '../data/statesData';
import { getStateTheme, StateTheme } from '../data/stateThemes';
import { 
  getStateQualifyingConditions, 
  getStateDispensaries, 
  getStateFaqs 
} from '../data/stateSpecificData';
import { TERPENES_GUIDE, DELIVERY_METHODS } from '../data/patientGuide';
import { Dispensary, ProductLogEntry } from '../types';

interface StatePersonalSiteProps {
  state: StateCannabisInfo;
  onBackToNational: () => void;
  onNavigateToState: (stateId: string) => void;
  openCalmingModal: () => void;
}

export const StatePersonalSite: React.FC<StatePersonalSiteProps> = ({
  state,
  onBackToNational,
  onNavigateToState,
  openCalmingModal
}) => {
  const theme: StateTheme = getStateTheme(state.id, state.name);
  const [activeTab, setActiveTab] = useState<'quick-guide' | 'certification' | 'conditions' | 'dispensaries' | 'regulations' | 'cannabis-101' | 'journal' | 'faqs'>('quick-guide');
  
  // Conditions state
  const conditions = getStateQualifyingConditions(state.id);
  const [conditionSearch, setConditionSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Dispensaries state
  const dispensaries = getStateDispensaries(state.id, state.name);
  const [dispensarySearch, setDispensarySearch] = useState('');
  const [selectedDispensaryFilter, setSelectedDispensaryFilter] = useState<'all' | 'pharmacist' | 'curbside' | 'discounts'>('all');

  // Quick Guide Modal State
  const [showQuickGuideModal, setShowQuickGuideModal] = useState(false);
  const [showInhaleIngestModal, setShowInhaleIngestModal] = useState(false);

  // Journal State (persisted per state)
  const [journalLogs, setJournalLogs] = useState<ProductLogEntry[]>([]);
  const [isAddingLog, setIsAddingLog] = useState(false);
  const [newLog, setNewLog] = useState({
    productName: '',
    brand: '',
    category: 'Vape Cartridge',
    dispensary: '',
    doseTaken: '1 small puff / 5mg',
    onsetMinutes: 10,
    reliefRating: 8,
    primarySymptom: 'Anxiety & Tension',
    notes: 'Felt very gentle, no racing thoughts.',
    wouldBuyAgain: true
  });

  // Load state journal logs
  useEffect(() => {
    try {
      const saved = localStorage.getItem(`route420_journal_${state.id}`);
      if (saved) {
        setJournalLogs(JSON.parse(saved));
      } else {
        // Default sample log for demonstration
        setJournalLogs([
          {
            id: 'sample-1',
            date: new Date().toLocaleDateString(),
            productName: `${state.name} Balanced 1:1 Tincture`,
            brand: 'Pure Harmony',
            category: 'Tincture',
            dispensary: dispensaries[0]?.name || `${state.name} Care`,
            doseTaken: '0.25 ml (approx 2.5mg THC : 2.5mg CBD)',
            onsetMinutes: 30,
            reliefRating: 9,
            primarySymptom: 'Soreness & Restlessness',
            notes: 'Followed Slow and Low. Very calming and relaxing body effect.',
            unwantedEffects: 'None',
            wouldBuyAgain: true
          }
        ]);
      }
    } catch {
      // ignore storage err
    }
  }, [state.id]);

  const handleSaveLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLog.productName.trim()) return;

    const entry: ProductLogEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      productName: newLog.productName,
      brand: newLog.brand || 'Licensed Brand',
      category: newLog.category,
      dispensary: newLog.dispensary || dispensaries[0]?.name || 'Local Dispensary',
      doseTaken: newLog.doseTaken,
      onsetMinutes: Number(newLog.onsetMinutes),
      reliefRating: Number(newLog.reliefRating),
      primarySymptom: newLog.primarySymptom,
      notes: newLog.notes,
      unwantedEffects: 'None',
      wouldBuyAgain: newLog.wouldBuyAgain
    };

    const updated = [entry, ...journalLogs];
    setJournalLogs(updated);
    try {
      localStorage.setItem(`route420_journal_${state.id}`, JSON.stringify(updated));
    } catch {
      // ignore
    }
    setIsAddingLog(false);
    setNewLog({
      productName: '',
      brand: '',
      category: 'Vape Cartridge',
      dispensary: '',
      doseTaken: '1 small puff / 5mg',
      onsetMinutes: 10,
      reliefRating: 8,
      primarySymptom: 'Anxiety & Tension',
      notes: 'Felt very gentle, no racing thoughts.',
      wouldBuyAgain: true
    });
  };

  const handleDeleteLog = (id: string) => {
    const updated = journalLogs.filter(l => l.id !== id);
    setJournalLogs(updated);
    try {
      localStorage.setItem(`route420_journal_${state.id}`, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  // Filtered conditions
  const conditionCategories = ['All', ...Array.from(new Set(conditions.map(c => c.category)))];
  const filteredConditions = conditions.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(conditionSearch.toLowerCase()) || 
                          c.description.toLowerCase().includes(conditionSearch.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Filtered dispensaries
  const filteredDispensaries = dispensaries.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(dispensarySearch.toLowerCase()) ||
                          d.city.toLowerCase().includes(dispensarySearch.toLowerCase()) ||
                          d.brand.toLowerCase().includes(dispensarySearch.toLowerCase());
    if (selectedDispensaryFilter === 'pharmacist') return matchesSearch && d.onSitePharmacist;
    if (selectedDispensaryFilter === 'curbside') return matchesSearch && d.curbsideAvailable;
    if (selectedDispensaryFilter === 'discounts') return matchesSearch && Boolean(d.firstTimeDiscount);
    return matchesSearch;
  });

  const stateFaqs = getStateFaqs(state);

  const flagUrl = `https://flagcdn.com/w160/us-${state.id.toLowerCase()}.png`;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      
      {/* 1. TOP UTILITY BREADCRUMB & STATE JUMPER */}
      <div className="bg-slate-950 text-slate-200 border-b border-slate-800 text-xs py-2.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToNational}
              className="inline-flex items-center gap-1.5 font-bold text-red-400 hover:text-red-300 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to US Route 420 National Hub (usroute420.com)</span>
            </button>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <span className="text-slate-400 hidden sm:inline font-mono">
              Branch: usroute420.com/{state.id}
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Quick State Jumper */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 hidden md:inline">Jump to another state:</span>
              <select
                value={state.id}
                onChange={(e) => onNavigateToState(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-white rounded px-2.5 py-1 text-xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-red-500"
              >
                {US_STATES_DATA.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.id})
                  </option>
                ))}
              </select>
            </div>

            {/* Calming Guide trigger */}
            <button
              onClick={openCalmingModal}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/30 transition-colors cursor-pointer font-medium"
            >
              <HeartHandshake className="w-3.5 h-3.5 text-amber-400" />
              <span>Slow & Low Protocol</span>
            </button>
          </div>

        </div>
      </div>

      {/* 2. DEDICATED STATE HERO (STYLED WITH AUTHENTIC OFFICIAL STATE COLORS) */}
      <section 
        className="relative text-white py-12 px-4 sm:px-6 lg:px-8 shadow-xl border-b-4 overflow-hidden"
        style={{
          background: theme.bannerGradient,
          borderColor: theme.borderAccent
        }}
      >
        <div className="max-w-6xl mx-auto relative z-10 space-y-6">
          
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 text-center md:text-left">
            
            {/* State Route 420 Shield & Flag Badge */}
            <div className="flex flex-col items-center md:items-start gap-3">
              <div className="flex items-center gap-3">
                
                {/* State Flag */}
                <img 
                  src={flagUrl} 
                  alt={`${state.name} Flag`}
                  className="w-16 h-11 object-cover rounded shadow-lg border-2 border-white/60"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />

                {state.id === 'PA' && (
                  <img 
                    src="/assets/aistudio/part420blueyellow_2389d16a.jpg"
                    alt="PA Route 420 Official Keystone Logo"
                    className="w-12 h-12 object-contain rounded drop-shadow-md border border-white/40 bg-white/10 p-0.5"
                  />
                )}

                {/* State Emblem */}
                <div 
                  className="px-3.5 py-1.5 rounded-lg font-black text-sm tracking-wider uppercase shadow-md flex items-center gap-2 border"
                  style={{
                    backgroundColor: theme.badgeBg,
                    color: theme.badgeText,
                    borderColor: 'rgba(255,255,255,0.4)'
                  }}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-current animate-pulse" />
                  <span>US ROUTE 420 • {state.name.toUpperCase()} EDITION</span>
                </div>
              </div>

              <div>
                <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-white tracking-tight leading-tight">
                  US Route 420 — {state.name}
                </h1>
                <p className="text-sm font-semibold opacity-90 mt-1" style={{ color: theme.secondary }}>
                  Official {state.name} State Cannabis Guide on USRoute420.com • {theme.stateNickname}
                </p>
                <p className="text-xs text-slate-300 font-mono mt-0.5">
                  usroute420.com/{state.id}
                </p>
              </div>
            </div>

            {/* Quick State Authority Badge */}
            <div className="bg-black/30 backdrop-blur-md p-4 rounded-xl border border-white/20 max-w-sm text-xs space-y-1.5 text-left">
              <div className="flex items-center gap-1.5 font-bold text-white uppercase tracking-wider text-[11px]">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Statutory Authority</span>
              </div>
              <p className="text-slate-200 font-semibold">{theme.actName}</p>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                Regulated by the {state.governingBody}.
              </p>
            </div>

          </div>

          {/* Key Facts Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/15">
              <span className="text-[10px] uppercase font-bold text-slate-300 block">Legal Classification</span>
              <span className="text-xs font-bold text-white">{state.statusLabel}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/15">
              <span className="text-[10px] uppercase font-bold text-slate-300 block">Possession Limit</span>
              <span className="text-xs font-bold text-white truncate block" title={state.possessionLimits}>{state.possessionLimits}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/15">
              <span className="text-[10px] uppercase font-bold text-slate-300 block">Out-of-State Reciprocity</span>
              <span className="text-xs font-bold text-white capitalize">{state.reciprocity.replace('-', ' ')}</span>
            </div>
            <div className="bg-white/10 backdrop-blur-xs p-3 rounded-lg border border-white/15">
              <span className="text-[10px] uppercase font-bold text-slate-300 block">Home Cultivation</span>
              <span className="text-xs font-bold text-white">{state.homeGrowAllowed ? 'Permitted by Law' : 'Strictly Prohibited'}</span>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('dispensaries')}
              className="px-5 py-2.5 rounded-lg font-bold text-xs shadow-md transition-transform hover:scale-105 cursor-pointer flex items-center gap-1.5"
              style={{
                backgroundColor: theme.buttonBg,
                color: theme.buttonText
              }}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Browse {state.name} Dispensaries</span>
            </button>

            <button
              onClick={() => setActiveTab('certification')}
              className="px-4 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold text-xs border border-white/30 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Patient Certification Steps</span>
            </button>

            <button
              onClick={() => setShowQuickGuideModal(true)}
              className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/20 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <FileText className="w-4 h-4 text-amber-300" />
              <span>View Dispensary Quick Guide</span>
            </button>
          </div>

        </div>
      </section>

      {/* 3. STICKY SUB-NAVIGATION BAR */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex space-x-1 sm:space-x-4 overflow-x-auto py-2 scrollbar-none" aria-label="Tabs">
            {[
              { id: 'quick-guide', label: 'Quick Guide & Slow/Low' },
              { id: 'certification', label: `How to Certify (${state.id})` },
              { id: 'conditions', label: `Qualifying Conditions (${conditions.length})` },
              { id: 'dispensaries', label: `${state.name} Dispensaries` },
              { id: 'regulations', label: 'State Laws & Limits' },
              { id: 'cannabis-101', label: 'Cannabinoids & Terpenes' },
              { id: 'journal', label: 'Patient Trial Journal' },
              { id: 'faqs', label: `${state.id} FAQs` }
            ].map(tab => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-3 py-2 text-xs font-bold whitespace-nowrap rounded-lg transition-colors cursor-pointer ${
                    isSelected 
                      ? 'bg-slate-900 text-white' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                  style={isSelected ? { backgroundColor: theme.primary, color: '#ffffff' } : {}}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* 4. MAIN TAB CONTENT CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-10">

        {/* TAB 1: QUICK GUIDE & SLOW AND LOW */}
        {activeTab === 'quick-guide' && (
          <div className="space-y-8 animate-in fade-in duration-150">
            
            {/* Slow and Low Foundation Philosophy Box */}
            <div className="p-6 rounded-2xl bg-amber-50 border-2 border-amber-300 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-amber-950 font-serif font-black text-lg">
                <Sparkles className="w-5 h-5 text-amber-600 shrink-0" />
                <h2>The Golden Rule of Cannabis: Slow and Low</h2>
              </div>
              <p className="text-slate-800 text-sm leading-relaxed">
                If there’s one phrase we want you to keep in mind throughout your medical cannabis journey, it’s <strong>Slow and Low</strong>.
              </p>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                One of the most common challenges is trying cannabis without fully understanding what to expect. An uncomfortable first experience can leave you feeling discouraged and believing cannabis simply isn’t right for you. With the right information, a cautious approach, and a little patience, you can give yourself the opportunity to learn what works best for you.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-amber-900">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" /> Start with 2.5mg - 5mg THC
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" />
                  {state.id === 'PA' ? 'Swallowed products can take up to four hours to reach full effect' : 'Wait 2 full hours before re-dosing edibles'}
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" /> Keep CBD or chewing black pepper handy for mild anxiety
                </span>
              </div>
            </div>

            {state.id === 'PA' && (
              <a href="/pa/product-forms.html" className="inline-block rounded-lg bg-blue-950 px-4 py-3 font-semibold text-white hover:bg-blue-800">
                Pennsylvania product forms &amp; timing guide
              </a>
            )}

            {/* Quick Guide Infographics Callout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Infographic 1: Dispensary Quick Guide */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Printable Reference Card
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-900">
                      Dispensary Quick Guide
                    </span>
                  </div>
                  <h3 className="font-serif font-black text-base text-slate-900">
                    Medical Cannabis Dispensary Quick Guide & Patient Cheat Sheet
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Essential questions to ask your dispensary pharmacist, shopping checklist, slow & low reminders, and key cannabinoid ratio explanations.
                  </p>
                </div>

                <div className="relative group cursor-pointer overflow-hidden rounded-xl border border-slate-200" onClick={() => setShowQuickGuideModal(true)}>
                  <img 
                    src="/assets/usroute420-quick-guide.png" 
                    alt="Dispensary Quick Guide Infographic" 
                    className="w-full h-44 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-bold">
                    <ZoomIn className="w-4 h-4" />
                    <span>Click to Enlarge & Print</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowQuickGuideModal(true)}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-amber-400" />
                  <span>Open Full Screen Quick Guide</span>
                </button>
              </div>

              {/* Infographic 2: Inhaling vs Ingesting Infographic */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Pharmacology Comparison
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-900">
                      Inhaling vs. Ingesting
                    </span>
                  </div>
                  <h3 className="font-serif font-black text-base text-slate-900">
                    CCSA Cannabis Inhaling vs. Ingesting Comparison Guide
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Learn onset speeds, liver conversion of Delta-9 THC into 11-Hydroxy-THC, duration differences, and how to avoid unwanted high-dose reactions.
                  </p>
                </div>

                <div className="relative group cursor-pointer overflow-hidden rounded-xl border border-slate-200" onClick={() => setShowInhaleIngestModal(true)}>
                  <img 
                    src="/assets/aistudio/inhaling_vs_ingesting_infographic.png" 
                    alt="Inhaling vs Ingesting Infographic" 
                    className="w-full h-44 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-bold">
                    <ZoomIn className="w-4 h-4" />
                    <span>Click to Enlarge & Print</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowInhaleIngestModal(true)}
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-emerald-400" />
                  <span>Open Inhaling vs Ingesting Guide</span>
                </button>
              </div>

            </div>

            {/* State Regulatory Specifics */}
            <div className="p-5 rounded-xl bg-slate-100 border border-slate-200 space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700">
                Key Statutory Reminders for {state.name}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <strong className="text-slate-900 block mb-1">Consumption Statute</strong>
                  {theme.consumptionRule}
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <strong className="text-slate-900 block mb-1">State Card Fee & Hardship</strong>
                  {theme.feeInfo}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: HOW TO CERTIFY IN THIS STATE */}
        {activeTab === 'certification' && (
          <div className="space-y-8 animate-in fade-in duration-150">
            
            <div className="space-y-2">
              <h2 className="font-serif font-black text-2xl text-slate-950">
                How to Get Certified for Medical Cannabis in {state.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Follow these official steps to register with the {state.governingBody} under {theme.actName}.
              </p>
            </div>

            {/* 5-Step Process */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                  1
                </div>
                <h3 className="font-bold text-xs text-slate-900">Check Qualifying Condition</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Verify that your medical condition is approved under {state.name} law. Browse our conditions tab to review symptoms.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                  2
                </div>
                <h3 className="font-bold text-xs text-slate-900">Consult Certifying Physician</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Schedule an evaluation with a practitioner registered with the state medical board. Bring medical history records.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                  3
                </div>
                <h3 className="font-bold text-xs text-slate-900">State Online Registration</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Create a profile on the official {state.name} state patient registry portal using your government driver’s license or state ID.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                  4
                </div>
                <h3 className="font-bold text-xs text-slate-900">Pay State Fee / Hardship</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {theme.feeInfo}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2">
                <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">
                  5
                </div>
                <h3 className="font-bold text-xs text-slate-900">Visit Licensed Dispensary</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Bring your physical medical card and state driver's license. Meet with on-site pharmacists or patient wellness advocates.
                </p>
              </div>

            </div>

            {/* Official Agency Direct Links */}
            <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">
                    Official Regulatory Department
                  </span>
                  <h3 className="font-serif font-black text-lg text-white">
                    {state.governingBody}
                  </h3>
                  <p className="text-xs text-slate-300">
                    Direct access to state registry login, patient renewal, and practitioner registry.
                  </p>
                </div>

                <a
                  href={state.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 shrink-0 shadow-sm transition-colors"
                >
                  <span>Official {state.id} State Registry</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: QUALIFYING CONDITIONS */}
        {activeTab === 'conditions' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif font-black text-2xl text-slate-950">
                  Approved Qualifying Medical Conditions in {state.name}
                </h2>
                <p className="text-xs text-slate-600">
                  Total of {conditions.length} conditions recognized under {theme.actName}.
                </p>
              </div>

              {/* Search & Category Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={conditionSearch}
                    onChange={(e) => setConditionSearch(e.target.value)}
                    placeholder="Search symptoms..."
                    className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 cursor-pointer"
                >
                  {conditionCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Conditions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredConditions.map(c => (
                <div key={c.id} className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs hover:border-slate-300 transition-colors space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                      {c.category}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <h3 className="font-bold text-sm text-slate-900">
                    {c.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {c.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 4: DISPENSARY DIRECTORY */}
        {activeTab === 'dispensaries' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif font-black text-2xl text-slate-950">
                  {state.name} Licensed Dispensaries
                </h2>
                <p className="text-xs text-slate-600">
                  Find compliant licensed dispensing locations, hours, pharmacist consultations, and patient deals.
                </p>
              </div>

              {/* Search & Filters */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={dispensarySearch}
                    onChange={(e) => setDispensarySearch(e.target.value)}
                    placeholder="Search city, brand, or name..."
                    className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>

                <div className="flex items-center gap-1 text-xs">
                  {(['all', 'pharmacist', 'curbside', 'discounts'] as const).map(f => (
                    <button
                      key={f}
                      onClick={() => setSelectedDispensaryFilter(f)}
                      className={`px-2.5 py-1.5 rounded-lg font-medium capitalize cursor-pointer transition-colors ${
                        selectedDispensaryFilter === f 
                          ? 'bg-slate-900 text-white font-bold' 
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {f === 'all' ? 'All' : f === 'pharmacist' ? 'Pharmacist' : f === 'curbside' ? 'Curbside' : 'Deals'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dispensaries Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDispensaries.map(d => (
                <div key={d.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                          {d.region}
                        </span>
                        <h3 className="font-serif font-black text-base text-slate-900">
                          {d.name}
                        </h3>
                      </div>
                      {d.onSitePharmacist && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-900 shrink-0">
                          Pharmacist on Site
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-slate-600 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{d.address}, {d.city}, {state.id} {d.zip}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{d.phone}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{d.hours}</span>
                      </div>
                    </div>

                    {/* Deals & Features */}
                    <div className="space-y-1 pt-1">
                      {d.firstTimeDiscount && (
                        <p className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-1 rounded">
                          ★ First-Time: {d.firstTimeDiscount}
                        </p>
                      )}
                      {d.veteranDiscount && (
                        <p className="text-[11px] text-slate-600">
                          • Veteran Discount: {d.veteranDiscount}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <span className="text-[11px] text-slate-500 font-medium">
                      Features: {d.features.slice(0, 2).join(' • ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 5: REGULATIONS & STATUTES */}
        {activeTab === 'regulations' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            
            <div className="space-y-2">
              <h2 className="font-serif font-black text-2xl text-slate-950">
                {state.name} Cannabis Statutory Regulations & Travel Rules
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Complete overview of limits, restricted formats, and federal interstate boundaries for {state.name}.
              </p>
            </div>

            {/* Warning Banner */}
            <div className="p-4 rounded-xl bg-red-50 border-2 border-red-300 text-red-950 text-xs leading-relaxed space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                <span>Statutory Realities: Federal Interstate Prohibition</span>
              </div>
              <p>{state.stateDisclaimer}</p>
            </div>

            {/* Allowed vs Restricted */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <h3 className="font-bold text-xs uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Authorized Product Formats in {state.id}</span>
                </h3>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
                  {state.allowedForms.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <h3 className="font-bold text-xs uppercase tracking-wider text-red-800 flex items-center gap-1.5">
                  <X className="w-4 h-4 text-red-600" />
                  <span>Statutory Restrictions in {state.id}</span>
                </h3>
                <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
                  {state.restrictedForms.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Key Regulations List */}
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800">
                Official Regulations Checklist for {state.name}
              </h3>
              <div className="space-y-2">
                {state.keyRegulations.map((reg, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{reg}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 6: CANNABINOIDS & TERPENES GUIDE */}
        {activeTab === 'cannabis-101' && (
          <div className="space-y-8 animate-in fade-in duration-150">
            
            <div className="space-y-2">
              <h2 className="font-serif font-black text-2xl text-slate-950">
                Cannabinoids, Terpenes & Dosage Foundations
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Understanding the chemistry on {state.name} dispensary product labels empowers you to make confident, repeatable choices.
              </p>
            </div>

            {state.id === 'PA' && (
              <a href="/pa/product-forms.html" className="inline-block rounded-lg bg-blue-950 px-4 py-3 font-semibold text-white hover:bg-blue-800">
                Pennsylvania product forms &amp; timing guide
              </a>
            )}

            {/* Cannabinoids Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-serif font-black text-base text-slate-900">THC (Delta-9)</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">Psychoactive</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Responsible for the primary euphoria and cerebral analgesia. In medical programs, microdosing (2.5mg - 5mg) provides relief without intense intoxication.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-serif font-black text-base text-slate-900">CBD (Cannabidiol)</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900">Non-Intoxicating</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Anti-inflammatory, anti-anxiety, and neuroprotective. Balances and buffers the intoxicating peak of THC when consumed together in 1:1 or 2:1 ratios.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-serif font-black text-base text-slate-900">CBG / CBN</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">Minor Cannabinoids</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  CBG is known for gut health and mental focus; CBN forms as THC ages and is celebrated for evening relaxation and sleep assistance.
                </p>
              </div>
            </div>

            {/* Terpenes Grid */}
            <div className="space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-800">
                Key Terpenes on {state.name} Laboratory Test Labels
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {TERPENES_GUIDE.slice(0, 6).map(t => (
                  <div key={t.name} className="p-3.5 rounded-xl bg-white border border-slate-200 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-slate-900">{t.name}</strong>
                      <span className="text-[10px] text-slate-400">{t.boilingPoint}</span>
                    </div>
                    <p className="text-slate-500 text-[11px]">Aroma: {t.dominantAroma}</p>
                    <p className="text-slate-700 font-medium text-[11px] line-clamp-2">Potential: {t.primaryBenefits}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 7: PATIENT TRIAL JOURNAL */}
        {activeTab === 'journal' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif font-black text-2xl text-slate-950">
                  {state.name} Patient Product & Dose Journal
                </h2>
                <p className="text-xs text-slate-600">
                  Track your experiences, find your optimal therapeutic window, and discuss findings with your dispensary pharmacist.
                </p>
              </div>

              <button
                onClick={() => setIsAddingLog(!isAddingLog)}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>{isAddingLog ? 'Cancel' : 'Log New Dose'}</span>
              </button>
            </div>

            {/* Add Log Form */}
            {isAddingLog && (
              <form onSubmit={handleSaveLog} className="p-6 rounded-2xl bg-white border-2 border-slate-300 shadow-md space-y-4">
                <h3 className="font-bold text-sm text-slate-900">Record a New Medication Trial</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="font-medium text-slate-700 block mb-1">Product Name *</label>
                    <input
                      type="text"
                      required
                      value={newLog.productName}
                      onChange={(e) => setNewLog({...newLog, productName: e.target.value})}
                      placeholder="e.g. Blue Dream Live Resin Cartridge"
                      className="w-full p-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-slate-700 block mb-1">Brand / Grower</label>
                    <input
                      type="text"
                      value={newLog.brand}
                      onChange={(e) => setNewLog({...newLog, brand: e.target.value})}
                      placeholder="e.g. Cresco / Rythm / Select"
                      className="w-full p-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-slate-700 block mb-1">Category</label>
                    <select
                      value={newLog.category}
                      onChange={(e) => setNewLog({...newLog, category: e.target.value})}
                      className="w-full p-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white"
                    >
                      <option>Vape Cartridge</option>
                      <option>Vaporizable Dry Flower</option>
                      <option>Tincture / Oral Drops</option>
                      <option>Capsules / Troches</option>
                      <option>Topical / Transdermal</option>
                      <option>RSO (Rick Simpson Oil)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="font-medium text-slate-700 block mb-1">Dose Taken</label>
                    <input
                      type="text"
                      value={newLog.doseTaken}
                      onChange={(e) => setNewLog({...newLog, doseTaken: e.target.value})}
                      placeholder="e.g. 1 puff (3 seconds) or 5mg"
                      className="w-full p-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-slate-700 block mb-1">Relief Rating (1 - 10)</label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={newLog.reliefRating}
                      onChange={(e) => setNewLog({...newLog, reliefRating: Number(e.target.value)})}
                      className="w-full p-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="font-medium text-slate-700 block mb-1">Primary Symptom</label>
                    <input
                      type="text"
                      value={newLog.primarySymptom}
                      onChange={(e) => setNewLog({...newLog, primarySymptom: e.target.value})}
                      placeholder="e.g. Lower back pain / Insomnia"
                      className="w-full p-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="text-xs">
                  <label className="font-medium text-slate-700 block mb-1">Personal Observations & Effects</label>
                  <textarea
                    rows={2}
                    value={newLog.notes}
                    onChange={(e) => setNewLog({...newLog, notes: e.target.value})}
                    placeholder="How quickly did it kick in? Any drowsiness? Did it help you relax?"
                    className="w-full p-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer"
                >
                  Save Entry to {state.id} Journal
                </button>
              </form>
            )}

            {/* Logs List */}
            <div className="space-y-3">
              {journalLogs.length === 0 ? (
                <div className="p-8 text-center text-slate-500 bg-white rounded-xl border border-dashed border-slate-300 text-xs">
                  No dose logs recorded yet for {state.name}. Click "Log New Dose" above to record your first trial.
                </div>
              ) : (
                journalLogs.map(log => (
                  <div key={log.id} className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">{log.productName}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 font-medium text-slate-600">{log.category}</span>
                        <span className="text-[10px] text-slate-400">• {log.date}</span>
                      </div>
                      <p className="text-xs text-slate-600">
                        <strong>Dose:</strong> {log.doseTaken} | <strong>Symptom:</strong> {log.primarySymptom}
                      </p>
                      <p className="text-xs text-slate-500 italic">
                        "{log.notes}"
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">Relief Score</span>
                        <span className="text-sm font-black text-emerald-600">{log.reliefRating} / 10</span>
                      </div>
                      <button
                        onClick={() => handleDeleteLog(log.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                        title="Delete entry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

          </div>
        )}

        {/* TAB 8: STATE FAQS */}
        {activeTab === 'faqs' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            
            <div className="space-y-2">
              <h2 className="font-serif font-black text-2xl text-slate-950">
                Frequently Asked Questions for {state.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Regulation-grounded answers to the most common questions from patients and consumers in {state.name}.
              </p>
            </div>

            <div className="space-y-4">
              {stateFaqs.map((faq, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                  <h3 className="font-bold text-sm text-slate-900 flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h3>
                  <div className="pl-6 space-y-1">
                    <p className="text-xs font-semibold text-slate-800 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      {faq.shortAnswer}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed pt-1">
                      {faq.detailedAnswer}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

      </main>

      {/* 5. MODAL 1: FULL DISPENSARY QUICK GUIDE & CHEAT SHEET */}
      {showQuickGuideModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-150"
          onClick={() => setShowQuickGuideModal(false)}
        >
          <div 
            className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto flex flex-col shadow-2xl border-2 border-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-slate-950 text-white flex items-center justify-between sticky top-0 z-10 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-sm text-white">Dispensary Quick Guide & Patient Cheat Sheet</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  onClick={() => setShowQuickGuideModal(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-2 sm:p-4">
              <MedicalCannabisGuide />
            </div>
          </div>
        </div>
      )}

      {/* 6. MODAL 2: INHALING VS INGESTING INFOGRAPHIC */}
      {showInhaleIngestModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-150"
          onClick={() => setShowInhaleIngestModal(false)}
        >
          <div 
            className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto flex flex-col shadow-2xl border-2 border-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 bg-slate-950 text-white flex items-center justify-between sticky top-0 z-10 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-sm text-white">Cannabis: Inhaling vs Ingesting Comparative Infographic</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print</span>
                </button>
                <button
                  onClick={() => setShowInhaleIngestModal(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <img 
                src="/assets/aistudio/inhaling_vs_ingesting_infographic.png" 
                alt="Cannabis: Inhaling vs Ingesting Infographic" 
                className="w-full h-auto rounded-lg shadow-md border border-slate-200"
              />
            </div>
          </div>
        </div>
      )}

      {/* 7. STATE SPECIFIC FOOTER */}
      <footer className="mt-auto bg-slate-900 text-slate-300 border-t border-slate-800 text-xs py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="font-bold text-white text-sm">US Route 420 — {state.name} Edition</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400 font-mono">usroute420.com/{state.id}</span>
            </div>
            <p className="text-slate-400 max-w-xl text-[11px] leading-relaxed">
              Official {state.name} cannabis regulatory guide hosted on the US Route 420 domain (usroute420.com/{state.id}). Medical and adult-use programs in {state.name} are administered under {theme.actName} by the {state.governingBody}. Cannabis remains an illicit Schedule I substance under federal law. Never transport across state borders.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onBackToNational}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors cursor-pointer text-xs"
            >
              ← Back to All 50 States (usroute420.com)
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
};
