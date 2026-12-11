import React, { useState, useMemo } from 'react';
import USA from '@svg-maps/usa';
import { 
  Compass, 
  MapPin, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink, 
  Eye, 
  ShieldCheck, 
  Scale, 
  Sparkles,
  ArrowRight,
  Filter,
  Check
} from 'lucide-react';
import { US_STATES_DATA, StateCannabisInfo } from '../data/statesData';

interface USMapProps {
  onSelectState: (stateId: string) => void;
  onLaunchStateSite?: (stateId: string) => void;
  selectedStateId?: string | null;
  activeStatusFilter?: string;
  onFilterChange?: (filter: string) => void;
}

export const USMap: React.FC<USMapProps> = ({
  onSelectState,
  onLaunchStateSite,
  selectedStateId,
  activeStatusFilter = 'all',
  onFilterChange
}) => {
  const [hoveredStateId, setHoveredStateId] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);

  // Map state ID to StateCannabisInfo
  const stateDataMap = useMemo(() => {
    const map = new Map<string, StateCannabisInfo>();
    US_STATES_DATA.forEach(state => {
      map.set(state.id.toUpperCase(), state);
    });
    return map;
  }, []);

  // Quick stats by status
  const stats = useMemo(() => {
    let adultMedical = 0;
    let medicalOnly = 0;
    let restricted = 0;
    let prohibited = 0;

    US_STATES_DATA.forEach(s => {
      if (s.status === 'adult-and-medical') adultMedical++;
      else if (s.status === 'medical-comprehensive') medicalOnly++;
      else if (s.status === 'medical-restricted') restricted++;
      else if (s.status === 'pending-or-prohibited') prohibited++;
    });

    return { adultMedical, medicalOnly, restricted, prohibited };
  }, []);

  // Small or dense Eastern / island jurisdictions for quick accessible buttons
  const denseStates = ['DC', 'DE', 'RI', 'CT', 'NJ', 'MD', 'MA', 'HI'];

  const getStatusColor = (status?: string, isHovered = false, isSelected = false) => {
    if (isSelected) {
      return '#f59e0b'; // Amber Gold for active selection
    }

    switch (status) {
      case 'adult-and-medical':
        return isHovered ? '#ef4444' : '#dc2626'; // Vibrant Crimson
      case 'medical-comprehensive':
        return isHovered ? '#2563eb' : '#1e3a8a'; // Patriotic Navy Blue
      case 'medical-restricted':
        return isHovered ? '#64748b' : '#475569'; // Slate Blue
      case 'pending-or-prohibited':
        return isHovered ? '#cbd5e1' : '#94a3b8'; // Slate Gray
      default:
        return '#cbd5e1';
    }
  };

  const hoveredStateData = hoveredStateId ? stateDataMap.get(hoveredStateId) : null;
  const activeStateData = selectedStateId ? stateDataMap.get(selectedStateId) : null;
  const displayedState = hoveredStateData || activeStateData;

  const handleStateClick = (stateId: string) => {
    onSelectState(stateId);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGElement>, stateId: string) => {
    setHoveredStateId(stateId);
    // Calculate tooltip relative position
    const container = e.currentTarget.closest('.us-map-container');
    if (container) {
      const rect = container.getBoundingClientRect();
      setTooltipPos({
        x: Math.min(Math.max(e.clientX - rect.left, 160), rect.width - 160),
        y: Math.max(e.clientY - rect.top - 120, 20)
      });
    }
  };

  const handleMouseLeave = () => {
    setHoveredStateId(null);
  };

  return (
    <div className="bg-white rounded-2xl border-2 border-slate-200 shadow-md overflow-hidden transition-all">
      {/* Top Banner: Patriotic Header & Legend Bar */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white px-5 py-4 border-b-2 border-red-600 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-red-600 text-white shadow-xs">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif font-bold text-lg text-white tracking-wide">
                Interactive United States Cannabis Map
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-white/10 text-blue-200 text-[10px] font-black uppercase tracking-wider border border-white/20">
                50 States + DC
              </span>
            </div>
            <p className="text-slate-300 text-xs">
              Click any state to inspect statutory regulations, reciprocity status, and approved delivery forms.
            </p>
          </div>
        </div>

        {/* Status Category Filter Tabs */}
        {onFilterChange && (
          <div className="flex flex-wrap items-center gap-1.5 bg-black/30 p-1.5 rounded-xl border border-white/10">
            <button
              onClick={() => onFilterChange('all')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeStatusFilter === 'all'
                  ? 'bg-white text-blue-950 shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              All States (51)
            </button>
            <button
              onClick={() => onFilterChange('adult-and-medical')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeStatusFilter === 'adult-and-medical'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-red-400"></span>
              Adult & Medical ({stats.adultMedical})
            </button>
            <button
              onClick={() => onFilterChange('medical-comprehensive')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeStatusFilter === 'medical-comprehensive'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-blue-300"></span>
              Medical Only ({stats.medicalOnly})
            </button>
            <button
              onClick={() => onFilterChange('medical-restricted')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeStatusFilter === 'medical-restricted'
                  ? 'bg-slate-700 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-slate-400"></span>
              Low-THC ({stats.restricted})
            </button>
          </div>
        )}
      </div>

      {/* Interactive Map Canvas Container */}
      <div className="relative us-map-container bg-slate-50/70 p-4 sm:p-6 select-none overflow-hidden">
        {/* Subtle Watermark Badge */}
        <div className="absolute top-4 left-4 z-10 pointer-events-none hidden sm:flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-xs rounded-xl border border-slate-200 shadow-2xs">
          <div className="w-2 h-2 rounded-full bg-red-600 animate-ping"></div>
          <span className="text-[11px] font-bold text-slate-700">Live State Navigation Matrix</span>
        </div>

        {/* 50-State Network Indicator */}
        <div className="absolute top-4 right-4 z-10 hidden sm:flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-white/95 backdrop-blur-xs text-blue-950 rounded-xl font-bold text-xs shadow-2xs border border-slate-200">
            <span className="w-2 h-2 rounded-full bg-red-600"></span>
            <span>Click Any State to Launch Its Site</span>
          </div>
        </div>

        {/* SVG USA Map */}
        <div className="w-full max-w-4xl mx-auto flex justify-center items-center py-2">
          <svg
            viewBox={USA.viewBox}
            className="w-full h-auto drop-shadow-md"
            style={{ maxHeight: '520px' }}
            xmlns="http://www.w3.org/2000/svg"
          >
            <g id="states">
              {USA.locations.map((loc) => {
                const stateId = loc.id.toUpperCase();
                const data = stateDataMap.get(stateId);
                const isHovered = hoveredStateId === stateId;
                const isSelected = selectedStateId === stateId;

                // Check active filter fading
                const matchesFilter =
                  activeStatusFilter === 'all' ||
                  (activeStatusFilter === 'adult-and-medical' && data?.status === 'adult-and-medical') ||
                  (activeStatusFilter === 'medical-comprehensive' && data?.status === 'medical-comprehensive') ||
                  (activeStatusFilter === 'medical-restricted' && data?.status === 'medical-restricted') ||
                  (activeStatusFilter === 'pending-or-prohibited' && data?.status === 'pending-or-prohibited');

                const fillColor = getStatusColor(data?.status, isHovered, isSelected);
                const opacity = matchesFilter ? 1 : 0.22;

                return (
                  <path
                    key={loc.id}
                    id={loc.id}
                    d={loc.path}
                    fill={fillColor}
                    stroke={isSelected ? '#f59e0b' : '#ffffff'}
                    strokeWidth={isSelected ? '2.8' : '1.1'}
                    strokeLinejoin="round"
                    style={{
                      opacity,
                      transition: 'fill 0.15s ease, opacity 0.2s ease, transform 0.15s ease',
                      cursor: 'pointer'
                    }}
                    className={`outline-none focus:outline-none transition-transform ${
                      isHovered ? 'filter drop-shadow-md' : ''
                    }`}
                    onClick={() => handleStateClick(stateId)}
                    onMouseMove={(e) => handleMouseMove(e, stateId)}
                    onMouseLeave={handleMouseLeave}
                    role="button"
                    tabIndex={0}
                    aria-label={`${loc.name}: ${data?.statusLabel || 'Cannabis Regulations'}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        handleStateClick(stateId);
                      }
                    }}
                  />
                );
              })}
            </g>
          </svg>
        </div>

        {/* Hover Floating Tooltip */}
        {hoveredStateData && tooltipPos && (
          <div
            className="absolute z-30 pointer-events-none transition-all duration-75 transform -translate-x-1/2"
            style={{
              left: `${tooltipPos.x}px`,
              top: `${tooltipPos.y}px`
            }}
          >
            <div className="bg-blue-950/95 backdrop-blur-md text-white p-3 rounded-xl shadow-xl border-2 border-red-500 w-64 text-left">
              <div className="flex items-center gap-2 pb-2 border-b border-white/15">
                <img
                  src={`https://flagcdn.com/w80/us-${hoveredStateData.id.toLowerCase()}.png`}
                  alt={`${hoveredStateData.name} Flag`}
                  className="w-6 h-4 object-cover rounded-xs border border-white/20 shrink-0 shadow-2xs"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="font-bold text-sm text-white truncate">
                  {hoveredStateData.name} ({hoveredStateData.id})
                </div>
              </div>

              <div className="mt-2 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-[11px]">Legal Status:</span>
                  <span
                    className={`font-black text-[11px] px-1.5 py-0.5 rounded ${
                      hoveredStateData.status === 'adult-and-medical'
                        ? 'bg-red-600 text-white'
                        : hoveredStateData.status === 'medical-comprehensive'
                        ? 'bg-blue-600 text-white'
                        : hoveredStateData.status === 'medical-restricted'
                        ? 'bg-slate-700 text-slate-200'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {hoveredStateData.statusLabel}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-[11px]">Reciprocity:</span>
                  <span className="font-semibold text-[11px] text-slate-200">
                    {hoveredStateData.reciprocity === 'full' ? 'Full Recognition' :
                     hoveredStateData.reciprocity === 'adult-use-access' ? 'Adult-Use 21+' :
                     hoveredStateData.reciprocity === 'temporary-permit' ? 'Visitor Pass' : 'None'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-[11px]">Possession:</span>
                  <span className="font-medium text-[11px] text-amber-300 truncate max-w-[140px]" title={hoveredStateData.possessionLimits}>
                    {hoveredStateData.possessionLimits}
                  </span>
                </div>
              </div>

              <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-red-300 font-bold">
                <span>👉 Click to view {hoveredStateData.name} regulations & site</span>
                <ArrowRight className="w-3 h-3 text-red-400" />
              </div>
            </div>
          </div>
        )}

        {/* Small Eastern States & Islands Accessible Strip */}
        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <MapPin className="w-3.5 h-3.5 text-red-600" />
              <span>Compact Jurisdictions & Islands (Quick Select):</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {denseStates.map((stId) => {
                const st = stateDataMap.get(stId);
                if (!st) return null;
                const isSelected = selectedStateId === stId;

                return (
                  <button
                    key={stId}
                    onClick={() => handleStateClick(stId)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-amber-400 text-blue-950 border-amber-500 shadow-xs scale-105'
                        : st.status === 'adult-and-medical'
                        ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-600 hover:text-white'
                        : st.status === 'medical-comprehensive'
                        ? 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-900 hover:text-white'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    <img
                      src={`https://flagcdn.com/w40/us-${stId.toLowerCase()}.png`}
                      alt={`${st.name} Flag`}
                      className="w-3.5 h-2.5 object-cover rounded-2xs shadow-2xs"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <span>{stId}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Map Footer: Color Coding Guide & Selected State Indicator */}
      <div className="bg-slate-100 px-5 py-3.5 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        {/* Color Legend */}
        <div className="flex flex-wrap items-center gap-4 text-slate-700 font-medium">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-sm bg-red-600 border border-red-700 shadow-2xs"></span>
            <span>Adult-Use & Medical ({stats.adultMedical})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-sm bg-blue-900 border border-blue-950 shadow-2xs"></span>
            <span>Medical Comprehensive ({stats.medicalOnly})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-sm bg-slate-600 border border-slate-700 shadow-2xs"></span>
            <span>Low-THC Only ({stats.restricted})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-sm bg-slate-400 border border-slate-500 shadow-2xs"></span>
            <span>Prohibited ({stats.prohibited})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-sm bg-amber-400 border border-amber-500 shadow-2xs"></span>
            <span className="font-bold text-blue-950">Selected State</span>
          </div>
        </div>

        {/* Selected or Hovered State Teaser */}
        {displayedState && (
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-slate-500 font-medium">Selected:</span>
            <span className="font-bold text-blue-950 flex items-center gap-1.5">
              <img
                src={`https://flagcdn.com/w40/us-${displayedState.id.toLowerCase()}.png`}
                alt=""
                className="w-4 h-2.5 object-cover rounded-2xs"
              />
              {displayedState.name} ({displayedState.id})
            </span>
            <button
              onClick={() => {
                if (onLaunchStateSite) {
                  onLaunchStateSite(displayedState.id);
                } else {
                  handleStateClick(displayedState.id);
                }
              }}
              className="ml-1 px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white font-bold cursor-pointer text-xs flex items-center gap-1 shadow-2xs transition-colors"
              title={`Launch ${displayedState.name} Site (usroute420.com/${displayedState.id})`}
            >
              <span>Launch {displayedState.name} Site (usroute420.com/{displayedState.id})</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
