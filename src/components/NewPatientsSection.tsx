import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ExternalLink, 
  ArrowRight, 
  Search, 
  CheckCircle2, 
  HelpCircle, 
  Clock, 
  Layers, 
  FileText, 
  AlertTriangle, 
  ShieldCheck, 
  Sliders, 
  HeartHandshake,
  Compass,
  ChevronDown,
  ChevronUp,
  Info,
  ZoomIn,
  Maximize2,
  X,
  Printer,
  Download
} from 'lucide-react';
import { PA_QUALIFYING_CONDITIONS } from '../data/conditions';
import { DELIVERY_METHODS, TERPENES_GUIDE } from '../data/patientGuide';

interface NewPatientsSectionProps {
  setActiveTab: (tab: string) => void;
}

export const NewPatientsSection: React.FC<NewPatientsSectionProps> = ({ setActiveTab }) => {
  const [conditionSearch, setConditionSearch] = useState('');
  const [selectedConditionCategory, setSelectedConditionCategory] = useState<string>('All');
  const [expandedDeliveryMethod, setExpandedDeliveryMethod] = useState<string | null>(DELIVERY_METHODS[0].method);
  const [selectedTerpene, setSelectedTerpene] = useState<string>(TERPENES_GUIDE[0].name);
  const [isInfographicModalOpen, setIsInfographicModalOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isInfographicModalOpen) {
        setIsInfographicModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isInfographicModalOpen]);

  const handlePrintInfographic = () => {
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Cannabis: Inhaling vs Ingesting Infographic</title>
            <style>
              @page {
                size: portrait;
                margin: 6mm;
              }
              body {
                margin: 0;
                padding: 0;
                display: flex;
                justify-content: center;
                align-items: center;
                background-color: white;
              }
              img {
                max-width: 100%;
                height: auto;
                max-height: 98vh;
                object-fit: contain;
                display: block;
              }
            </style>
          </head>
          <body>
            <img src="/assets/aistudio/inhaling_vs_ingesting_infographic.png" alt="Cannabis: Inhaling vs Ingesting" />
          </body>
        </html>
      `);
      doc.close();

      const img = doc.querySelector('img');
      if (img) {
        img.onload = () => {
          setTimeout(() => {
            iframe.contentWindow?.focus();
            iframe.contentWindow?.print();
            setTimeout(() => {
              iframe.remove();
            }, 1000);
          }, 250);
        };
      } else {
        setTimeout(() => {
          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
          iframe.remove();
        }, 500);
      }
    } else {
      window.print();
    }
  };

  const categories = ['All', ...Array.from(new Set(PA_QUALIFYING_CONDITIONS.map(c => c.category)))];

  const filteredConditions = PA_QUALIFYING_CONDITIONS.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(conditionSearch.toLowerCase()) || 
                          c.description.toLowerCase().includes(conditionSearch.toLowerCase());
    const matchesCategory = selectedConditionCategory === 'All' || c.category === selectedConditionCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      
      {/* 1. Start Here: New Patients Header */}
      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-10 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-200">
          <Sparkles className="w-3.5 h-3.5 text-blue-700" />
          <span>Section 1 • Start Here</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-slate-900 tracking-tight mb-4">
          New to Medical Cannabis? Start Here.
        </h1>

        <div className="prose prose-slate max-w-none text-slate-600 space-y-4 text-base leading-relaxed">
          <p className="text-lg text-slate-900 font-semibold">
            Welcome! We’re here to break down everything you need to know about medical cannabis, one step at a time and at a pace that feels comfortable for you.
          </p>
          <p>
            Whether you’re trying cannabis for the first time or giving it another chance after a previous experience, we’ll help you understand the basics, explore different product types, prepare for a dispensary visit, and learn what questions to ask along the way.
          </p>
          <div className="p-4 rounded-xl bg-blue-50 border-l-4 border-yellow-400 text-blue-950 font-medium text-sm">
            <strong>The best part? Route 420 is free to use and built around real-world industry knowledge.</strong> Our goal is to make information easier to understand so you can feel more confident throughout your journey.
          </div>
        </div>

        {/* What You'll Find Here Grid */}
        <div className="mt-8 pt-8 border-t border-slate-200">
          <h2 className="text-xl font-serif font-bold text-slate-900 mb-4">
            What You’ll Find Here
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 transition-colors">
              <h3 className="font-bold text-blue-950 text-sm mb-1">Getting Started</h3>
              <p className="text-xs text-slate-600">Understand the foundational basics of medical cannabis in Pennsylvania.</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 transition-colors">
              <h3 className="font-bold text-blue-950 text-sm mb-1">Product Education</h3>
              <p className="text-xs text-slate-600">Learn about common product types, onset timelines, and how they differ.</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 transition-colors">
              <h3 className="font-bold text-blue-950 text-sm mb-1">Visiting a Dispensary</h3>
              <p className="text-xs text-slate-600">Know what to expect from locked security doors to checkout before you walk in.</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 transition-colors">
              <h3 className="font-bold text-blue-950 text-sm mb-1">Patient Cheat Sheet</h3>
              <p className="text-xs text-slate-600">Download or log a handy guide to organize your questions and observations.</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 transition-colors">
              <h3 className="font-bold text-blue-950 text-sm mb-1">Frequently Asked Questions</h3>
              <p className="text-xs text-slate-600">Get straightforward, compassionate answers to the most common questions.</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 transition-colors">
              <h3 className="font-bold text-blue-950 text-sm mb-1">Help & Contact</h3>
              <p className="text-xs text-slate-600">Reach out directly when you need additional patient-first guidance.</p>
            </div>
          </div>
        </div>

        {/* Take Your Time Note */}
        <div className="mt-8 p-6 rounded-xl bg-yellow-50 border-2 border-yellow-300">
          <h2 className="text-lg font-serif font-bold text-blue-950 mb-2 flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-yellow-600" />
            <span>Take Your Time</span>
          </h2>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Welcome! Don't worry if it feels like a lot to learn right now. Take it one step at a time. Read a little, take a breather, and jump back in whenever you are ready. We are excited to help you explore your choices!
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('cheat-sheet')}
              className="px-5 py-2.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs transition-colors shadow-sm cursor-pointer"
            >
              Download Patient Cheat Sheet
            </button>
            <button
              onClick={() => setActiveTab('faq-help')}
              className="px-5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 font-bold text-xs transition-colors cursor-pointer"
            >
              Reach Out for Help & Contact
            </button>
          </div>
        </div>

        <div className="mt-4 text-xs text-slate-400 italic">
          *Route 420 provides educational information and is not a substitute for advice from your healthcare professional.*
        </div>
      </section>

      {/* 2. Pennsylvania Medical Marijuana Card & Qualifying Conditions */}
      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-10 shadow-sm space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-100 text-yellow-900 text-xs font-bold uppercase tracking-wider mb-2 border border-yellow-300">
              <span>Section 2 • Official Requirements</span>
            </div>
            <h2 className="text-3xl font-serif font-bold text-slate-900">
              Pennsylvania Medical Marijuana Card
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Need a Pennsylvania Medical Marijuana Card? Learn about the state's registration process and official requirements.
            </p>
          </div>

          <a
            href="https://www.pa.gov/agencies/health/programs/medical-marijuana.html?utm_source=chatgpt.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm shrink-0 transition-colors shadow-sm"
          >
            <span>Visit the PA Medical Marijuana Program</span>
            <ExternalLink className="w-4 h-4 text-yellow-400" />
          </a>
        </div>

        {/* 4 Steps to Get Your Card in PA */}
        <div>
          <h3 className="text-lg font-serif font-bold text-slate-900 mb-4">
            How to Get Certified in Pennsylvania: 4 Clear Steps
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="w-7 h-7 rounded-full bg-blue-900 text-yellow-400 font-bold text-xs flex items-center justify-center mb-2">1</span>
              <h4 className="font-bold text-slate-900 text-sm mb-1">Register Online</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Create a profile on the PA DOH Patient Portal with your valid PA Driver's License or PennDOT ID number. You'll receive a 7-digit Patient ID.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="w-7 h-7 rounded-full bg-blue-900 text-yellow-400 font-bold text-xs flex items-center justify-center mb-2">2</span>
              <h4 className="font-bold text-slate-900 text-sm mb-1">Doctor Consultation</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Schedule a consultation (in-person or approved telehealth) with a certified PA physician to review your qualifying medical condition.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="w-7 h-7 rounded-full bg-blue-900 text-yellow-400 font-bold text-xs flex items-center justify-center mb-2">3</span>
              <h4 className="font-bold text-slate-900 text-sm mb-1">Pay State Fee</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Log back into the PA Portal to pay the $50 annual state card fee. (Eligible for $0 waiver with SNAP, Medicaid, WIC, PACE, or CHIP).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="w-7 h-7 rounded-full bg-blue-900 text-yellow-400 font-bold text-xs flex items-center justify-center mb-2">4</span>
              <h4 className="font-bold text-slate-900 text-sm mb-1">Card Delivery</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                PennDOT prints and mails your card to your registered address. Most arrive within 7 to 21 business days.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Qualifying Conditions Explorer */}
        <div className="pt-6 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-lg font-serif font-bold text-slate-900">
                Official PA Qualifying Conditions (Act 16)
              </h3>
              <p className="text-xs text-slate-600">
                Pennsylvania approves 24 official medical conditions for certification. Search or filter below:
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search conditions..."
                value={conditionSearch}
                onChange={(e) => setConditionSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-blue-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedConditionCategory(cat)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  selectedConditionCategory === cat
                    ? 'bg-blue-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Condition Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-96 overflow-y-auto pr-1">
            {filteredConditions.map((cond) => (
              <div 
                key={cond.id}
                className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-400 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-900 bg-blue-100 px-2 py-0.5 rounded">
                    {cond.category}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">{cond.name}</h4>
                <p className="text-xs text-slate-600 leading-normal">{cond.description}</p>
              </div>
            ))}
            {filteredConditions.length === 0 && (
              <div className="col-span-full text-center py-6 text-slate-500 text-xs">
                No matching conditions found. Talk with an approved PA certifying physician about your specific symptoms.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. The Golden Rule: Slow and Low */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white rounded-2xl p-6 sm:p-10 shadow-lg space-y-6 border-b-4 border-yellow-400">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400 text-blue-950 text-xs font-bold uppercase tracking-wider">
          <span>Section 3 • Essential Foundation</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-serif font-black text-white">
          Slow and Low: Take Your Time
        </h2>

        <div className="space-y-4 text-blue-100 text-sm sm:text-base leading-relaxed">
          <p>
            If there’s one phrase we want you to keep in mind throughout your medical cannabis journey, it’s <strong className="text-yellow-400 font-bold underline decoration-yellow-400 decoration-2 underline-offset-4">Slow and Low.</strong>
          </p>
          <p>
            One of the most common challenges is trying cannabis without fully understanding what to expect. An uncomfortable first experience can leave you feeling discouraged and believing cannabis simply isn’t right for you. With the right information, a cautious approach, and a little patience, you can give yourself the opportunity to learn what works best for you.
          </p>
        </div>

        <div className="pt-6 border-t border-blue-800">
          <h3 className="text-xl font-serif font-bold text-white mb-4">
            What Does “Slow and Low” Mean?
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-blue-900/60 border border-blue-700/60">
              <h4 className="font-bold text-yellow-300 text-sm mb-1">Go at your own pace</h4>
              <p className="text-xs text-blue-100 leading-relaxed">
                You don’t have to try everything at once or understand every product on your first visit. Take one small puff or micro-dose drop and wait.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-blue-900/60 border border-blue-700/60">
              <h4 className="font-bold text-yellow-300 text-sm mb-1">Ask questions</h4>
              <p className="text-xs text-blue-100 leading-relaxed">
                Talk with your healthcare professional about your goals, other medications, and potential risks. Ask dispensary staff to explain product labels and available options.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-blue-900/60 border border-blue-700/60">
              <h4 className="font-bold text-yellow-300 text-sm mb-1">Be patient</h4>
              <p className="text-xs text-blue-100 leading-relaxed">
                Different products can have different onset times and durations. Taking more too soon can increase the risk of unwanted effects like dizziness or anxiety.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-blue-900/60 border border-blue-700/60">
              <h4 className="font-bold text-yellow-300 text-sm mb-1">Buy thoughtfully</h4>
              <p className="text-xs text-blue-100 leading-relaxed">
                Larger purchases may come with better discounts, but saving a few dollars isn't worth ending up with several products you don't like or don't need.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-blue-900/60 border border-blue-700/60 md:col-span-2">
              <h4 className="font-bold text-yellow-300 text-sm mb-1">Keep track of your experience</h4>
              <p className="text-xs text-blue-100 leading-relaxed">
                Use the Route 420 Patient Cheat Sheet to record product details, questions, and observations to discuss with your healthcare professional.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-blue-950 border border-blue-800 text-xs text-blue-200 leading-relaxed">
          <strong className="text-yellow-300">Remember:</strong> Cannabis affects everyone differently. There is no need to rush, and there is no single product or approach that works for everyone.
          <br /><br />
          <em className="text-blue-300">Educational reminder: Follow your clinician's guidance and product instructions. Do not drive or operate machinery while impaired, and keep cannabis securely away from children and pets.</em>
        </div>
      </section>

      {/* Product Education: Delivery Methods Comparison */}
      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-800">
            Education • Formats & Timelines
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">
            Understanding Product Types & Delivery Methods
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            How you take cannabis fundamentally alters how fast it works, how long it lasts, and how your body metabolizes it.
          </p>
        </div>

        {/* Visual Comparison Infographic Card with Click-to-Enlarge Thumbnail */}
        <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 rounded-2xl p-4 sm:p-6 text-white border-2 border-yellow-400 shadow-md flex flex-col md:flex-row items-center gap-6">
          {/* Thumbnail preview button with hover zoom */}
          <button
            type="button"
            onClick={() => setIsInfographicModalOpen(true)}
            className="group relative shrink-0 w-full sm:w-60 md:w-56 aspect-[3/4] rounded-xl overflow-hidden bg-slate-800 border-2 border-yellow-400 shadow-lg cursor-pointer hover:border-yellow-300 transition-all transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-yellow-400/50"
            aria-label="Click to enlarge Cannabis: Inhaling vs Ingesting Infographic"
          >
            <img
              src="/assets/aistudio/inhaling_vs_ingesting_infographic.png"
              alt="Cannabis: Inhaling vs Ingesting Infographic Preview"
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
            {/* Interactive Overlay Badge */}
            <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex flex-col items-center justify-end p-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-400 text-blue-950 font-bold text-xs shadow-md group-hover:bg-yellow-300 transition-colors">
                <ZoomIn className="w-4 h-4 text-blue-950" />
                <span>Click to Enlarge</span>
              </span>
            </div>
          </button>

          {/* Educational summary & action buttons */}
          <div className="space-y-3 flex-1 text-left">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-yellow-400/20 text-yellow-300 text-xs font-bold uppercase tracking-wider border border-yellow-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Visual Educational Infographic</span>
            </div>
            
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
              Cannabis: Inhaling vs. Ingesting
            </h3>
            
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed">
              To lower your risk and understand how your body reacts, see the vital physiological differences between inhalation (lungs directly into bloodstream) and edible ingestion (stomach to liver conversion into potent 11-OH-THC).
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
              <div className="p-2.5 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-100">
                <strong className="block text-emerald-300 font-bold mb-0.5">Inhaling (Vaporizing / Flower)</strong>
                Onset: Seconds to minutes • Peak: 30m • Duration: Up to 6h
              </div>
              <div className="p-2.5 rounded-lg bg-amber-950/80 border border-amber-500/40 text-amber-100">
                <strong className="block text-amber-300 font-bold mb-0.5">Ingesting (Capsules / Edibles)</strong>
                Onset: 30m to 2 hours • Peak: 4h • Duration: Up to 12h
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsInfographicModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold text-xs inline-flex items-center gap-2 transition-all shadow-sm cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-blue-950" />
                <span>Enlarge Infographic</span>
              </button>

              <a
                href="/assets/aistudio/CCSA-Cannabis-Inhaling-Ingesting-Risks-Infographic-2019-en_1_0b5f193a.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs inline-flex items-center gap-2 transition-colors border border-white/20"
              >
                <ExternalLink className="w-4 h-4 text-slate-300" />
                <span>Open Original PDF</span>
              </a>
            </div>
          </div>
        </div>

        {/* Method accordions */}
        <div className="space-y-3">
          {DELIVERY_METHODS.map((method) => {
            const isExpanded = expandedDeliveryMethod === method.method;
            return (
              <div 
                key={method.method}
                className="border-2 border-slate-200 rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setExpandedDeliveryMethod(isExpanded ? null : method.method)}
                  className="w-full p-4 text-left flex items-center justify-between bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                    <span className="font-serif font-bold text-slate-900 text-base">{method.method}</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 font-bold">
                      Onset: {method.onset}
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-yellow-100 text-yellow-900 font-bold">
                      Duration: {method.duration}
                    </span>
                  </div>
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                </button>

                {isExpanded && (
                  <div className="p-5 bg-white space-y-4 border-t border-slate-200 text-xs sm:text-sm">
                    <div className="p-3 rounded-lg bg-blue-50 border border-blue-200 text-blue-950 font-medium text-xs">
                      <strong>Pennsylvania Legal Requirement:</strong> {method.paLegalFormat}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-bold text-blue-900 text-xs uppercase tracking-wider mb-2">Advantages</h4>
                        <ul className="space-y-1 text-slate-600 text-xs">
                          {method.pros.map((p, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="text-blue-600 font-bold">✓</span> {p}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-bold text-amber-900 text-xs uppercase tracking-wider mb-2">Important Considerations</h4>
                        <ul className="space-y-1 text-slate-600 text-xs">
                          {method.cons.map((c, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="text-amber-600 font-bold">!</span> {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 text-xs text-slate-700">
                      <strong>Best suited for:</strong> {method.idealFor}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Terpenes 101 Guide */}
      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-800">
            Education • The Aromatherapy of Cannabis
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">
            Terpenes 101: Why Smell & Taste Matter
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Terpenes are aromatic organic compounds found in cannabis and everyday fruits, herbs, and trees. They guide how cannabinoids interact with your body (the "Entourage Effect").
          </p>
        </div>

        {/* Terpene Selector Tabs */}
        <div className="flex flex-wrap gap-2">
          {TERPENES_GUIDE.map((terp) => (
            <button
              key={terp.name}
              onClick={() => setSelectedTerpene(terp.name)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedTerpene === terp.name
                  ? 'bg-blue-900 text-yellow-300 shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {terp.name}
            </button>
          ))}
        </div>

        {/* Selected Terpene Card */}
        {(() => {
          const terp = TERPENES_GUIDE.find(t => t.name === selectedTerpene) || TERPENES_GUIDE[0];
          return (
            <div className="p-6 rounded-xl bg-slate-50 border-2 border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-slate-900">{terp.name}</h3>
                  <p className="text-xs text-slate-500 font-mono">Pronounced: {terp.pronunciation}</p>
                </div>
                <div className="text-xs px-3 py-1 rounded-full bg-yellow-100 text-yellow-900 font-bold border border-yellow-300 font-mono">
                  Vaporizes at {terp.boilingPoint}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[11px] block mb-1">Aroma Profile</span>
                  <p className="text-slate-900 font-semibold">{terp.dominantAroma}</p>
                </div>

                <div>
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[11px] block mb-1">Found in Nature</span>
                  <p className="text-slate-900 font-semibold">{terp.foundInNature}</p>
                </div>

                <div>
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[11px] block mb-1">Primary Therapeutic Effects</span>
                  <p className="text-slate-800">{terp.primaryBenefits}</p>
                </div>

                <div>
                  <span className="font-bold text-slate-500 uppercase tracking-wider text-[11px] block mb-1">Recommended Symptom Relief</span>
                  <p className="text-blue-900 font-bold">{terp.recommendedFor}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex justify-end">
                <button
                  onClick={() => setActiveTab('terpenes')}
                  className="px-4 py-2 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Explore Full Terpene Education & Vaporizer Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 text-yellow-400" />
                </button>
              </div>
            </div>
          );
        })()}
      </section>

      {/* Next Step Callout */}
      <section className="bg-blue-50 rounded-2xl p-6 sm:p-8 border-2 border-blue-200 text-center space-y-4">
        <h3 className="text-2xl font-serif font-bold text-blue-950">
          Ready to Visit a Pennsylvania Dispensary?
        </h3>
        <p className="text-slate-600 text-sm max-w-xl mx-auto">
          Learn what to expect step-by-step from check-in to checkout, what to bring, and dispensary etiquette.
        </p>
        <div className="flex justify-center gap-3">
          <button
            onClick={() => setActiveTab('first-visit')}
            className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
          >
            <span>Read Dispensary Visit Guide</span>
            <ArrowRight className="w-4 h-4 text-yellow-400" />
          </button>
        </div>
      </section>

      {/* Click-to-Enlarge Infographic Modal */}
      {isInfographicModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setIsInfographicModalOpen(false)}
        >
          <div 
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden border border-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-slate-900 text-white border-b border-slate-800 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-yellow-400 text-blue-950 flex items-center justify-center font-bold">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                    Cannabis: Inhaling vs. Ingesting
                  </h3>
                  <p className="text-[11px] text-slate-300">
                    Canadian Centre on Substance Use and Addiction (CCSA) • Patient Reference
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintInfographic}
                  className="px-3 py-1.5 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
                  title="Print Infographic"
                >
                  <Printer className="w-4 h-4" />
                  <span className="hidden sm:inline">Print</span>
                </button>

                <a
                  href="/assets/aistudio/CCSA-Cannabis-Inhaling-Ingesting-Risks-Infographic-2019-en_1_0b5f193a.pdf"
                  download="CCSA-Cannabis-Inhaling-Ingesting-Infographic.pdf"
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs inline-flex items-center gap-1.5 transition-colors border border-slate-700"
                  title="Download PDF"
                >
                  <Download className="w-4 h-4" />
                  <span className="hidden sm:inline">PDF</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsInfographicModalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer ml-1"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body: Scrollable, crisp full-size image */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-100 flex justify-center items-center">
              <img
                src="/assets/aistudio/inhaling_vs_ingesting_infographic.png"
                alt="Cannabis: Inhaling vs Ingesting Full Infographic"
                className="max-w-full h-auto rounded-lg shadow-lg border border-slate-300 object-contain max-h-[75vh]"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
