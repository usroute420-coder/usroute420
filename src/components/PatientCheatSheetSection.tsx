import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Printer, 
  Download, 
  Plus, 
  Trash2, 
  CheckSquare, 
  Square, 
  HelpCircle, 
  Calendar, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Tag, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  PenLine,
  Leaf,
  Layers,
  Check,
  AlertCircle,
  Eye,
  X
} from 'lucide-react';
import { ProductLogEntry } from '../types';
import { DOCTOR_QUESTIONS, PHARMACIST_QUESTIONS } from '../data/patientGuide';
import { getSavedProductLogs, saveProductLogs } from '../utils/storage';

interface PatientCheatSheetProps {
  logs: ProductLogEntry[];
  setLogs: React.Dispatch<React.SetStateAction<ProductLogEntry[]>>;
}

export const PatientCheatSheetSection: React.FC<PatientCheatSheetProps> = ({ logs, setLogs }) => {
  const [activeView, setActiveView] = useState<'quick-guide' | 'poster' | 'trial-log'>('quick-guide');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPosterModal, setShowPosterModal] = useState(false);
  
  // Interactive "My Notes" state with persistence
  const [notesDate, setNotesDate] = useState(() => {
    return localStorage.getItem('pa420_notes_date') || new Date().toISOString().split('T')[0];
  });
  const [symptomNotes, setSymptomNotes] = useState(() => {
    return localStorage.getItem('pa420_symptom_notes') || '';
  });
  const [otherNotes, setOtherNotes] = useState(() => {
    return localStorage.getItem('pa420_other_notes') || '';
  });

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem('pa420_notes_date', notesDate);
  }, [notesDate]);
  useEffect(() => {
    localStorage.setItem('pa420_symptom_notes', symptomNotes);
  }, [symptomNotes]);
  useEffect(() => {
    localStorage.setItem('pa420_other_notes', otherNotes);
  }, [otherNotes]);

  // Questions checklist state
  const quickQuestions = [
    "What are the THC and CBD levels?",
    "What are the main terpenes?",
    "What product type and dose do you recommend for my goals?",
    "How quickly might this take effect, and how long could the effects last?",
    "What other ingredients are in the product?"
  ];

  const [checkedQuickQuestions, setCheckedQuickQuestions] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('pa420_checked_quick_q');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleQuickQuestion = (q: string) => {
    setCheckedQuickQuestions(prev => {
      const updated = { ...prev, [q]: !prev[q] };
      localStorage.setItem('pa420_checked_quick_q', JSON.stringify(updated));
      return updated;
    });
  };

  // New trial entry form state
  const [newEntry, setNewEntry] = useState<Partial<ProductLogEntry>>({
    date: new Date().toISOString().split('T')[0],
    productName: '',
    brand: '',
    category: 'flower',
    dispensary: '',
    doseTaken: '1 small puff (or 0.25ml / 5mg)',
    onsetMinutes: 15,
    reliefRating: 8,
    primarySymptom: '',
    notes: '',
    unwantedEffects: 'None noted',
    wouldBuyAgain: true
  });

  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntry.productName) return;

    const entryToSave: ProductLogEntry = {
      id: 'log-' + Date.now(),
      date: newEntry.date || new Date().toISOString().split('T')[0],
      productName: newEntry.productName || 'Unnamed Product',
      brand: newEntry.brand || 'PA Licensed Grower',
      category: newEntry.category || 'flower',
      dispensary: newEntry.dispensary || 'PA Dispensary',
      doseTaken: newEntry.doseTaken || '1 dose',
      onsetMinutes: Number(newEntry.onsetMinutes) || 15,
      reliefRating: Number(newEntry.reliefRating) || 8,
      primarySymptom: newEntry.primarySymptom || 'General symptom',
      notes: newEntry.notes || '',
      unwantedEffects: newEntry.unwantedEffects || 'None',
      wouldBuyAgain: newEntry.wouldBuyAgain ?? true
    };

    const updated = [entryToSave, ...logs];
    setLogs(updated);
    saveProductLogs(updated);
    setShowAddModal(false);

    // Reset form
    setNewEntry({
      date: new Date().toISOString().split('T')[0],
      productName: '',
      brand: '',
      category: 'flower',
      dispensary: '',
      doseTaken: '1 small puff (or 0.25ml / 5mg)',
      onsetMinutes: 15,
      reliefRating: 8,
      primarySymptom: '',
      notes: '',
      unwantedEffects: 'None noted',
      wouldBuyAgain: true
    });
  };

  const handleDeleteEntry = (id: string) => {
    if (window.confirm('Delete this product trial log?')) {
      const updated = logs.filter(l => l.id !== id);
      setLogs(updated);
      saveProductLogs(updated);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      
      {/* Printable Header Area (Visible solely during window.print()) */}
      <div className="hidden print:block mb-6 pb-4 border-b-4 border-blue-900 text-slate-900">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img 
              src="/assets/aistudio/part420blueyellow_2389d16a.jpg" 
              alt="PA Route 420 Logo" 
              className="h-16 w-auto object-contain"
            />
            <div>
              <h1 className="text-2xl font-serif font-black text-blue-950">
                PA ROUTE 420 • MEDICAL CANNABIS DISPENSARY QUICK GUIDE
              </h1>
              <p className="text-xs text-slate-600 font-semibold">
                Know more. Feel more confident. • usroute420.com
              </p>
            </div>
          </div>
          <div className="text-right text-xs text-slate-500 font-medium">
            <p>Printed: {new Date().toLocaleDateString()}</p>
            <p className="font-bold text-blue-950">Slow & Low Protocol</p>
          </div>
        </div>
      </div>

      {/* Screen Hero Bar & View Switcher */}
      <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm print:hidden space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <img 
              src="/assets/aistudio/part420blueyellow_2389d16a.jpg" 
              alt="PA Route 420 Logo" 
              className="h-14 sm:h-16 w-auto object-contain rounded-xs drop-shadow-sm shrink-0"
            />
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400 text-blue-950 text-xs font-black uppercase tracking-wider shadow-2xs">
                <FileText className="w-3.5 h-3.5 text-blue-950" />
                <span>Official Patient Cheat Sheet</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif font-black text-blue-950">
                Medical Cannabis Dispensary Quick Guide
              </h1>
              <p className="text-slate-600 text-sm max-w-2xl leading-relaxed">
                Your practical companion before, during, and after your dispensary visit. Know key terms, ask smart questions, and track your symptoms at your own pace.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
              title="Print standard letter-size guide"
            >
              <Printer className="w-4 h-4 text-yellow-400" />
              <span>Print Guide</span>
            </button>

            <a
              href="/assets/aistudio/image_60a2f0dc.png"
              download="PA_Route420_Dispensary_Quick_Guide.png"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
              title="Download high-resolution graphic poster"
            >
              <Download className="w-4 h-4 text-blue-950" />
              <span>Download Poster (PNG)</span>
            </a>

            <button
              onClick={() => setShowPosterModal(true)}
              className="inline-flex items-center gap-2 px-3.5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm transition-colors cursor-pointer border border-slate-300"
              title="Preview the high-res graphic poster"
            >
              <Eye className="w-4 h-4 text-slate-600" />
              <span>View Poster</span>
            </button>
          </div>
        </div>

        {/* View Selection Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          {[
            { id: 'quick-guide', label: 'Interactive Quick Guide & Cheat Sheet', icon: FileText },
            { id: 'poster', label: 'Official Infographic Poster', icon: ImageIcon },
            { id: 'trial-log', label: `Personal Trial Journal (${logs.length})`, icon: Clock },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeView === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-blue-950 text-white shadow-sm ring-2 ring-yellow-400'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-blue-950'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-yellow-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* VIEW 1: THE COMPLETE FAITHFUL INTERACTIVE QUICK GUIDE */}
      {(activeView === 'quick-guide') && (
        <div className="space-y-8">
          
          {/* Main Visual Poster Container Styled in Route 420 Blue & Yellow */}
          <div className="bg-white rounded-3xl border-4 border-blue-950 shadow-xl overflow-hidden">
            
            {/* Top Brand Banner */}
            <div className="bg-gradient-to-b from-slate-50 to-sky-50/50 p-6 sm:p-8 border-b-4 border-yellow-400">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                
                {/* Logo & Headline */}
                <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                  <img 
                    src="/assets/aistudio/part420blueyellow_2389d16a.jpg" 
                    alt="PA Route 420 Keystone Logo" 
                    className="h-24 sm:h-28 w-auto object-contain drop-shadow-md rounded-md bg-white p-1 border-2 border-blue-950"
                  />
                  <div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-blue-950">
                      Medical Cannabis
                    </h2>
                    <div className="flex items-center justify-center sm:justify-start gap-3 mt-1">
                      <h3 className="text-2xl sm:text-3xl font-serif font-bold text-teal-800 italic">
                        Dispensary Quick Guide
                      </h3>
                      <Leaf className="w-6 h-6 text-emerald-600 shrink-0" />
                    </div>

                    {/* Sub-navigation tags bar */}
                    <div className="mt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-xs sm:text-sm font-black uppercase tracking-wider text-blue-950">
                      <span>KEY TERMS</span>
                      <span className="text-amber-500 font-bold">•</span>
                      <span>SIMPLE DEFINITIONS</span>
                      <span className="text-amber-500 font-bold">•</span>
                      <span>SHOP SMART</span>
                    </div>
                  </div>
                </div>

                {/* Catchphrase Pill Banner */}
                <div className="w-full md:w-auto flex justify-center">
                  <div className="bg-yellow-400 text-blue-950 px-8 py-3 rounded-full font-serif font-black text-base sm:text-xl italic shadow-md border-2 border-yellow-500 text-center tracking-wide">
                    Know more. Feel more confident.
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              
              {/* SECTION: MY NOTES */}
              <section className="bg-sky-50/70 border-2 border-sky-300 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sky-200 pb-3">
                  <div className="flex items-center gap-2 text-sky-950 font-black uppercase tracking-wider text-sm sm:text-base">
                    <div className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center">
                      <PenLine className="w-4 h-4" />
                    </div>
                    <span>MY NOTES</span>
                  </div>

                  {/* Interactive Date */}
                  <div className="flex items-center gap-2 text-xs font-bold text-sky-900">
                    <span>Date:</span>
                    <input 
                      type="date"
                      value={notesDate}
                      onChange={(e) => setNotesDate(e.target.value)}
                      className="bg-white border border-sky-300 rounded-lg px-2 py-1 text-xs text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Goal Notes */}
                  <div className="space-y-2">
                    <label className="text-xs font-black text-sky-950 uppercase tracking-wide flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-yellow-500" />
                      <span>What symptoms or wellness goal am I discussing?</span>
                    </label>
                    <textarea 
                      rows={3}
                      value={symptomNotes}
                      onChange={(e) => setSymptomNotes(e.target.value)}
                      placeholder="e.g., Nighttime insomnia, lower back stiffness after work, anxiety relief without day brain fog..."
                      className="w-full bg-white border border-sky-200 rounded-xl p-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 leading-relaxed shadow-2xs"
                    />
                  </div>

                  {/* Other questions */}
                  <div className="space-y-2">
                    <label className="text-xs font-black text-sky-950 uppercase tracking-wide flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-blue-900" />
                      <span>Other notes / questions:</span>
                    </label>
                    <textarea 
                      rows={3}
                      value={otherNotes}
                      onChange={(e) => setOtherNotes(e.target.value)}
                      placeholder="e.g., Ask pharmacist about interaction with my morning blood pressure pill, ask for live resin vape carts..."
                      className="w-full bg-white border border-sky-200 rounded-xl p-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-900 leading-relaxed shadow-2xs"
                    />
                  </div>
                </div>
              </section>

              {/* TWO COLUMN MID SECTION: QUESTIONS TO ASK & IMPORTANT REMINDERS */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Left Card: QUESTIONS TO ASK BEFORE YOU BUY */}
                <div className="bg-amber-50/70 border-2 border-amber-300 rounded-2xl p-5 sm:p-6 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-amber-950 font-black uppercase tracking-wider text-sm sm:text-base border-b border-amber-200 pb-2">
                      <div className="w-8 h-8 rounded-full bg-yellow-400 text-blue-950 flex items-center justify-center font-bold">
                        <CheckSquare className="w-4 h-4" />
                      </div>
                      <div>
                        <h3>QUESTIONS TO ASK BEFORE YOU BUY</h3>
                        <p className="text-[11px] font-semibold text-amber-800 lowercase first-letter:uppercase">
                          A few simple questions can help you find the right product.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 pt-1">
                      {quickQuestions.map((q, i) => {
                        const isChecked = checkedQuickQuestions[q];
                        return (
                          <div
                            key={i}
                            onClick={() => toggleQuickQuestion(q)}
                            className="flex items-start gap-3 p-2.5 rounded-xl bg-white border border-amber-200 hover:border-amber-400 transition-colors cursor-pointer shadow-2xs"
                          >
                            <span className="shrink-0 mt-0.5">
                              {isChecked ? (
                                <CheckSquare className="w-4 h-4 text-emerald-600 font-bold" />
                              ) : (
                                <Square className="w-4 h-4 text-amber-500" />
                              )}
                            </span>
                            <span className={`text-xs sm:text-sm font-semibold leading-snug ${
                              isChecked ? 'line-through text-slate-400' : 'text-slate-800'
                            }`}>
                              {q}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <p className="text-[11px] text-amber-800/80 italic pt-2">
                    Tip: Tap any question to check it off as you speak with the dispensary pharmacist.
                  </p>
                </div>

                {/* Right Card: IMPORTANT REMINDERS */}
                <div className="bg-blue-50/70 border-2 border-blue-300 rounded-2xl p-5 sm:p-6 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-blue-950 font-black uppercase tracking-wider text-sm sm:text-base border-b border-blue-200 pb-2">
                      <div className="w-8 h-8 rounded-full bg-blue-950 text-yellow-400 flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <h3>IMPORTANT REMINDERS</h3>
                        <p className="text-[11px] font-semibold text-blue-800 lowercase first-letter:uppercase">
                          Guiding principles for safe, effective patient wellness.
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 pt-1 text-xs sm:text-sm text-slate-800 font-medium">
                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-blue-900 shrink-0 mt-0.5 font-black" />
                        <p>
                          <strong>More THC doesn't always mean better relief</strong> (it can increase unwanted effects).
                        </p>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-blue-900 shrink-0 mt-0.5 font-black" />
                        <p>
                          <strong>A terpene profile isn't a prescription</strong> (two products can affect you differently).
                        </p>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-blue-900 shrink-0 mt-0.5 font-black" />
                        <p>
                          <strong className="text-blue-950">Start low and go slow</strong> (especially with new products).
                        </p>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-blue-900 shrink-0 mt-0.5 font-black" />
                        <p>
                          <strong className="text-blue-950">Keep safety first</strong> (don't drive or operate machinery while impaired, and store products away from children and pets).
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Yellow Banner Callout: Slow and Low */}
                  <div className="bg-yellow-400 text-blue-950 p-3.5 rounded-xl font-black text-center shadow-xs">
                    <span className="font-serif italic text-base sm:text-lg block">
                      Slow and Low
                    </span>
                    <span className="text-[11px] uppercase tracking-wider block">
                      — IT'S A JOURNEY, NOT A RACE.
                    </span>
                  </div>
                </div>

              </div>

              {/* TWO COLUMN BOTTOM SECTION: MAIN CANNABINOIDS & MAIN TERPENES */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Left Column: MAIN CANNABINOIDS */}
                <div className="bg-white rounded-2xl border-2 border-slate-300 p-5 sm:p-6 space-y-4">
                  <div className="bg-blue-950 text-white p-3.5 rounded-xl space-y-1">
                    <div className="flex items-center gap-2.5">
                      <svg className="w-6 h-6 text-yellow-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="6" cy="18" r="3" />
                        <circle cx="6" cy="6" r="3" />
                        <circle cx="18" cy="12" r="3" />
                        <line x1="8.5" y1="7.5" x2="15.5" y2="10.5" />
                        <line x1="8.5" y1="16.5" x2="15.5" y2="13.5" />
                        <line x1="6" y1="9" x2="6" y2="15" />
                      </svg>
                      <h3 className="font-serif font-black text-lg sm:text-xl text-yellow-400 uppercase tracking-wide">
                        MAIN CANNABINOIDS
                      </h3>
                    </div>
                    <p className="text-[11px] sm:text-xs text-blue-100 leading-snug">
                      Cannabinoids are natural compounds in cannabis. They interact with your body's endocannabinoid system and may help with things like pain, mood, sleep, and appetite.
                    </p>
                  </div>

                  <div className="space-y-3.5 divide-y divide-slate-100">
                    
                    {/* THC */}
                    <div className="pt-2 flex items-start gap-3">
                      <span className="w-14 sm:w-16 py-1.5 rounded-lg bg-emerald-600 text-white font-black text-xs sm:text-sm text-center shrink-0 shadow-2xs">
                        THC
                      </span>
                      <div className="text-xs space-y-0.5">
                        <strong className="text-slate-900 block font-bold">Tetrahydrocannabinol</strong>
                        <p className="text-slate-600">May cause a "high" and can affect mood, appetite and pain.</p>
                        <p className="text-emerald-800 font-semibold italic text-[11px]">Tip: Higher THC isn't always better.</p>
                      </div>
                    </div>

                    {/* CBD */}
                    <div className="pt-3 flex items-start gap-3">
                      <span className="w-14 sm:w-16 py-1.5 rounded-lg bg-sky-500 text-white font-black text-xs sm:text-sm text-center shrink-0 shadow-2xs">
                        CBD
                      </span>
                      <div className="text-xs space-y-0.5">
                        <strong className="text-slate-900 block font-bold">Cannabidiol</strong>
                        <p className="text-slate-600">Non-intoxicating. May help with inflammation, pain and more.</p>
                        <p className="text-sky-800 font-semibold italic text-[11px]">Tip: Check the amount and be aware it can interact with medications.</p>
                      </div>
                    </div>

                    {/* CBG */}
                    <div className="pt-3 flex items-start gap-3">
                      <span className="w-14 sm:w-16 py-1.5 rounded-lg bg-purple-600 text-white font-black text-xs sm:text-sm text-center shrink-0 shadow-2xs">
                        CBG
                      </span>
                      <div className="text-xs space-y-0.5">
                        <strong className="text-slate-900 block font-bold">Cannabigerol</strong>
                        <p className="text-slate-600">A minor cannabinoid. Being studied for possible benefits.</p>
                        <p className="text-purple-800 font-semibold italic text-[11px]">Tip: Look for it on the label, but don't expect a specific effect.</p>
                      </div>
                    </div>

                    {/* CBN */}
                    <div className="pt-3 flex items-start gap-3">
                      <span className="w-14 sm:w-16 py-1.5 rounded-lg bg-amber-500 text-white font-black text-xs sm:text-sm text-center shrink-0 shadow-2xs">
                        CBN
                      </span>
                      <div className="text-xs space-y-0.5">
                        <strong className="text-slate-900 block font-bold">Cannabinol</strong>
                        <p className="text-slate-600">Forms as THC ages. Often found in sleep products.</p>
                        <p className="text-amber-800 font-semibold italic text-[11px]">Tip: It may help with sleep, but evidence is limited.</p>
                      </div>
                    </div>

                    {/* CBC */}
                    <div className="pt-3 flex items-start gap-3">
                      <span className="w-14 sm:w-16 py-1.5 rounded-lg bg-teal-600 text-white font-black text-xs sm:text-sm text-center shrink-0 shadow-2xs">
                        CBC
                      </span>
                      <div className="text-xs space-y-0.5">
                        <strong className="text-slate-900 block font-bold">Cannabichromene</strong>
                        <p className="text-slate-600">Being studied for pain and inflammation.</p>
                        <p className="text-teal-800 font-semibold italic text-[11px]">Tip: May appear in broader cannabinoid products, but effects are unclear.</p>
                      </div>
                    </div>

                    {/* THCV */}
                    <div className="pt-3 flex items-start gap-3">
                      <span className="w-14 sm:w-16 py-1.5 rounded-lg bg-rose-500 text-white font-black text-xs sm:text-sm text-center shrink-0 shadow-2xs">
                        THCV
                      </span>
                      <div className="text-xs space-y-0.5">
                        <strong className="text-slate-900 block font-bold">Tetrahydrocannabivarin</strong>
                        <p className="text-slate-600">Related to THC. Effects depend on dose and formulation.</p>
                        <p className="text-rose-800 font-semibold italic text-[11px]">Tip: Don't assume it will suppress appetite or give a specific energy boost.</p>
                      </div>
                    </div>

                    {/* THCA */}
                    <div className="pt-3 flex items-start gap-3">
                      <span className="w-14 sm:w-16 py-1.5 rounded-lg bg-blue-900 text-white font-black text-xs sm:text-sm text-center shrink-0 shadow-2xs">
                        THCA
                      </span>
                      <div className="text-xs space-y-0.5">
                        <strong className="text-slate-900 block font-bold">Tetrahydrocannabinolic Acid</strong>
                        <p className="text-slate-600">The raw form of THC. Converts to THC with heat.</p>
                        <p className="text-blue-800 font-semibold italic text-[11px]">Tip: Check if the label lists THCA, THC or total THC.</p>
                      </div>
                    </div>

                    {/* CBDA */}
                    <div className="pt-3 flex items-start gap-3">
                      <span className="w-14 sm:w-16 py-1.5 rounded-lg bg-indigo-950 text-white font-black text-xs sm:text-sm text-center shrink-0 shadow-2xs">
                        CBDA
                      </span>
                      <div className="text-xs space-y-0.5">
                        <strong className="text-slate-900 block font-bold">Cannabidiolic Acid</strong>
                        <p className="text-slate-600">The raw form of CBD. Converts to CBD with heat.</p>
                        <p className="text-indigo-800 font-semibold italic text-[11px]">Tip: May be listed on the label, even if not on the front panel.</p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Right Column: MAIN TERPENES */}
                <div className="bg-white rounded-2xl border-2 border-slate-300 p-5 sm:p-6 space-y-4">
                  <div className="bg-blue-950 text-white p-3.5 rounded-xl space-y-1">
                    <div className="flex items-center gap-2.5">
                      <Leaf className="w-6 h-6 text-yellow-400 shrink-0" />
                      <h3 className="font-serif font-black text-lg sm:text-xl text-yellow-400 uppercase tracking-wide">
                        MAIN TERPENES
                      </h3>
                    </div>
                    <p className="text-[11px] sm:text-xs text-blue-100 leading-snug">
                      Terpenes are aromatic compounds that give cannabis its smell and flavor. They may influence how a product feels, but their effects are not fully proven.
                    </p>
                  </div>

                  <div className="space-y-3.5 divide-y divide-slate-100">
                    
                    {/* 1. Myrcene */}
                    <div className="pt-2 flex items-start justify-between gap-3 text-xs">
                      <div className="flex items-start gap-3">
                        <span className="text-xl shrink-0 p-1 bg-emerald-50 rounded-lg border border-emerald-200">🌿</span>
                        <div className="space-y-0.5">
                          <strong className="text-blue-950 block font-bold text-sm">1. Myrcene</strong>
                          <p className="text-slate-700 font-medium">Earthy, musky, herbal</p>
                          <p className="text-slate-500 italic text-[11px]">Also found in: hops, thyme, mangoes</p>
                        </div>
                      </div>
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-right max-w-[150px] shrink-0">
                        May be associated with relaxation, but it's not guaranteed.
                      </span>
                    </div>

                    {/* 2. Limonene */}
                    <div className="pt-3 flex items-start justify-between gap-3 text-xs">
                      <div className="flex items-start gap-3">
                        <span className="text-xl shrink-0 p-1 bg-yellow-50 rounded-lg border border-yellow-200">🍋</span>
                        <div className="space-y-0.5">
                          <strong className="text-blue-950 block font-bold text-sm">2. Limonene</strong>
                          <p className="text-slate-700 font-medium">Citrus, lemon, orange</p>
                          <p className="text-slate-500 italic text-[11px]">Also found in: citrus peels</p>
                        </div>
                      </div>
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-right max-w-[150px] shrink-0">
                        May be linked to uplifted mood, but it's not guaranteed.
                      </span>
                    </div>

                    {/* 3. Pinene */}
                    <div className="pt-3 flex items-start justify-between gap-3 text-xs">
                      <div className="flex items-start gap-3">
                        <span className="text-xl shrink-0 p-1 bg-green-50 rounded-lg border border-green-200">🌲</span>
                        <div className="space-y-0.5">
                          <strong className="text-blue-950 block font-bold text-sm">3. Pinene</strong>
                          <p className="text-slate-700 font-medium">Pine, fresh forest</p>
                          <p className="text-slate-500 italic text-[11px]">Also found in: pine needles, rosemary</p>
                        </div>
                      </div>
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-right max-w-[150px] shrink-0">
                        May be associated with focus, but it's not guaranteed.
                      </span>
                    </div>

                    {/* 4. Linalool */}
                    <div className="pt-3 flex items-start justify-between gap-3 text-xs">
                      <div className="flex items-start gap-3">
                        <span className="text-xl shrink-0 p-1 bg-purple-50 rounded-lg border border-purple-200">🪻</span>
                        <div className="space-y-0.5">
                          <strong className="text-blue-950 block font-bold text-sm">4. Linalool</strong>
                          <p className="text-slate-700 font-medium">Floral, lavender</p>
                          <p className="text-slate-500 italic text-[11px]">Also found in: lavender, coriander</p>
                        </div>
                      </div>
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-right max-w-[150px] shrink-0">
                        May be linked to calm and sleep, but it's not guaranteed.
                      </span>
                    </div>

                    {/* 5. Beta-caryophyllene */}
                    <div className="pt-3 flex items-start justify-between gap-3 text-xs">
                      <div className="flex items-start gap-3">
                        <span className="text-xl shrink-0 p-1 bg-amber-50 rounded-lg border border-amber-200">🌰</span>
                        <div className="space-y-0.5">
                          <strong className="text-blue-950 block font-bold text-sm">5. Beta-caryophyllene</strong>
                          <p className="text-slate-700 font-medium">Peppery, spicy, woody</p>
                          <p className="text-slate-500 italic text-[11px]">Also found in: black pepper, cloves</p>
                        </div>
                      </div>
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-right max-w-[150px] shrink-0">
                        May interact with CB2 receptors, but benefits are still under study.
                      </span>
                    </div>

                    {/* 6. Humulene */}
                    <div className="pt-3 flex items-start justify-between gap-3 text-xs">
                      <div className="flex items-start gap-3">
                        <span className="text-xl shrink-0 p-1 bg-lime-50 rounded-lg border border-lime-200">🌱</span>
                        <div className="space-y-0.5">
                          <strong className="text-blue-950 block font-bold text-sm">6. Humulene</strong>
                          <p className="text-slate-700 font-medium">Woody, earthy, hoppy</p>
                          <p className="text-slate-500 italic text-[11px]">Also found in: hops, sage</p>
                        </div>
                      </div>
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-right max-w-[150px] shrink-0">
                        May be anti-inflammatory, but specific benefits are uncertain.
                      </span>
                    </div>

                    {/* 7. Terpinolene */}
                    <div className="pt-3 flex items-start justify-between gap-3 text-xs">
                      <div className="flex items-start gap-3">
                        <span className="text-xl shrink-0 p-1 bg-emerald-50 rounded-lg border border-emerald-200">🍃</span>
                        <div className="space-y-0.5">
                          <strong className="text-blue-950 block font-bold text-sm">7. Terpinolene</strong>
                          <p className="text-slate-700 font-medium">Herbal, piney, slightly sweet</p>
                          <p className="text-slate-500 italic text-[11px]">Also found in: some herbs, plants</p>
                        </div>
                      </div>
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-right max-w-[150px] shrink-0">
                        May be energizing, but it's not predictable.
                      </span>
                    </div>

                    {/* 8. Eucalyptol */}
                    <div className="pt-3 flex items-start justify-between gap-3 text-xs">
                      <div className="flex items-start gap-3">
                        <span className="text-xl shrink-0 p-1 bg-teal-50 rounded-lg border border-teal-200">🌿</span>
                        <div className="space-y-0.5">
                          <strong className="text-blue-950 block font-bold text-sm">8. Eucalyptol</strong>
                          <p className="text-slate-700 font-medium">Minty, eucalyptus</p>
                          <p className="text-slate-500 italic text-[11px]">Also found in: eucalyptus, rosemary</p>
                        </div>
                      </div>
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold text-right max-w-[150px] shrink-0">
                        Adds to aroma, but doesn't guarantee medical benefits.
                      </span>
                    </div>

                  </div>
                </div>

              </div>

              {/* Poster Footer Ribbon */}
              <div className="pt-6 border-t-2 border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-black uppercase tracking-wider text-blue-950">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <span>PA ROUTE 420 • YOUR WELLNESS. YOUR JOURNEY.</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrint}
                    className="text-blue-900 hover:text-blue-700 underline cursor-pointer print:hidden"
                  >
                    Print This Quick Guide
                  </button>
                  <a
                    href="/assets/aistudio/image_60a2f0dc.png"
                    download="PA_Route420_Dispensary_Quick_Guide.png"
                    className="text-blue-900 hover:text-blue-700 underline cursor-pointer print:hidden"
                  >
                    Save Poster Image
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: HIGH-RESOLUTION INFOGRAPHIC POSTER */}
      {(activeView === 'poster') && (
        <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 text-center">
          <div className="max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-blue-950">
              Official Medical Cannabis Dispensary Quick Guide Poster
            </h2>
            <p className="text-sm text-slate-600">
              High-resolution vertical infographic designed for Pennsylvania medical cannabis patients. Perfect for saving to your phone or printing on standard letter paper.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <a
                href="/assets/aistudio/image_60a2f0dc.png"
                download="PA_Route420_Dispensary_Quick_Guide.png"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold text-xs sm:text-sm shadow-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download High-Res Graphic (2.2 MB)</span>
              </a>
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-yellow-400" />
                <span>Print Document</span>
              </button>
            </div>
          </div>

          {/* Graphic Preview */}
          <div className="flex justify-center pt-4">
            <div className="max-w-2xl rounded-2xl overflow-hidden border-4 border-slate-300 shadow-2xl bg-slate-100 group relative">
              <img 
                src="/assets/aistudio/image_60a2f0dc.png" 
                alt="PA Route 420 Medical Cannabis Dispensary Quick Guide Official Infographic"
                className="w-full h-auto object-contain cursor-zoom-in"
                onClick={() => setShowPosterModal(true)}
              />
              <div 
                onClick={() => setShowPosterModal(true)}
                className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
              >
                <span className="bg-blue-950 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2">
                  <Eye className="w-4 h-4 text-yellow-400" />
                  <span>Click to view full screen</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: PERSONAL PRODUCT TRIAL & OBSERVATION JOURNAL */}
      {(activeView === 'trial-log' || activeView === 'quick-guide') && (
        <section className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                Personal Health Log
              </span>
              <h2 className="text-2xl font-serif font-black text-blue-950">
                Product Trial & Observation Journal
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Record each product, dose, onset speed, and therapeutic relief rating. Remember: <em className="text-blue-950 font-semibold">Slow and Low.</em>
              </p>
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold text-xs sm:text-sm shadow-xs transition-colors self-start sm:self-auto cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Log New Trial</span>
            </button>
          </div>

          {/* Saved Log Entries */}
          <div className="space-y-4">
            {logs.map((log) => (
              <div
                key={log.id}
                className="p-5 rounded-2xl bg-slate-50 border-2 border-slate-200 hover:border-blue-400 transition-colors space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{log.brand}</span>
                    <h3 className="text-base font-serif font-bold text-slate-900">{log.productName}</h3>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {log.date}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-yellow-100 text-blue-950 border border-yellow-300 font-bold">
                      Relief: {log.reliefRating}/10
                    </span>
                    <button
                      onClick={() => handleDeleteEntry(log.id)}
                      className="text-slate-400 hover:text-rose-600 print:hidden cursor-pointer"
                      title="Delete log"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Dose Taken</span>
                    <span className="font-semibold text-slate-800">{log.doseTaken}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Onset Time</span>
                    <span className="font-semibold text-slate-800">{log.onsetMinutes} mins</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Dispensary</span>
                    <span className="font-semibold text-slate-800">{log.dispensary || 'PA Dispensary'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-bold">Would Buy Again?</span>
                    <span className="font-bold text-blue-900">
                      {log.wouldBuyAgain ? '✓ Yes, recommended' : '✕ No, try alternate profile'}
                    </span>
                  </div>
                </div>

                <div className="text-xs space-y-1 pt-1 border-t border-slate-200">
                  <p className="text-slate-700">
                    <strong className="text-slate-900 font-bold">Symptom Treated:</strong> {log.primarySymptom}
                  </p>
                  {log.notes && (
                    <p className="text-slate-600">
                      <strong className="text-slate-900 font-bold">Personal Observations:</strong> {log.notes}
                    </p>
                  )}
                  {log.unwantedEffects && log.unwantedEffects !== 'None' && (
                    <p className="text-amber-800 font-medium">
                      <strong>Unwanted Effects:</strong> {log.unwantedEffects}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {logs.length === 0 && (
              <div className="text-center py-8 text-slate-400 text-xs font-medium bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                No entries logged yet. Click "Log New Trial" above or choose a product from the Dispensary Locator to begin!
              </div>
            )}
          </div>
        </section>
      )}

      {/* Modal: Add Trial Entry */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-slate-200 max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-serif font-black text-blue-950">Log Medical Cannabis Trial</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEntry} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Product Name & Cultivar</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Harlequin 1:1, Bio Jesus, African Thai"
                  value={newEntry.productName}
                  onChange={(e) => setNewEntry({ ...newEntry, productName: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Brand / Grower</label>
                  <input
                    type="text"
                    placeholder="e.g. Cresco, Rythm, Prime"
                    value={newEntry.brand}
                    onChange={(e) => setNewEntry({ ...newEntry, brand: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Format</label>
                  <select
                    value={newEntry.category}
                    onChange={(e) => setNewEntry({ ...newEntry, category: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none bg-white"
                  >
                    <option value="flower">Vaporized Flower</option>
                    <option value="vapes">Vape Cartridge</option>
                    <option value="tinctures">Sublingual Tincture</option>
                    <option value="pouches">Sublingual Pouch / Troche</option>
                    <option value="ingestibles">Capsule / Ingestible</option>
                    <option value="topicals">Topical / Lotion</option>
                    <option value="concentrates">Concentrate / Extract</option>
                    <option value="suppositories">Suppository (Rectal/Vaginal)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Dose Taken</label>
                  <input
                    type="text"
                    placeholder="e.g. 1 puff, 0.25ml, 5mg"
                    value={newEntry.doseTaken}
                    onChange={(e) => setNewEntry({ ...newEntry, doseTaken: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Onset Minutes</label>
                  <input
                    type="number"
                    value={newEntry.onsetMinutes}
                    onChange={(e) => setNewEntry({ ...newEntry, onsetMinutes: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Relief Rating (1-10)</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={newEntry.reliefRating}
                    onChange={(e) => setNewEntry({ ...newEntry, reliefRating: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Dispensary</label>
                  <input
                    type="text"
                    placeholder="e.g. Sunnyside Pittsburgh"
                    value={newEntry.dispensary}
                    onChange={(e) => setNewEntry({ ...newEntry, dispensary: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Target Symptom</label>
                <input
                  type="text"
                  placeholder="e.g. Chronic back ache, sleep latency, anxiety"
                  value={newEntry.primarySymptom}
                  onChange={(e) => setNewEntry({ ...newEntry, primarySymptom: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Personal Notes & Terpene Observations</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Pleasantly relaxing without couchlock; pine and citrus flavor."
                  value={newEntry.notes}
                  onChange={(e) => setNewEntry({ ...newEntry, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="wouldBuy"
                  checked={newEntry.wouldBuyAgain}
                  onChange={(e) => setNewEntry({ ...newEntry, wouldBuyAgain: e.target.checked })}
                  className="rounded text-blue-900 focus:ring-blue-900"
                />
                <label htmlFor="wouldBuy" className="font-semibold text-slate-700 cursor-pointer">
                  Would buy this product again (mark as recommended)
                </label>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold transition-colors cursor-pointer"
                >
                  Save to My Health Log
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Fullscreen Poster Preview */}
      {showPosterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-2xl border-2 border-slate-300">
            <div className="p-4 bg-blue-950 text-white flex items-center justify-between">
              <span className="font-serif font-bold text-sm sm:text-base text-yellow-300">
                Medical Cannabis Dispensary Quick Guide
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="/assets/aistudio/image_60a2f0dc.png"
                  download="PA_Route420_Dispensary_Quick_Guide.png"
                  className="text-xs bg-yellow-400 text-blue-950 font-bold px-3 py-1.5 rounded-lg hover:bg-yellow-300"
                >
                  Download File
                </a>
                <button
                  onClick={() => setShowPosterModal(false)}
                  className="text-white hover:text-yellow-400 cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto p-4 flex justify-center bg-slate-100">
              <img 
                src="/assets/aistudio/image_60a2f0dc.png" 
                alt="PA Route 420 Medical Cannabis Dispensary Quick Guide Infographic"
                className="max-w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
