import React, { useState } from 'react';
import { 
  Sparkles, 
  FileText, 
  ShoppingBag, 
  ExternalLink, 
  ArrowRight, 
  HeartHandshake, 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  HelpCircle,
  Compass,
  FileCheck,
  ChevronRight,
  Printer,
  Download,
  X,
  Eye,
  ZoomIn
} from 'lucide-react';

interface HomeSectionProps {
  setActiveTab: (tab: string) => void;
  openPrintModal?: () => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({ setActiveTab }) => {
  const [showImageModal, setShowImageModal] = useState(false);

  const handlePrintImage = () => {
    // Hidden iframe printing to avoid popup blockers in iframe and isolate image printing
    const existingIframe = document.getElementById('pa420-print-frame');
    if (existingIframe) {
      existingIframe.remove();
    }

    const iframe = document.createElement('iframe');
    iframe.id = 'pa420-print-frame';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.style.visibility = 'hidden';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>PA Route 420 - Medical Cannabis Dispensary Quick Guide</title>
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
            <img src="/assets/aistudio/image_60a2f0dc.png" alt="Medical Cannabis Dispensary Quick Guide" />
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
  return (
    <div className="space-y-10 pb-12">
      {/* FRONT & CENTER: Pennsylvania Blue & Yellow Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-950 via-blue-900 to-slate-900 text-white pt-12 pb-14 px-4 sm:px-6 lg:px-8 shadow-xl border-b-4 border-yellow-400">
        
        {/* Subtle decorative background keystone aura */}
        <div className="absolute inset-0 pointer-events-none opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-300 via-transparent to-transparent" />

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono text-yellow-300">
            v1.0.2 · Dec 11, 2026
          </div>
          
          {/* Official PA Keystone Emblem */}
          <div className="flex justify-center">
            <div className="p-2 rounded-2xl bg-white/10 backdrop-blur-xs border border-white/20 shadow-2xl inline-block hover:scale-105 transition-transform duration-300">
              <img 
                src="/assets/aistudio/part420blueyellow_2389d16a.jpg" 
                alt="PA Route 420 Official Keystone Logo" 
                className="w-28 sm:w-36 h-auto object-contain drop-shadow-lg rounded-sm"
              />
            </div>
          </div>

          {/* PA Keystone Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400 text-blue-950 font-black text-xs uppercase tracking-wider shadow-sm">
            <span className="w-2 h-2 rounded-full bg-blue-900 animate-pulse" />
            <span>PENNSYLVANIA ROUTE 420 • OFFICIAL PATIENT RESOURCE</span>
          </div>

          {/* Front and Center Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-extrabold text-white tracking-tight leading-tight">
              Welcome <span className="text-yellow-400">New and Existing Patients</span>
            </h1>
            <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto font-normal leading-relaxed">
              Learn about medical cannabis at your own pace, with real-world guidance from people who understand the industry.
            </p>
            <p className="text-base sm:text-lg text-yellow-300 font-medium">
              New to medical cannabis? Returning after a past experience? You’re in the right place.
            </p>
          </div>

          {/* Primary Action Buttons (Clear, High-Contrast) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('new-patients')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold text-base transition-all duration-200 shadow-lg hover:shadow-yellow-400/30 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Start with the Basics</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => setShowImageModal(true)}
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-base transition-colors border border-white/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              <FileText className="w-5 h-5 text-yellow-300" />
              <span>Dispensary Quick Guide & Cheat Sheet</span>
            </button>

            <a
              href="https://www.pa.gov/agencies/health/programs/medical-marijuana.html?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-4 rounded-xl bg-blue-900/80 hover:bg-blue-800 text-blue-200 hover:text-white font-medium text-sm transition-colors border border-blue-700/60 flex items-center justify-center gap-1.5"
            >
              <span>PA State Portal</span>
              <ExternalLink className="w-4 h-4 text-yellow-400" />
            </a>
          </div>

          {/* Trust points */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-blue-200 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-yellow-400" />
              Free to use
            </span>
            <span className="hidden sm:inline text-blue-500">•</span>
            <span className="flex items-center gap-1.5">
              <HeartHandshake className="w-4 h-4 text-yellow-400" />
              People-focused guidance
            </span>
            <span className="hidden sm:inline text-blue-500">•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-yellow-400" />
              Pennsylvania resources
            </span>
            <span className="hidden sm:inline text-blue-500">•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-yellow-400" />
              100% Private (No Tracking)
            </span>
          </div>

        </div>
      </section>

      {/* SHORT, LARGE CLICKABLE SECTIONS: Explore Only When You Want It */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
            Choose What You Want to Explore
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Tap any section below to learn at your own pace. Never overwhelmed, always informed.
          </p>
        </div>

        {/* 6 Large Tactile Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Card 1: Start Here & Slow and Low */}
          <div
            onClick={() => setActiveTab('new-patients')}
            className="group bg-white rounded-2xl border-2 border-slate-200 hover:border-blue-600 hover:shadow-xl transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between cursor-pointer relative overflow-hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-xs">
                  <Sparkles className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-yellow-100 text-yellow-900 border border-yellow-200">
                  Step 1 • Basics
                </span>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                  New Patients: Dosing & The Basics
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1.5 leading-relaxed">
                  Learn the Golden Rule (<strong className="text-blue-950 font-semibold">Slow and Low</strong>), explore the 24 official PA qualifying conditions, and compare delivery methods.
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>"Slow and Low" dosing principles</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>PA Qualifying conditions finder</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>Vaporizer, tincture, & capsule guide</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 flex items-center justify-between text-xs font-bold text-blue-700 group-hover:text-blue-900">
              <span className="underline underline-offset-4">Explore New Patient Guide</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Visiting a Dispensary */}
          <div
            onClick={() => setActiveTab('first-visit')}
            className="group bg-white rounded-2xl border-2 border-slate-200 hover:border-blue-600 hover:shadow-xl transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between cursor-pointer relative overflow-hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-xs">
                  <MapPin className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-100 text-blue-900">
                  What to Expect
                </span>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                  Visiting a Dispensary: 6 Steps
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1.5 leading-relaxed">
                  Know exactly what happens before you walk in: check-in ID requirements, security buzzers, checkout verification, and tipping etiquette.
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>What to bring checklist</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>Step-by-step from parking to exit</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>Tipping etiquette advice</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 flex items-center justify-between text-xs font-bold text-blue-700 group-hover:text-blue-900">
              <span className="underline underline-offset-4">Read Dispensary Walkthrough</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: Pennsylvania Dispensary Locator */}
          <div
            onClick={() => setActiveTab('menus')}
            className="group bg-white rounded-2xl border-2 border-slate-200 hover:border-blue-600 hover:shadow-xl transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between cursor-pointer relative overflow-hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-yellow-50 text-yellow-800 flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-blue-950 transition-colors shadow-xs">
                  <MapPin className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-yellow-100 text-yellow-900">
                  Statewide Directory
                </span>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                  Pennsylvania Dispensary Locator
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1.5 leading-relaxed">
                  Find approved medical marijuana dispensaries across Philadelphia, Pittsburgh, Harrisburg, Allentown, Erie, and statewide.
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>Search by city, county, or zip code</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>Filter by on-site clinical pharmacist</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>1-click Google Maps directions & calls</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 flex items-center justify-between text-xs font-bold text-blue-700 group-hover:text-blue-900">
              <span className="underline underline-offset-4">Open Dispensary Locator</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 5: Patient Cheat Sheet & Log */}
          <div
            onClick={() => setActiveTab('cheat-sheet')}
            className="group bg-white rounded-2xl border-2 border-slate-200 hover:border-blue-600 hover:shadow-xl transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between cursor-pointer relative overflow-hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-yellow-50 text-yellow-800 flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-blue-950 transition-colors shadow-xs">
                  <FileText className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-yellow-100 text-yellow-900">
                  Print & PDF Ready
                </span>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                  Dispensary Quick Guide & Patient Cheat Sheet
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1.5 leading-relaxed">
                  Official PA Route 420 Quick Guide: questions to ask, key reminders, cannabinoids, terpenes, interactive notes, and symptom trial journal.
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>Official printable infographic poster</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>Interactive "My Notes" & pre-purchase checklist</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>Personal trial & relief rating tracker (1-10)</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 flex items-center justify-between text-xs font-bold text-blue-700 group-hover:text-blue-900">
              <span className="underline underline-offset-4">Open Quick Guide & Cheat Sheet</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 6: FAQs & Support */}
          <div
            onClick={() => setActiveTab('faq-help')}
            className="group bg-white rounded-2xl border-2 border-slate-200 hover:border-blue-600 hover:shadow-xl transition-all duration-200 p-6 sm:p-7 flex flex-col justify-between cursor-pointer relative overflow-hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-xs">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-100 text-blue-900">
                  Clear Answers
                </span>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-slate-900 group-hover:text-blue-900 transition-colors">
                  Frequently Asked Questions & Help
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1.5 leading-relaxed">
                  Honest, straightforward answers: dispensary vs smoke shop products, alcohol safety comparisons, curbside pickup, and direct educational support.
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>Dispensary vs unregulated hemp</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>Can someone come in with me?</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600 font-bold">✓</span>
                  <span>Ask our team educational questions</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3 flex items-center justify-between text-xs font-bold text-blue-700 group-hover:text-blue-900">
              <span className="underline underline-offset-4">Read FAQs & Reach Out</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>
      </section>

      {/* COMPACT STATE REGISTRATION CALLOUT */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-blue-950 to-slate-950 text-white rounded-2xl p-6 sm:p-7 border-2 border-yellow-400/50 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-yellow-400 font-bold uppercase tracking-wider text-xs">
              Pennsylvania Department of Health
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
              Need a Pennsylvania Medical Marijuana Card?
            </h3>
            <p className="text-blue-200 text-xs sm:text-sm max-w-xl">
              Learn about official requirements and start your registration on the state portal.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://www.pa.gov/agencies/health/programs/medical-marijuana.html?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors shadow-sm"
            >
              <span>Visit Official State Program</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Compact Educational Reminder */}
      <div className="text-center text-xs text-slate-400 max-w-2xl mx-auto px-4 italic">
        Route 420 provides educational information and is not a substitute for advice from your healthcare professional. Follow your clinician's guidance. Keep cannabis away from children and pets.
      </div>

      {/* Modal: High-Res Dispensary Quick Guide & Print Option */}
      {showImageModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setShowImageModal(false)}
        >
          <div 
            className="relative bg-white rounded-2xl sm:rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-2xl border-2 border-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-3.5 sm:p-4 bg-blue-950 text-white flex items-center justify-between gap-3 border-b border-blue-900 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 shrink-0" />
                <div>
                  <h3 className="font-serif font-bold text-sm sm:text-base text-white">
                    Medical Cannabis Dispensary Quick Guide
                  </h3>
                  <p className="text-[11px] text-yellow-300 hidden sm:block">
                    Official Patient Guide & Cheat Sheet • Key Terms & Safe Shopping
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrintImage}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-blue-950 text-xs font-bold transition-colors cursor-pointer shadow-xs"
                  title="Print Quick Guide"
                >
                  <Printer className="w-3.5 h-3.5 text-blue-950" />
                  <span>Print</span>
                </button>

                <a
                  href="/assets/aistudio/image_60a2f0dc.png"
                  download="PA_Route420_Dispensary_Quick_Guide.png"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold transition-colors border border-blue-700"
                  title="Download Image"
                >
                  <Download className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Download</span>
                </a>

                <button
                  type="button"
                  onClick={() => setShowImageModal(false)}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Close preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Image Area */}
            <div className="overflow-y-auto p-4 sm:p-6 flex justify-center bg-slate-100 flex-1">
              <img 
                src="/assets/aistudio/image_60a2f0dc.png" 
                alt="PA Route 420 Medical Cannabis Dispensary Quick Guide"
                className="max-w-full h-auto rounded-xl shadow-lg border border-slate-300 object-contain"
              />
            </div>

            {/* Modal Bottom Bar */}
            <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 text-xs">
              <div className="text-slate-600 text-center sm:text-left">
                <span className="font-semibold text-slate-800">Print or Save:</span> Use the print button to take this guide with you to your dispensary visit.
              </div>
              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                <button
                  type="button"
                  onClick={handlePrintImage}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-yellow-400" />
                  <span>Print Guide</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowImageModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold text-xs transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
