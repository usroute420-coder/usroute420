import React, { useState, useMemo } from 'react';
import { 
  MapPin, 
  Search, 
  Phone, 
  Clock, 
  Tag, 
  ExternalLink, 
  Navigation, 
  CheckCircle2, 
  SlidersHorizontal, 
  Building2, 
  ShieldCheck, 
  Info,
  Car,
  Stethoscope,
  CreditCard,
  X
} from 'lucide-react';
import { PA_DISPENSARIES } from '../data/dispensaries';
import { Dispensary } from '../types';

interface DispensaryLocatorProps {
  setActiveTab?: (tab: string) => void;
  onAddToLog?: any;
}

export const DispensaryLocator: React.FC<DispensaryLocatorProps> = ({ setActiveTab }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [filterPharmacist, setFilterPharmacist] = useState<boolean>(false);
  const [filterCurbside, setFilterCurbside] = useState<boolean>(false);
  const [filterOnlineOrdering, setFilterOnlineOrdering] = useState<boolean>(false);
  const [filterDiscount, setFilterDiscount] = useState<boolean>(false);

  const regions = [
    'All',
    'Philadelphia & SE',
    'Pittsburgh & SW',
    'Harrisburg & Central',
    'Lehigh Valley & Berks',
    'Scranton & NE',
    'Erie & NW'
  ];

  // Filtered dispensaries based on search and toggles
  const filteredDispensaries = useMemo(() => {
    return PA_DISPENSARIES.filter(dispensary => {
      // Region filter
      if (selectedRegion !== 'All' && dispensary.region !== selectedRegion) {
        return false;
      }

      // Feature toggles
      if (filterPharmacist && !dispensary.onSitePharmacist) return false;
      if (filterCurbside && !dispensary.curbsideAvailable) return false;
      if (filterOnlineOrdering && !dispensary.onlineOrdering) return false;
      if (filterDiscount && !dispensary.firstTimeDiscount) return false;

      // Text search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = dispensary.name.toLowerCase().includes(q);
        const matchesCity = dispensary.city.toLowerCase().includes(q);
        const matchesZip = dispensary.zip.includes(q);
        const matchesAddress = dispensary.address.toLowerCase().includes(q);
        const matchesBrand = dispensary.brand.toLowerCase().includes(q);
        const matchesCounty = dispensary.county?.toLowerCase().includes(q) || false;
        
        return matchesName || matchesCity || matchesZip || matchesAddress || matchesBrand || matchesCounty;
      }

      return true;
    });
  }, [searchQuery, selectedRegion, filterPharmacist, filterCurbside, filterOnlineOrdering, filterDiscount]);

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedRegion('All');
    setFilterPharmacist(false);
    setFilterCurbside(false);
    setFilterOnlineOrdering(false);
    setFilterDiscount(false);
  };

  const hasActiveFilters = 
    searchQuery.trim() !== '' || 
    selectedRegion !== 'All' || 
    filterPharmacist || 
    filterCurbside || 
    filterOnlineOrdering || 
    filterDiscount;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* 1. Header Banner */}
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200">
          <MapPin className="w-3.5 h-3.5 text-blue-700" />
          <span>Pennsylvania DOH Directory • Dispensary Locator</span>
        </div>
        
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-slate-900">
          Pennsylvania Dispensary Locator
        </h1>
        
        <p className="text-slate-600 text-sm mt-1 max-w-3xl leading-relaxed">
          Find approved, licensed medical marijuana dispensaries across the Commonwealth. Locate storefronts by city, county, or region, view hours, consult on-site clinical pharmacists, and compare first-time patient discounts.
        </p>

        {/* State Act 16 & Patient Checklist Banner */}
        <div className="mt-5 p-4 bg-yellow-50 rounded-xl border border-yellow-300 text-xs text-blue-950 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sm text-blue-950">
            <ShieldCheck className="w-4 h-4 text-yellow-600" />
            <span>What You Must Bring to the Dispensary</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-slate-800">
            <div className="flex items-start gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
              <span><strong>1. Active PA MMJ Card:</strong> Physical state card required at security check-in.</span>
            </div>
            <div className="flex items-start gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
              <span><strong>2. Government Photo ID:</strong> PA Driver's License or PennDOT ID matching card name.</span>
            </div>
            <div className="flex items-start gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
              <span><strong>3. Cash or PIN Debit:</strong> Credit cards prohibited by federal banking rules (ATMs on-site).</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Search & Filter Bar */}
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 shadow-sm space-y-5">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by city (e.g., Philadelphia, Pittsburgh, Allentown, Erie, Lancaster), zip code, county, or dispensary name..."
            className="w-full pl-12 pr-10 py-3.5 rounded-xl border-2 border-slate-200 focus:border-blue-600 focus:outline-none text-sm transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Region Selector Pills */}
        <div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
            Filter By Geographic Region
          </div>
          <div className="flex flex-wrap gap-2">
            {regions.map((region) => {
              const isSelected = selectedRegion === region;
              const count = region === 'All' 
                ? PA_DISPENSARIES.length 
                : PA_DISPENSARIES.filter(d => d.region === region).length;

              return (
                <button
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-blue-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <span>{region}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                    isSelected ? 'bg-yellow-400 text-blue-950' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Amenity / Service Toggles */}
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
              Amenities:
            </span>

            <button
              onClick={() => setFilterPharmacist(!filterPharmacist)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${
                filterPharmacist
                  ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5 text-blue-700" />
              <span>On-Site Pharmacist</span>
            </button>

            <button
              onClick={() => setFilterCurbside(!filterCurbside)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${
                filterCurbside
                  ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Car className="w-3.5 h-3.5 text-blue-700" />
              <span>Curbside Pickup</span>
            </button>

            <button
              onClick={() => setFilterOnlineOrdering(!filterOnlineOrdering)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${
                filterOnlineOrdering
                  ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5 text-blue-700" />
              <span>Online Order Ahead</span>
            </button>

            <button
              onClick={() => setFilterDiscount(!filterDiscount)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1.5 cursor-pointer ${
                filterDiscount
                  ? 'bg-yellow-50 border-yellow-500 text-yellow-900 font-bold'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Tag className="w-3.5 h-3.5 text-yellow-600" />
              <span>First-Time Discount</span>
            </button>
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="text-xs text-blue-700 hover:text-blue-900 font-bold underline cursor-pointer"
            >
              Reset All Filters
            </button>
          )}
        </div>

      </div>

      {/* 3. Results Overview & Cards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
          <span>
            Showing <strong className="text-slate-900">{filteredDispensaries.length}</strong> of{' '}
            <strong className="text-slate-900">{PA_DISPENSARIES.length}</strong> licensed dispensaries in Pennsylvania
          </span>
          {selectedRegion !== 'All' && (
            <span className="text-blue-700 font-semibold">Region: {selectedRegion}</span>
          )}
        </div>

        {filteredDispensaries.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border-2 border-slate-200 p-8 space-y-4">
            <Building2 className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">No matching dispensaries found</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              We couldn't find any dispensaries matching your search or active filters. Try adjusting your search query or reset your filters.
            </p>
            <button
              onClick={clearAllFilters}
              className="px-5 py-2.5 rounded-xl bg-blue-900 text-white font-bold text-xs hover:bg-blue-800 transition-colors cursor-pointer"
            >
              View All PA Dispensaries
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDispensaries.map((dispensary) => {
              const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${dispensary.name} ${dispensary.address} ${dispensary.city} PA ${dispensary.zip}`
              )}`;

              return (
                <div
                  key={dispensary.id}
                  className="bg-white rounded-2xl border-2 border-slate-200 hover:border-blue-600 hover:shadow-lg transition-all duration-200 p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    
                    {/* Top Badges */}
                    <div className="flex items-start justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-100 text-blue-900 border border-blue-200">
                        {dispensary.region}
                      </span>
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        {dispensary.brand}
                      </span>
                    </div>

                    {/* Dispensary Name & County */}
                    <div>
                      <h3 className="font-serif text-xl font-bold text-slate-900 leading-snug">
                        {dispensary.name}
                      </h3>
                      {dispensary.county && (
                        <p className="text-xs font-semibold text-slate-500 mt-0.5">
                          {dispensary.county}
                        </p>
                      )}
                    </div>

                    {/* Address & Contact Info */}
                    <div className="space-y-2 text-xs text-slate-700 font-medium">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                        <div>
                          <span>{dispensary.address}</span>
                          <span className="block text-slate-500">{dispensary.city}, PA {dispensary.zip}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-blue-700 shrink-0" />
                        <a 
                          href={`tel:${dispensary.phone.replace(/[^0-9]/g, '')}`}
                          className="text-blue-700 hover:underline font-semibold"
                        >
                          {dispensary.phone}
                        </a>
                      </div>

                      <div className="flex items-start gap-2">
                        <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <span className="text-slate-600">{dispensary.hours}</span>
                      </div>
                    </div>

                    {/* First-Time Discount Highlight */}
                    {dispensary.firstTimeDiscount && (
                      <div className="p-3 rounded-xl bg-yellow-50 border border-yellow-300 text-blue-950 text-xs flex items-start gap-2">
                        <Tag className="w-3.5 h-3.5 text-yellow-700 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-[11px] uppercase font-bold text-yellow-900 tracking-wider">
                            First-Time Patient Discount
                          </strong>
                          <span className="font-medium">{dispensary.firstTimeDiscount}</span>
                        </div>
                      </div>
                    )}

                    {/* Other Discounts */}
                    {(dispensary.veteranDiscount || dispensary.seniorDiscount) && (
                      <div className="flex flex-wrap gap-1.5 text-[11px]">
                        {dispensary.veteranDiscount && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                            🎖️ {dispensary.veteranDiscount}
                          </span>
                        )}
                        {dispensary.seniorDiscount && (
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                            👴 {dispensary.seniorDiscount}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Feature Badges */}
                    <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {dispensary.onSitePharmacist && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-50 text-blue-800 border border-blue-200">
                          <Stethoscope className="w-3 h-3 text-blue-700" />
                          <span>Pharmacist On-Site</span>
                        </span>
                      )}
                      {dispensary.curbsideAvailable && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                          <Car className="w-3 h-3 text-emerald-700" />
                          <span>Curbside Pickup</span>
                        </span>
                      )}
                      {dispensary.onlineOrdering && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-800 border border-slate-200">
                          <CreditCard className="w-3 h-3 text-slate-600" />
                          <span>Order Ahead</span>
                        </span>
                      )}
                    </div>

                  </div>

                  {/* Card Bottom Action Buttons */}
                  <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                    >
                      <Navigation className="w-3.5 h-3.5 text-yellow-400" />
                      <span>Directions</span>
                    </a>

                    <a
                      href={`tel:${dispensary.phone.replace(/[^0-9]/g, '')}`}
                      className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors border border-slate-200"
                    >
                      <Phone className="w-3.5 h-3.5 text-slate-600" />
                      <span>Call</span>
                    </a>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. Official State Program & Guidance Callout */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-950 to-slate-950 text-white rounded-2xl p-6 sm:p-8 border-2 border-yellow-400/50 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
        <div className="space-y-2 text-center md:text-left">
          <span className="text-yellow-400 font-bold uppercase tracking-wider text-xs">
            Official Pennsylvania Department of Health Resource
          </span>
          <h3 className="text-2xl font-serif font-bold text-white">
            Need the Full Department of Health Registry?
          </h3>
          <p className="text-blue-200 text-xs sm:text-sm max-w-2xl leading-relaxed">
            The Pennsylvania Department of Health oversees all operational dispensary permits. You can also view official notices, state updates, and regional caregiver support directly on the commonwealth portal.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://www.health.pa.gov/topics/programs/Medical%20Marijuana/Pages/Dispensaries.aspx"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors shadow-sm"
          >
            <span>PA DOH Dispensary Registry</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Educational Legal Note */}
      <div className="text-center text-xs text-slate-400 max-w-2xl mx-auto px-4 italic">
        Route 420 provides educational information and directory resources. Hours, discounts, and inventory are subject to change by each licensed dispensary. Always bring your physical PA Medical Marijuana card and government photo ID.
      </div>

    </div>
  );
};

// Also export as DispensaryMenuBrowser for backwards compatibility
export const DispensaryMenuBrowser = DispensaryLocator;
