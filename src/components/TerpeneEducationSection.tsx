import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Flame, 
  Thermometer, 
  FileText, 
  ShoppingBag, 
  ArrowRight, 
  Info, 
  CheckCircle2, 
  Heart, 
  Tag, 
  Layers,
  Leaf,
  Activity,
  ChevronRight
} from 'lucide-react';
import { TERPENES_GUIDE, TerpeneGuideItem } from '../data/patientGuide';

interface TerpeneEducationSectionProps {
  setActiveTab: (tab: string) => void;
}

export const TerpeneEducationSection: React.FC<TerpeneEducationSectionProps> = ({ setActiveTab }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTerpeneId, setActiveTerpeneId] = useState<string>(TERPENES_GUIDE[0].id);

  const categories = [
    'All',
    'Sedating / Relaxing',
    'Anti-Inflammatory / Pain',
    'Uplifting / Mood',
    'Focus & Clarity',
    'Calming / Anti-Anxiety'
  ];

  const filteredTerpenes = TERPENES_GUIDE.filter((t) => {
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      t.name.toLowerCase().includes(q) ||
      t.dominantAroma.toLowerCase().includes(q) ||
      t.primaryBenefits.toLowerCase().includes(q) ||
      t.recommendedFor.toLowerCase().includes(q) ||
      t.famousPaStrains.some(s => s.toLowerCase().includes(q)) ||
      t.symptoms.some(s => s.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const activeTerpene = TERPENES_GUIDE.find(t => t.id === activeTerpeneId) || TERPENES_GUIDE[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Hero Banner: Pennsylvania Blue & Gold */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white rounded-2xl p-6 sm:p-10 shadow-xl border-b-4 border-yellow-400 relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-yellow-400 text-blue-950 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-blue-950" />
            <span>Pennsylvania Medical Cannabis Science</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white tracking-tight leading-tight">
            Terpene Education: The Science Behind Your Relief
          </h1>

          <p className="text-blue-100 text-base sm:text-lg leading-relaxed">
            In Pennsylvania, product labels tell you much more than just "Indica" or "Sativa." 
            <strong> Terpenes</strong> are the natural aromatic compounds that steer the medicinal effects of cannabis, creating what scientists call the <em>Entourage Effect</em>.
          </p>

          <div className="p-4 rounded-xl bg-blue-900/80 border border-blue-700/80 text-xs text-blue-100 flex items-start gap-3">
            <Info className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="text-white block mb-0.5 font-bold">Why PA Patients Look at Terpenes First:</strong>
              Two strains with the exact same 25% THC can feel completely different. One packed with <strong>Myrcene</strong> may put you to sleep, while one rich in <strong>Terpinolene</strong> and <strong>Pinene</strong> can keep you alert and focused.
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Symptom & Terpene Explorer */}
      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
              Interactive Guide
            </span>
            <h2 className="text-2xl font-serif font-bold text-slate-900">
              Explore Common PA Terpenes by Effect & Symptom
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Select an effect category or search by symptom (e.g. "pain", "sleep", "anxiety", or "citrus").
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search terpenes, symptoms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-lg border-2 border-slate-300 text-xs sm:text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-900 text-yellow-300 shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 2-Column Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          
          {/* Left Column: Terpene Selection List */}
          <div className="lg:col-span-5 space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
            {filteredTerpenes.map((terp) => {
              const isSelected = terp.id === activeTerpene.id;
              return (
                <div
                  key={terp.id}
                  onClick={() => setActiveTerpeneId(terp.id)}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/90 border-blue-900 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-blue-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-serif font-bold text-slate-900 text-base">
                      {terp.name}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-yellow-100 text-blue-950 border border-yellow-300">
                      {terp.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono mb-1">
                    Say: {terp.pronunciation}
                  </p>
                  <p className="text-xs text-slate-600 line-clamp-1 mb-2">
                    <strong>Aroma:</strong> {terp.dominantAroma}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {terp.symptoms.slice(0, 3).map((s, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-700 rounded font-medium">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

            {filteredTerpenes.length === 0 && (
              <div className="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-xl">
                No terpenes found matching your search. Try adjusting keywords.
              </div>
            )}
          </div>

          {/* Right Column: In-Depth Spotlight for Selected Terpene */}
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl border-2 border-slate-200 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
                  {activeTerpene.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-black text-slate-900">
                  {activeTerpene.name}
                </h3>
                <p className="text-xs text-slate-500 font-mono">
                  Pronounced: <span className="text-slate-800 font-bold">{activeTerpene.pronunciation}</span>
                </p>
              </div>

              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase font-bold text-slate-400">Vaporization Point</span>
                <span className="text-xs font-mono font-bold text-blue-950 bg-yellow-300 px-2.5 py-1 rounded-md border border-yellow-400">
                  {activeTerpene.boilingPoint}
                </span>
                <span className="text-[10px] text-slate-500 mt-0.5">{activeTerpene.vapeTempCategory}</span>
              </div>
            </div>

            {/* Aroma and Natural Sources */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Dominant Scent & Flavor
                </span>
                <span className="font-semibold text-slate-900">{activeTerpene.dominantAroma}</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-slate-200">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Found in Other Plants
                </span>
                <span className="font-semibold text-slate-900">{activeTerpene.foundInNature}</span>
              </div>
            </div>

            {/* Therapeutic Benefits */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Therapeutic Benefits & Mechanisms
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-white p-3.5 rounded-xl border border-slate-200">
                {activeTerpene.primaryBenefits}
              </p>
            </div>

            {/* Target Symptoms */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Common Patient Applications
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeTerpene.symptoms.map((s, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-lg bg-blue-100 text-blue-900 font-bold border border-blue-200">
                    ✓ {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Famous Pennsylvania Strains */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Known High-{activeTerpene.name} Cultivars in PA
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeTerpene.famousPaStrains.map((strain, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-lg bg-yellow-100 text-blue-950 font-bold border border-yellow-300">
                    {strain}
                  </span>
                ))}
              </div>
            </div>

            {/* Patient Tip Box */}
            <div className="p-4 rounded-xl bg-blue-950 text-white text-xs space-y-1 border-2 border-yellow-400">
              <span className="text-yellow-400 font-bold uppercase tracking-wider text-[10px] block">
                Route 420 Patient Tip
              </span>
              <p className="text-blue-100 leading-relaxed">
                {activeTerpene.patientTip}
              </p>
            </div>

            {/* Actions for this terpene */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setActiveTab('menus')}
                className="px-4 py-2 rounded-lg bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-yellow-400" />
                <span>Search Menu for {activeTerpene.name}</span>
              </button>

              <button
                onClick={() => setActiveTab('cheat-sheet')}
                className="px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold text-xs transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-blue-900" />
                <span>Log Experience in Cheat Sheet</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* How to Read a Pennsylvania State Compliance Label */}
      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-900">
            Real-World Guidance
          </span>
          <h2 className="text-2xl font-serif font-bold text-slate-900 mt-0.5">
            How to Read Terpenes on a Pennsylvania Dispensary Label
          </h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Every legal medical marijuana product sold in Pennsylvania is tracked seed-to-sale and includes an independent lab Certificate of Analysis (COA) printed on the container. Here is what to look for:
          </p>
        </div>

        {/* Mock Pennsylvania Compliance Sticker */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          <div className="md:col-span-6 bg-slate-900 text-white rounded-xl p-5 border-2 border-yellow-400 font-mono text-xs shadow-md space-y-3">
            <div className="border-b border-slate-700 pb-2 flex justify-between items-center text-[11px]">
              <span className="font-bold text-yellow-400">PA DOH COMPLIANT MEDICAL CANNABIS</span>
              <span className="text-slate-400">BATCH: #2409-GTI-01</span>
            </div>

            <div>
              <div className="text-base font-bold text-white font-sans">LA BAKER (WHOLE FLOWER)</div>
              <div className="text-[10px] text-slate-400">GROWER-PROCESSOR: HOLISTIC FARMS PA</div>
            </div>

            {/* Cannabinoids */}
            <div className="grid grid-cols-3 gap-2 bg-slate-800 p-2 rounded text-[11px]">
              <div>
                <span className="text-slate-400 block text-[9px]">THCA:</span>
                <span className="font-bold text-white">28.40%</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[9px]">THC (ACTIVATED):</span>
                <span className="font-bold text-white">1.40%</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[9px]">CBDA:</span>
                <span className="font-bold text-white">0.08%</span>
              </div>
            </div>

            {/* Terpene Profile */}
            <div className="space-y-1 pt-1">
              <span className="text-yellow-400 font-bold text-[10px] uppercase block tracking-wider">
                CERTIFIED TERPENE PROFILE (TOTAL: 3.14%)
              </span>
              <div className="space-y-0.5 text-[11px]">
                <div className="flex justify-between border-b border-slate-800 py-0.5">
                  <span className="text-blue-300">b-Caryophyllene</span>
                  <span className="font-bold text-white">1.12% (High)</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 py-0.5">
                  <span className="text-blue-300">d-Limonene</span>
                  <span className="font-bold text-white">0.94% (High)</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 py-0.5">
                  <span className="text-blue-300">Linalool</span>
                  <span className="font-bold text-white">0.58% (Moderate)</span>
                </div>
                <div className="flex justify-between py-0.5">
                  <span className="text-blue-300">Humulene</span>
                  <span className="font-bold text-white">0.50% (Moderate)</span>
                </div>
              </div>
            </div>

            <div className="text-[9px] text-slate-400 border-t border-slate-700 pt-2 italic">
              Act 16: For administration by dry herb vaporization only. Prohibited for combustion.
            </div>
          </div>

          <div className="md:col-span-6 space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <h3 className="font-serif font-bold text-slate-900 text-base">
              Key Numbers to Remember:
            </h3>
            
            <div className="space-y-2">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <strong className="text-blue-900 block text-xs">Total Terpenes (1.5% to 4.5%+)</strong>
                <p className="text-xs text-slate-600">
                  Most dry flower sits between 1.0% and 3.5% total terpenes. Concentrates and live resin cartridges can reach 5% to 12% total terpenes. Higher terpene percentages usually correlate with richer flavor and stronger entourage effects.
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <strong className="text-blue-900 block text-xs">Dominant Terpene (&gt; 0.5% - 1.0%)</strong>
                <p className="text-xs text-slate-600">
                  If an individual terpene exceeds 0.5% to 1.0%, its specific therapeutic traits (like Myrcene's sedation or Caryophyllene's pain relief) will strongly influence your physical and mental response.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Pennsylvania Vaporizer Temperature Guide */}
      <section className="bg-slate-50 rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center gap-2 text-blue-900 text-xs font-bold uppercase tracking-wider">
          <Thermometer className="w-4 h-4 text-yellow-600" />
          <span>PA Act 16 Requirement • Dry Herb Vaporizer Dial-In</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          Temperature Guide: Unlocking Each Terpene
        </h2>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
          Pennsylvania law requires patients to use dry herb vaporizers instead of burning flower. 
          Vaporizers allow you to select specific temperatures to boil individual terpenes and cannabinoids without creating carcinogens or carbon monoxide.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Low Temp */}
          <div className="bg-white rounded-xl p-5 border-2 border-slate-200 space-y-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-900">
              Low Temp
            </span>
            <div className="text-xl font-serif font-bold text-slate-900">
              310°F – 345°F (154°C – 174°C)
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Activates:</strong> Pinene, Caryophyllene, Humulene, Bisabolol, and Ocimene.
            </p>
            <div className="text-xs text-blue-900 font-semibold pt-1 border-t border-slate-100">
              Best for: Maximum citrus and pine flavor, morning clarity, zero harshness, mild daytime symptomatic relief.
            </div>
          </div>

          {/* Medium Temp */}
          <div className="bg-white rounded-xl p-5 border-2 border-yellow-300 space-y-2 shadow-xs">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-yellow-400 text-blue-950 font-black">
              Medium Temp (Recommended)
            </span>
            <div className="text-xl font-serif font-bold text-slate-900">
              350°F – 380°F (177°C – 193°C)
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Activates:</strong> Myrcene, Limonene, Terpinolene, and full THC activation.
            </p>
            <div className="text-xs text-blue-900 font-semibold pt-1 border-t border-slate-100">
              Best for: Balanced relief, easing social tension, moderate chronic pain relief with pleasant vapor density.
            </div>
          </div>

          {/* High Temp */}
          <div className="bg-white rounded-xl p-5 border-2 border-slate-200 space-y-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-900">
              High Temp
            </span>
            <div className="text-xl font-serif font-bold text-slate-900">
              385°F – 415°F (196°C – 213°C)
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              <strong>Activates:</strong> Linalool, CBN (cannabinol), and full cannabinoid extraction.
            </p>
            <div className="text-xs text-blue-900 font-semibold pt-1 border-t border-slate-100">
              Best for: Deep bedtime sedation, heavy muscle spasticity, and severe nighttime pain management.
            </div>
          </div>

        </div>
      </section>

      {/* Next Steps Banner */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 text-center space-y-4 border-2 border-yellow-400">
        <h3 className="text-2xl font-serif font-bold text-white">
          Ready to Find Products with These Terpenes?
        </h3>
        <p className="text-blue-200 text-sm max-w-xl mx-auto">
          Explore local Pennsylvania dispensary menus and filter products by their dominant terpene profiles and tested potencies.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setActiveTab('menus')}
            className="px-6 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-blue-950" />
            <span>Browse Local Menus</span>
          </button>
          <button
            onClick={() => setActiveTab('cheat-sheet')}
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors border border-white/20 cursor-pointer"
          >
            <FileText className="w-4 h-4 text-yellow-400" />
            <span>Open Patient Cheat Sheet</span>
          </button>
        </div>
      </section>

    </div>
  );
};
