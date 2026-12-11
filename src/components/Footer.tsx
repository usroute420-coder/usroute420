import React from 'react';
import { 
  ShieldCheck, 
  ExternalLink, 
  Compass, 
  Table, 
  LifeBuoy, 
  Scale, 
  Globe2, 
  AlertTriangle,
  FileText
} from 'lucide-react';

interface FooterProps {
  openCalmingModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  openCalmingModal 
}) => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t-4 border-red-600 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          
          {/* Brand & Purpose */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/aistudio/usrt420rwb_bb8681e1.jpg" 
                alt="US Route 420 Logo" 
                className="h-14 w-auto object-contain rounded-xs drop-shadow-sm"
              />
              <div>
                <span className="font-serif text-lg font-black text-white tracking-tight block">
                  US ROUTE 420
                </span>
                <span className="text-[10px] uppercase font-bold text-red-500">usroute420.com</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              US Route 420 (usroute420.com) is the official national landing page for state cannabis regulations. Launch each state's dedicated Route 420 site and inspect statutory possession limits, reciprocity, and legal delivery formats across all 50 states and Washington D.C.
            </p>

            <div className="pt-1 flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-red-500 shrink-0" />
              <span>Independent, objective public regulatory guide.</span>
            </div>
          </div>

          {/* National Directory Links */}
          <div className="space-y-2 text-xs">
            <span className="text-red-500 font-bold uppercase tracking-wider block mb-2">
              National Navigation
            </span>
            <ul className="space-y-2 font-medium">
              <li>
                <a href="#us-cannabis-map" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-red-500" />
                  <span>Interactive US Map</span>
                </a>
              </li>
              <li>
                <a href="#state-laws-comparison" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Table className="w-3.5 h-3.5 text-blue-400" />
                  <span>State Laws Comparison Matrix</span>
                </a>
              </li>
              <li>
                <a href="#state-directory" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>50 State Personal Sites</span>
                </a>
              </li>
              <li>
                <a href="#federal-laws" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-slate-400" />
                  <span>Federal Interstate Travel Rules</span>
                </a>
              </li>
              <li>
                <button 
                  onClick={openCalmingModal} 
                  className="hover:text-white transition-colors cursor-pointer text-left flex items-center gap-1.5 text-yellow-400 font-semibold"
                >
                  <LifeBuoy className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Feeling Overwhelmed? Calming Tips</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Interstate Compliance */}
          <div className="space-y-2 text-xs">
            <span className="text-red-500 font-bold uppercase tracking-wider block mb-2">
              Statutory Realities
            </span>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-start gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                <span><strong>No Interstate Transport:</strong> Moving cannabis across state lines remains a federal crime.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <Scale className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span><strong>State Law Primacy:</strong> Each jurisdiction independently sets possession caps, delivery formats, and tax rules.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <span><strong>Reciprocity Varies:</strong> Out-of-state patients must verify recognition before traveling.</span>
              </li>
            </ul>
          </div>

          {/* Federal Disclaimers & Emergency */}
          <div className="space-y-2 text-xs">
            <span className="text-red-500 font-bold uppercase tracking-wider block mb-2">
              Patient Notice
            </span>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Medical cannabis decisions should always be made in consultation with a qualified physician. Never operate vehicles or heavy machinery under the influence. Keep all products locked in child-resistant containers out of reach of minors.
            </p>
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300">
              <span className="text-red-400 font-bold block mb-0.5">Poison Help Emergency:</span>
              <span>1-800-222-1222 (National 24/7 Hotline)</span>
            </div>
          </div>

        </div>

        {/* Bottom Legal Notice */}
        <div className="pt-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <p>© 2026 US Route 420 (usroute420.com). All rights reserved. Launching State Personal Sites nationwide.</p>
            <p className="text-[11px] text-slate-500 mt-1 font-mono">{__APP_VERSION__}</p>
          </div>
          <p className="text-[11px] max-w-xl text-slate-400">
            Cannabis is a Schedule I controlled substance under federal law (21 U.S.C. § 812). Information provided on US Route 420 is for educational purposes only and does not constitute legal or medical counsel.
          </p>
        </div>

      </div>
    </footer>
  );
};
