import React, { useState } from 'react';
import { 
  Compass, 
  MapPin, 
  Menu as MenuIcon, 
  X, 
  ShieldCheck,
  LifeBuoy,
  Table,
  Globe2,
  Scale,
  ArrowRight
} from 'lucide-react';

interface HeaderProps {
  openCalmingModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  openCalmingModal 
}) => {
  const [sideMenuOpen, setSideMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-slate-200 print:hidden transition-all shadow-xs">
      
      {/* Top Utility Banner: Red, White & Blue Americana */}
      <div className="bg-blue-950 text-white px-4 py-1.5 text-xs font-medium flex flex-wrap items-center justify-between gap-2 border-b border-red-600">
        
        {/* National Portal Identifier */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white uppercase tracking-wider shadow-xs">
            US Route 420 • usroute420.com
          </span>
          <span className="hidden md:inline text-slate-200 text-xs">
            National Cannabis Landing Page · State Personal Sites Network · 50 States & DC
          </span>
        </div>

        {/* Quick Utility Actions */}
        <div className="flex items-center gap-3">
          <a
            href="#state-directory"
            className="inline-flex items-center gap-1.5 text-red-300 hover:text-white text-xs font-semibold underline decoration-dotted underline-offset-2 transition-colors cursor-pointer"
            title="Choose a state to launch its personal Route 420 site"
          >
            <Globe2 className="w-3.5 h-3.5 text-red-400" />
            <span>Launch State Sites</span>
          </a>

          <div className="hidden sm:flex items-center gap-4 border-l border-blue-900 pl-3">
            <button
              onClick={openCalmingModal}
              className="flex items-center gap-1.5 text-yellow-300 hover:text-white transition-colors cursor-pointer text-xs"
              title="Feeling anxious or uncomfortable? Open calming guidance"
            >
              <LifeBuoy className="w-3.5 h-3.5 text-yellow-400" />
              <span className="underline decoration-dotted underline-offset-2 font-medium">Feeling uncomfortable?</span>
            </button>
            
            <div className="flex items-center gap-1 text-[11px] text-blue-300">
              <ShieldCheck className="w-3.5 h-3.5 text-red-400" />
              <span>100% Private</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Brand & Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Identity: US Route 420 Shield */}
          <a 
            href="#"
            className="flex items-center gap-3 text-left group focus:outline-none cursor-pointer py-1"
          >
            <img 
              src="/assets/aistudio/usrt420rwb_bb8681e1.jpg" 
              alt="US Route 420 Official Shield Logo" 
              className="h-14 w-auto object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-200 rounded-sm"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-xl sm:text-2xl font-black tracking-tight text-blue-950">
                  US ROUTE 420
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-extrabold tracking-wider uppercase bg-red-600 text-white border border-red-700 shadow-2xs">
                  50 STATES
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-300">
                  v1.0.1
                </span>
              </div>
              <p className="text-xs text-slate-500 font-semibold tracking-wide uppercase">
                National Cannabis Landing Page • usroute420.com
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-2">
            <a
              href="#us-cannabis-map"
              className="px-3 py-2 rounded-lg text-sm font-bold text-blue-950 hover:bg-slate-100 flex items-center gap-1.5 transition-colors"
            >
              <Compass className="w-4 h-4 text-red-600" />
              <span>Interactive Map</span>
            </a>

            <a
              href="#state-laws-comparison"
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-blue-950 hover:bg-slate-100 flex items-center gap-1.5 transition-colors"
            >
              <Table className="w-4 h-4 text-blue-900" />
              <span>State Comparison Table</span>
            </a>

            <a
              href="#state-directory"
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-blue-950 hover:bg-slate-100 flex items-center gap-1.5 transition-colors"
            >
              <Globe2 className="w-4 h-4 text-slate-500" />
              <span>50 State Sites</span>
            </a>

            <a
              href="#federal-laws"
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-blue-950 hover:bg-slate-100 flex items-center gap-1.5 transition-colors"
            >
              <Scale className="w-4 h-4 text-slate-500" />
              <span>Federal & Travel Rules</span>
            </a>

            <a
              href="#us-cannabis-map"
              className="ml-2 px-4 py-2 rounded-lg text-sm font-bold bg-red-600 hover:bg-red-700 text-white shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Choose Your State</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={openCalmingModal}
              className="p-2 rounded-lg bg-yellow-50 text-blue-950 border border-yellow-300 text-xs font-bold flex items-center gap-1"
              title="Calming tips"
            >
              <LifeBuoy className="w-4 h-4 text-yellow-600" />
            </button>
            <button
              onClick={() => setSideMenuOpen(!sideMenuOpen)}
              className="p-2 rounded-lg text-blue-950 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {sideMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {sideMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 p-4 space-y-4 shadow-xl animate-in slide-in-from-top-2 duration-150">
          <div className="pb-2 border-b border-slate-200 flex items-center justify-between">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              US Route 420 Navigation
            </p>
            <span className="text-[11px] font-semibold text-white bg-red-600 px-2 py-0.5 rounded-md">
              usroute420.com
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="#us-cannabis-map"
              onClick={() => setSideMenuOpen(false)}
              className="p-3.5 rounded-xl bg-red-50 border border-red-200 hover:border-red-600 flex items-center gap-3 text-sm font-bold text-slate-800"
            >
              <Compass className="w-5 h-5 text-red-600 shrink-0" />
              <div>
                <div>Interactive US Map</div>
                <div className="text-xs text-slate-500 font-normal">Clickable 50-state visual map</div>
              </div>
            </a>

            <a
              href="#state-laws-comparison"
              onClick={() => setSideMenuOpen(false)}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-900 flex items-center gap-3 text-sm font-bold text-slate-800"
            >
              <Table className="w-5 h-5 text-blue-900 shrink-0" />
              <div>
                <div>Laws Comparison Table</div>
                <div className="text-xs text-slate-500 font-normal">Limits, reciprocity, & delivery</div>
              </div>
            </a>

            <a
              href="#state-directory"
              onClick={() => setSideMenuOpen(false)}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-900 flex items-center gap-3 text-sm font-bold text-slate-800"
            >
              <Globe2 className="w-5 h-5 text-slate-600 shrink-0" />
              <div>
                <div>Launch 50 State Sites</div>
                <div className="text-xs text-slate-500 font-normal">Dedicated state Route 420 portals</div>
              </div>
            </a>

            <a
              href="#federal-laws"
              onClick={() => setSideMenuOpen(false)}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-900 flex items-center gap-3 text-sm font-bold text-slate-800"
            >
              <Scale className="w-5 h-5 text-slate-600 shrink-0" />
              <div>
                <div>Federal & Travel Rules</div>
                <div className="text-xs text-slate-500 font-normal">Interstate laws & flying guide</div>
              </div>
            </a>
          </div>
          
          <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              onClick={() => {
                setSideMenuOpen(false);
                openCalmingModal();
              }}
              className="w-full sm:w-auto py-2 px-4 rounded-xl bg-yellow-50 hover:bg-yellow-100 text-blue-950 border border-yellow-300 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <LifeBuoy className="w-4 h-4 text-yellow-600" />
              <span>Feeling Overwhelmed? Calming Tips</span>
            </button>
            <p className="text-[11px] text-slate-400 text-center">
              Never generalized • State-by-state specific regulations
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
