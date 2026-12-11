import React, { useState, useMemo } from 'react';
import { 
  Compass, 
  MapPin, 
  ShieldAlert, 
  ShieldCheck, 
  ExternalLink, 
  Search, 
  ArrowRight, 
  AlertTriangle, 
  Scale, 
  CheckCircle2, 
  FileText, 
  HelpCircle, 
  PlaneTakeoff, 
  X, 
  Building2, 
  BookOpen,
  Filter,
  Info,
  Flag,
  Table,
  LayoutGrid,
  ArrowUpDown,
  Check,
  XCircle,
  Eye,
  SlidersHorizontal,
  Map as MapIcon
} from 'lucide-react';
import { US_STATES_DATA, StateCannabisInfo, getStatePersonalSiteUrl } from '../data/statesData';
import { USMap } from './USMap';

interface USRoute420SectionProps {
  onSelectState?: (stateId: string) => void;
  onLaunchStateSite?: (stateId: string) => void;
}

export const USRoute420Section: React.FC<USRoute420SectionProps> = ({ 
  onSelectState,
  onLaunchStateSite
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [sortField, setSortField] = useState<'name' | 'status' | 'reciprocity'>('name');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [selectedStateForDossier, setSelectedStateForDossier] = useState<StateCannabisInfo | null>(null);
  const [selectedMapStateId, setSelectedMapStateId] = useState<string | null>(null);

  const handleLaunchStateSite = (stateId: string) => {
    if (onLaunchStateSite) {
      onLaunchStateSite(stateId);
    }
  };

  const handleMapStateSelect = (stateId: string) => {
    setSelectedMapStateId(stateId);
    const stateObj = US_STATES_DATA.find((s) => s.id === stateId);
    if (stateObj) {
      setSelectedStateForDossier(stateObj);
    }
    if (onSelectState) {
      onSelectState(stateId);
    }
  };

  // Filtered states based on search & category filter
  const filteredStates = useMemo(() => {
    return US_STATES_DATA.filter((state) => {
      const matchesSearch = 
        state.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        state.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        state.governingBody.toLowerCase().includes(searchQuery.toLowerCase()) ||
        state.statusLabel.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = 
        statusFilter === 'all' ||
        (statusFilter === 'adult-and-medical' && state.status === 'adult-and-medical') ||
        (statusFilter === 'medical-comprehensive' && state.status === 'medical-comprehensive') ||
        (statusFilter === 'medical-restricted' && state.status === 'medical-restricted') ||
        (statusFilter === 'pending-or-prohibited' && state.status === 'pending-or-prohibited');

      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  // Sorted list for table view
  const sortedAndFilteredStates = useMemo(() => {
    return [...filteredStates].sort((a, b) => {
      let cmp = 0;
      if (sortField === 'name') {
        cmp = a.name.localeCompare(b.name);
      } else if (sortField === 'status') {
        cmp = a.statusLabel.localeCompare(b.statusLabel);
      } else if (sortField === 'reciprocity') {
        cmp = a.reciprocity.localeCompare(b.reciprocity);
      }
      return sortAsc ? cmp : -cmp;
    });
  }, [filteredStates, sortField, sortAsc]);

  const handleSort = (field: 'name' | 'status' | 'reciprocity') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleStateCardClick = (state: StateCannabisInfo) => {
    setSelectedMapStateId(state.id);
    setSelectedStateForDossier(state);
    if (onSelectState) {
      onSelectState(state.id);
    }
  };

  // Helper to obtain official flagcdn URL
  const getStateFlagUrl = (stateId: string) => {
    return `https://flagcdn.com/w160/us-${stateId.toLowerCase()}.png`;
  };

  // Summary counts for stats bar
  const totalStates = US_STATES_DATA.length;
  const adultAndMedicalCount = US_STATES_DATA.filter(s => s.status === 'adult-and-medical').length;
  const medicalOnlyCount = US_STATES_DATA.filter(s => s.status === 'medical-comprehensive').length;
  const restrictedLowThcCount = US_STATES_DATA.filter(s => s.status === 'medical-restricted').length;
  const prohibitedCount = US_STATES_DATA.filter(s => s.status === 'pending-or-prohibited').length;

  return (
    <div className="space-y-12 pb-16 bg-slate-50 text-slate-900">
      
      {/* 1. US ROUTE 420 HERO: Patriotic Red, White & Blue Americana */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-blue-950 to-slate-900 text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8 border-b-4 border-red-600 shadow-2xl">
        
        {/* Subtle patriotic backdrop line accents */}
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-500 via-transparent to-transparent" />

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-6">
          
          {/* US Route 420 Official Shield Emblem */}
          <div className="flex justify-center">
            <div className="relative group cursor-pointer inline-block">
              <div className="p-1.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/20 shadow-lg inline-block hover:scale-105 transition-transform duration-300">
                <img 
                  src="/assets/aistudio/usrt420rwb_bb8681e1.jpg" 
                  alt="US Route 420 Official Shield Logo" 
                  className="w-20 sm:w-24 md:w-28 h-auto object-contain drop-shadow-md rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* National Domain Header */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/90 text-white text-[11px] font-bold tracking-wider border border-red-400 shadow-xs uppercase">
              <span>USROUTE420.COM • OFFICIAL 50-STATE DIRECTORY</span>
            </div>
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono text-yellow-300">
              v1.0.2 · Dec 11, 2026
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black tracking-tight text-white">
              Welcome to <span className="text-red-400">US Route 420</span>
            </h1>
          </div>

          {/* CLEAR, FRIENDLY STATE SELECTION & STATUTE GUIDE */}
          <div className="max-w-3xl mx-auto bg-blue-900/60 border-2 border-blue-400/50 rounded-2xl p-6 sm:p-7 text-center shadow-xl backdrop-blur-xs space-y-3">
            <h2 className="font-serif font-bold text-xl sm:text-2xl text-white">
              Choose Your State
            </h2>
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
              Cannabis laws are different in every state—what's legal in one state may not be legal in another. <strong>Click your state on the map below</strong> (or pick it from the list) to see your local rules, medical card steps, and dispensaries.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <select
              aria-label="Choose Your State"
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) {
                  handleMapStateSelect(e.target.value);
                  e.target.value = "";
                }
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm transition-all shadow-lg hover:shadow-red-600/30 cursor-pointer"
            >
              <option value="" disabled>Choose Your State...</option>
              {US_STATES_DATA.map((st) => (
                <option key={st.id} value={st.id} className="bg-slate-900 text-white">
                  {st.name} ({st.id})
                </option>
              ))}
            </select>
            </a>

            <a 
              href="#state-laws-comparison" 
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-all border-2 border-white/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Table className="w-4 h-4 text-white" />
              <span>Comparison Table</span>
            </a>

            <a
              href="#state-directory"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-blue-900/90 hover:bg-blue-800 text-white font-bold text-sm transition-all border-2 border-white/20 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Explore 50 State Sites</span>
              <span className="text-red-400 group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>

        </div>
      </section>

      {/* 2. VISUAL INTERACTIVE US MAP SECTION */}
      <section id="us-cannabis-map" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 mb-1">
              <MapIcon className="w-4 h-4 text-red-600" />
              <span>Interactive Geographical Navigator</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-blue-950">
              Interactive 50-State Cannabis Regulations Map
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-3xl">
              Click any state on the map to filter regulations, inspect legal status, review reciprocity rules for traveling patients, and open the full state regulatory dossier.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
            <a
              href="#state-laws-comparison"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-950 hover:bg-blue-900 text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
            >
              <Table className="w-3.5 h-3.5 text-red-400" />
              <span>Jump to Comparison Table</span>
            </a>
          </div>
        </div>

        {/* Visual Interactive US Map Component */}
        <USMap
          onSelectState={handleMapStateSelect}
          onLaunchStateSite={handleLaunchStateSite}
          selectedStateId={selectedMapStateId}
          activeStatusFilter={statusFilter}
          onFilterChange={(newFilter) => setStatusFilter(newFilter)}
        />
      </section>

      {/* 4. DEDICATED SECTION: 'STATE CANNABIS LAWS' COMPARISON TABLE & DIRECTORY */}
      <section id="state-laws-comparison" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 scroll-mt-24">
        
        {/* Header and KPI Badges */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600 mb-1">
              <Table className="w-4 h-4 text-red-600" />
              <span>National Comparative Matrix</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-blue-950">
              State Cannabis Laws Comparison Table
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-3xl">
              Compare key statutory differences at a glance across all 50 states and Washington D.C., including Medical availability, Possession limits, Reciprocity for out-of-state patients, approved delivery methods, and home cultivation rights. All state-specific guides branch off the USRoute420 domain at <span className="font-semibold text-blue-950 font-mono">usroute420.com/[STATE_ID]</span>.
            </p>
          </div>

          {/* Quick View Mode Switcher */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-200 rounded-xl border border-slate-300 self-start md:self-auto shrink-0">
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-blue-950 text-white shadow-xs'
                  : 'text-slate-700 hover:text-blue-950'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>Table View</span>
            </button>
            <button
              onClick={() => setViewMode('cards')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'cards'
                  ? 'bg-blue-950 text-white shadow-xs'
                  : 'text-slate-700 hover:text-blue-950'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Cards View</span>
            </button>
          </div>
        </div>

        {/* At-a-Glance National Landscape Metric Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
            <div className="text-xs text-slate-500 font-medium">Adult-Use & Medical</div>
            <div className="text-xl font-bold font-serif text-red-600">{adultAndMedicalCount} Jurisdictions</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Dual-tier retail access</div>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
            <div className="text-xs text-slate-500 font-medium">Medical Comprehensive</div>
            <div className="text-xl font-bold font-serif text-blue-900">{medicalOnlyCount} States</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Includes PA, FL, WV, UT</div>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
            <div className="text-xs text-slate-500 font-medium">Low-THC Only</div>
            <div className="text-xl font-bold font-serif text-slate-700">{restrictedLowThcCount} States</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Capped THC/CBD oils only</div>
          </div>
          <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
            <div className="text-xs text-slate-500 font-medium">Prohibited / Zero Tolerance</div>
            <div className="text-xl font-bold font-serif text-slate-500">{prohibitedCount} States</div>
            <div className="text-[10px] text-slate-400 mt-0.5">ID, KS, WY, IN, etc.</div>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row items-center gap-4 pt-2">
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by state, limits, or reciprocity (e.g. PA, reciprocity, 1 oz)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-red-600 focus:outline-none text-sm transition-colors bg-white shadow-xs"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                Clear
              </button>
            )}
          </div>

          {/* Status Filter Tabs (Red, White & Blue Style) */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-blue-950 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-950'
              }`}
            >
              All States ({totalStates})
            </button>
            <button
              onClick={() => setStatusFilter('adult-and-medical')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                statusFilter === 'adult-and-medical'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-950'
              }`}
            >
              Adult-Use & Medical ({adultAndMedicalCount})
            </button>
            <button
              onClick={() => setStatusFilter('medical-comprehensive')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                statusFilter === 'medical-comprehensive'
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-950'
              }`}
            >
              Medical Only ({medicalOnlyCount})
            </button>
            <button
              onClick={() => setStatusFilter('medical-restricted')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                statusFilter === 'medical-restricted'
                  ? 'bg-blue-950 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-950'
              }`}
            >
              Low-THC Only ({restrictedLowThcCount})
            </button>
            <button
              onClick={() => setStatusFilter('pending-or-prohibited')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                statusFilter === 'pending-or-prohibited'
                  ? 'bg-slate-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-blue-950'
              }`}
            >
              Prohibited ({prohibitedCount})
            </button>
          </div>
        </div>

        {/* VIEW 1: STATE CANNABIS LAWS COMPARISON TABLE */}
        {viewMode === 'table' && (
          <div className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden shadow-sm">
            
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-red-600 shrink-0" />
                <span>Click column headers with arrows to sort. Tap any row to inspect complete state regulations.</span>
              </div>
              <div className="font-semibold text-blue-950">
                Displaying {sortedAndFilteredStates.length} of {totalStates} states
              </div>
            </div>

            {/* Overflow Container for Wide Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-blue-950 text-white border-b-2 border-red-600 font-bold uppercase tracking-wider text-[11px]">
                    
                    {/* State Column */}
                    <th 
                      onClick={() => handleSort('name')}
                      className="py-3.5 px-4 cursor-pointer hover:bg-blue-900 transition-colors whitespace-nowrap min-w-[180px]"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>State</span>
                        <ArrowUpDown className="w-3.5 h-3.5 text-red-400" />
                      </div>
                    </th>

                    {/* Medical Availability / Program Type */}
                    <th 
                      onClick={() => handleSort('status')}
                      className="py-3.5 px-4 cursor-pointer hover:bg-blue-900 transition-colors whitespace-nowrap min-w-[190px]"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Medical Availability</span>
                        <ArrowUpDown className="w-3.5 h-3.5 text-red-400" />
                      </div>
                    </th>

                    {/* Possession Limits */}
                    <th className="py-3.5 px-4 whitespace-nowrap min-w-[220px]">
                      <span>Possession Limits</span>
                    </th>

                    {/* Reciprocity at a Glance */}
                    <th 
                      onClick={() => handleSort('reciprocity')}
                      className="py-3.5 px-4 cursor-pointer hover:bg-blue-900 transition-colors whitespace-nowrap min-w-[200px]"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>Out-of-State Reciprocity</span>
                        <ArrowUpDown className="w-3.5 h-3.5 text-red-400" />
                      </div>
                    </th>

                    {/* Approved Forms */}
                    <th className="py-3.5 px-4 whitespace-nowrap min-w-[200px]">
                      <span>Delivery Formats</span>
                    </th>

                    {/* Home Cultivation */}
                    <th className="py-3.5 px-4 whitespace-nowrap min-w-[120px] text-center">
                      <span>Home Grow</span>
                    </th>

                    {/* Actions */}
                    <th className="py-3.5 px-4 whitespace-nowrap text-right min-w-[130px]">
                      <span>Action</span>
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-200">
                  {sortedAndFilteredStates.map((state) => {
                    return (
                      <tr
                        key={state.id}
                        onClick={() => handleStateCardClick(state)}
                        className="hover:bg-blue-50/80 transition-colors cursor-pointer"
                      >
                        {/* State & Flag */}
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={getStateFlagUrl(state.id)}
                              alt={`${state.name} Flag`}
                              className="w-9 h-6 object-cover rounded shadow-2xs border border-slate-300 shrink-0"
                              loading="lazy"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                            <div>
                              <div className="flex items-center gap-1.5 font-bold text-blue-950 text-sm">
                                <span>{state.name}</span>
                                <span className="text-[11px] font-black text-slate-500">
                                  ({state.id})
                                </span>
                              </div>
                              <span className="text-[10px] text-blue-900 font-semibold font-mono">
                                usroute420.com/{state.id}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Medical Availability / Legal Status */}
                        <td className="py-3 px-4">
                          <div className="space-y-0.5">
                            <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${
                              state.status === 'adult-and-medical'
                                ? 'bg-red-100 text-red-800 border border-red-200'
                                : state.status === 'medical-comprehensive'
                                ? 'bg-blue-100 text-blue-900 border border-blue-200'
                                : state.status === 'medical-restricted'
                                ? 'bg-slate-100 text-slate-700 border border-slate-300'
                                : 'bg-slate-200 text-slate-600 border border-slate-300'
                            }`}>
                              {state.statusLabel}
                            </span>
                            <div className="text-[11px] text-slate-500 truncate max-w-[200px]">
                              {state.governingBody}
                            </div>
                          </div>
                        </td>

                        {/* Possession Limits */}
                        <td className="py-3 px-4">
                          <div className="text-slate-800 font-medium leading-snug">
                            {state.possessionLimits}
                          </div>
                        </td>

                        {/* Reciprocity Status */}
                        <td className="py-3 px-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5">
                              {state.reciprocity === 'none' && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-300">
                                  No Reciprocity
                                </span>
                              )}
                              {state.reciprocity === 'full' && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                                  Full Reciprocity
                                </span>
                              )}
                              {state.reciprocity === 'temporary-permit' && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-900 border border-blue-300">
                                  Visitor Permit Required
                                </span>
                              )}
                              {state.reciprocity === 'adult-use-access' && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-800 border border-red-200">
                                  21+ Retail Walk-In
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 line-clamp-2">
                              {state.reciprocitySummary}
                            </p>
                          </div>
                        </td>

                        {/* Approved Delivery Forms */}
                        <td className="py-3 px-4">
                          <div className="text-slate-700 text-[11px] leading-snug">
                            {state.id === 'PA' || state.id === 'WV' || state.id === 'UT' || state.id === 'KY' ? (
                              <div className="space-y-0.5">
                                <span className="text-amber-800 font-bold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200 text-[10px]">
                                  Vaporization Only (Smoking Flame Banned)
                                </span>
                                <div className="text-slate-500 text-[10px]">Vapes, tinctures, capsules, troches</div>
                              </div>
                            ) : state.status === 'pending-or-prohibited' ? (
                              <span className="text-slate-400 italic">None authorized</span>
                            ) : state.status === 'medical-restricted' ? (
                              <span className="text-slate-600 font-medium">Low-THC oils / non-smokable</span>
                            ) : (
                              <div className="text-slate-700">
                                <span>Flower, vapes, edibles & tinctures</span>
                              </div>
                            )}
                          </div>
                        </td>

                        {/* Home Grow Allowance */}
                        <td className="py-3 px-4 text-center">
                          {state.homeGrowAllowed ? (
                            <div className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[11px]">
                              <Check className="w-3.5 h-3.5" />
                              <span>Permitted</span>
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-1 text-slate-400 text-[11px]">
                              <XCircle className="w-3.5 h-3.5 text-slate-300" />
                              <span>Prohibited</span>
                            </div>
                          )}
                        </td>

                        {/* Action Column */}
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleLaunchStateSite(state.id);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-blue-950 hover:bg-red-600 text-white font-bold text-[11px] inline-flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer whitespace-nowrap"
                            title={`Launch US Route 420 - ${state.name} (usroute420.com/${state.id})`}
                          >
                            <span>Launch {state.name} (usroute420.com/{state.id})</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {sortedAndFilteredStates.length === 0 && (
              <div className="text-center py-12 p-8 space-y-3">
                <AlertTriangle className="w-8 h-8 text-red-600 mx-auto" />
                <h3 className="font-serif font-bold text-lg text-slate-900">
                  No states match your search "{searchQuery}"
                </h3>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-950 text-white font-bold text-xs"
                >
                  Reset Search & Filters
                </button>
              </div>
            )}

            <div className="p-3.5 bg-slate-50 border-t border-slate-200 text-center text-[11px] text-slate-500 italic">
              *Statutory regulations are subject to ongoing state legislative updates. Always verify legal compliance with your state's health department.
            </div>
          </div>
        )}

        {/* VIEW 2: VISUAL DIRECTORY CARDS WITH FLAGS */}
        {viewMode === 'cards' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {sortedAndFilteredStates.map((state) => {
              return (
                <div
                  key={state.id}
                  onClick={() => handleStateCardClick(state)}
                  className="group rounded-2xl border-2 border-slate-200 hover:border-red-600 p-5 sm:p-6 transition-all duration-200 flex flex-col justify-between cursor-pointer relative overflow-hidden bg-white shadow-xs hover:shadow-xl"
                >
                  <div className="space-y-3.5">
                    
                    {/* Top Bar of Card: Official State Flag & Name */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {/* State Flag Image */}
                        <div className="shrink-0 overflow-hidden rounded-md shadow-xs border border-slate-300 bg-slate-100 flex items-center justify-center">
                          <img 
                            src={getStateFlagUrl(state.id)} 
                            alt={`${state.name} State Flag`}
                            className="w-12 h-8 sm:w-14 sm:h-9 object-cover rounded-md group-hover:scale-105 transition-transform"
                            loading="lazy"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = 'none';
                            }}
                          />
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5">
                            <h3 className="font-serif font-bold text-lg text-blue-950 group-hover:text-red-600 transition-colors">
                              {state.name}
                            </h3>
                            <span className="text-xs font-black text-slate-500">
                              ({state.id})
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 font-medium">
                            {state.statusLabel}
                          </p>
                        </div>
                      </div>

                      <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-blue-50 text-blue-950 border border-blue-200">
                        usroute420.com/{state.id}
                      </span>
                    </div>

                    {/* Governing Agency */}
                    <div className="text-xs text-slate-600 line-clamp-2">
                      <span className="font-semibold text-slate-800">Regulator:</span> {state.governingBody}
                    </div>

                    {/* Reciprocity Note */}
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 leading-snug">
                      <strong className="text-blue-950">Reciprocity:</strong> {state.reciprocitySummary}
                    </div>

                    {/* Key rules preview */}
                    <div className="text-[11px] text-slate-500 space-y-1">
                      <div>
                        <span className="font-semibold text-slate-700">Limits:</span> {state.possessionLimits}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-700">Home Grow:</span> {state.homeGrowAllowed ? 'Permitted under state rules' : 'Prohibited'}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action Area */}
                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs font-bold">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLaunchStateSite(state.id);
                      }}
                      className="text-blue-950 hover:text-red-600 flex items-center gap-1 transition-colors cursor-pointer text-left"
                      title={`Launch US Route 420 - ${state.name} (usroute420.com/${state.id})`}
                    >
                      <span>Launch US Route 420 - {state.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleStateCardClick(state);
                      }}
                      className="text-[10px] text-slate-500 hover:text-slate-800 underline font-normal cursor-pointer shrink-0"
                    >
                      Dossier
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </section>

      {/* 4. ESSENTIAL LEGAL GUIDELINES FOR CANNABIS TRAVEL & RECIPROCITY */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">
              Federal & Interstate Law Guide
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-blue-950">
              Frequently Asked Legal Questions on US Cannabis
            </h2>
            <p className="text-slate-600 text-sm">
              Objective, plain-language facts to help patients and consumers stay protected under the law.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-950 font-bold text-sm">
                <PlaneTakeoff className="w-4 h-4 text-red-600 shrink-0" />
                <h3>Can I fly or travel across state lines with medical cannabis?</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>No.</strong> Crossing state lines with cannabis—whether by automobile, train, bus, or airplane—violates federal law under the Interstate Commerce Clause. Even if you are traveling between two legal states (such as New York and New Jersey), the moment you cross the border, you enter federal jurisdiction where cannabis is prohibited.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-950 font-bold text-sm">
                <Scale className="w-4 h-4 text-blue-900 shrink-0" />
                <h3>Does my home state medical card work in other states?</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                It depends entirely on the destination state's reciprocity laws. Some states (like Nevada, Maine, Rhode Island, and DC) offer broad reciprocity. Other states (like Hawaii, Arkansas, and Oklahoma) require visiting patients to register for a temporary nonresident permit in advance. States with closed medical programs do not recognize out-of-state cards at all.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-950 font-bold text-sm">
                <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                <h3>Why do some states restrict smoking flower while requiring dry-herb vaporization?</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                State legislatures draft individual enabling medical statutes. In several medical-only states, dry cannabis flower may only be consumed via dry-herb vaporization, prohibiting open flames. In contrast, states with adult-use legal frameworks typically permit traditional smoking and pre-rolls.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-950 font-bold text-sm">
                <Building2 className="w-4 h-4 text-blue-900 shrink-0" />
                <h3>Are dispensary products safer than smoke shop or gas station hemp?</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Yes, significantly.</strong> State-regulated dispensaries operate under mandatory seed-to-sale tracking and independent laboratory testing for heavy metals, pesticides, residual solvents, and exact cannabinoid potency. Unregulated products sold at gas stations (synthesized Delta-8, THC-O, HHC) frequently lack valid certificates of analysis and can contain harmful impurities.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. STATE DOSSIER MODAL WITH PROMINENT STATE FLAG */}
      {selectedStateForDossier && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedStateForDossier(null)}
        >
          <div 
            className="relative bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl border-2 border-slate-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header (Patriotic Navy with Red Accent Line) */}
            <div className="p-5 bg-blue-950 text-white flex items-center justify-between gap-4 border-b-2 border-red-600 sticky top-0 z-10">
              <div className="flex items-center gap-3.5">
                {/* State Flag in Header */}
                <img 
                  src={getStateFlagUrl(selectedStateForDossier.id)} 
                  alt={`${selectedStateForDossier.name} State Flag`}
                  className="w-16 h-10 object-cover rounded shadow-md border-2 border-white/50 shrink-0"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div>
                  <h3 className="font-serif font-black text-xl text-white">
                    {selectedStateForDossier.name} Cannabis Regulatory Dossier
                  </h3>
                  <p className="text-xs text-red-300 font-semibold">
                    {selectedStateForDossier.statusLabel}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedStateForDossier(null)}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              
              {/* State Disclaimer Banner */}
              <div className="p-4 rounded-xl bg-red-50 border-2 border-red-300 text-red-950 text-xs leading-relaxed space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>State Specific Disclaimer: {selectedStateForDossier.name}</span>
                </div>
                <p>{selectedStateForDossier.stateDisclaimer}</p>
              </div>

              {/* Regulatory Agency Info */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Governing State Authority
                </h4>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-blue-950">
                      {selectedStateForDossier.governingBody}
                    </p>
                    <p className="text-xs text-slate-500">
                      Official state regulatory department
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStateForDossier(null);
                      handleLaunchStateSite(selectedStateForDossier.id);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors shrink-0 shadow-xs cursor-pointer"
                  >
                    <span>Launch {selectedStateForDossier.name} Site</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              </div>

              {/* Reciprocity & Travel Rules */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Reciprocity for Out-of-State Patients
                </h4>
                <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-950 leading-relaxed">
                  <strong className="text-blue-900">Policy: </strong>
                  {selectedStateForDossier.reciprocitySummary}
                </div>
              </div>

              {/* Allowed vs Restricted Product Formats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <h5 className="font-bold text-xs uppercase tracking-wider text-blue-950">
                    Authorized Product Formats
                  </h5>
                  <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                    {selectedStateForDossier.allowedForms.map((form, i) => (
                      <li key={i}>{form}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <h5 className="font-bold text-xs uppercase tracking-wider text-red-900">
                    Statutory Restrictions
                  </h5>
                  <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                    {selectedStateForDossier.restrictedForms.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Purchase, Possession & Cultivation Limits */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="font-bold text-slate-800 mb-1">Purchase Limits</p>
                  <p className="text-slate-600">{selectedStateForDossier.purchaseLimits}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="font-bold text-slate-800 mb-1">Possession Limits</p>
                  <p className="text-slate-600">{selectedStateForDossier.possessionLimits}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="font-bold text-slate-800 mb-1">Home Cultivation</p>
                  <p className="text-slate-600">{selectedStateForDossier.homeGrowDetails}</p>
                </div>
              </div>

              {/* Key State Regulations */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Important Statutory Regulations
                </h4>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  {selectedStateForDossier.keyRegulations.map((reg, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="text-red-600 font-bold">✓</span>
                      <span>{reg}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Qualifying Conditions Overview */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Qualifying Medical Conditions Overview
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  {selectedStateForDossier.qualifyingConditionsSummary}
                </p>
              </div>

              {/* Universal State Personal Site Launch Banner */}
              <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white border-2 border-red-600 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
                <div className="flex items-center gap-3">
                  <img
                    src={getStateFlagUrl(selectedStateForDossier.id)}
                    alt={`${selectedStateForDossier.name} Flag`}
                    className="w-12 h-8 object-cover rounded shadow-md border border-white/30 shrink-0"
                  />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-red-400">
                      US Route 420 State Directory
                    </div>
                    <h5 className="font-serif font-black text-base text-white">
                      Launch US Route 420 - {selectedStateForDossier.name}
                    </h5>
                    <p className="text-xs text-slate-200">
                      usroute420.com/{selectedStateForDossier.id} • Official {selectedStateForDossier.name} guide, dispensary menus, doctors, and patient tools.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStateForDossier(null);
                      handleLaunchStateSite(selectedStateForDossier.id);
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shrink-0 cursor-pointer shadow-sm transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Launch US Route 420 - {selectedStateForDossier.name} (usroute420.com/{selectedStateForDossier.id})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedStateForDossier(null)}
                className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition-colors cursor-pointer"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

