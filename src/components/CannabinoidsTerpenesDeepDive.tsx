import React, { useState } from 'react';
import { 
  FlaskConical, 
  Sparkles, 
  Search, 
  Leaf, 
  Dna, 
  ShieldAlert, 
  CheckCircle2, 
  Info, 
  HelpCircle, 
  BookOpen, 
  Compass, 
  Moon, 
  Sun, 
  Activity, 
  Layers, 
  ExternalLink,
  ChevronDown,
  ArrowRight,
  Scale
} from 'lucide-react';

interface CannabinoidInfo {
  id: string;
  name: string;
  fullName: string;
  shortDesc: string;
  fullDesc: string;
  intoxicating: 'Intoxicating' | 'Non-Intoxicating' | 'Mild / Dose-Dependent' | 'Raw Precursor';
  imageUrl?: string;
  shoppingTip: string;
  researchFocus: string[];
  paLabelNote: string;
  keyEffects: string;
}

interface TerpeneInfo {
  id: string;
  name: string;
  aroma: string;
  naturalSources: string[];
  tone: 'Relaxing / Sedating' | 'Uplifting / Mood' | 'Focus & Clarity' | 'Calming / Anti-Anxiety' | 'Soothe & Digest';
  fullDesc: string;
  shoppingTip: string;
  boilingPoint: string;
  synergyWith: string;
}

export const CannabinoidsTerpenesDeepDive: React.FC = () => {
  const [activeTabSection, setActiveTabSection] = useState<'all' | 'cannabinoids' | 'terpenes' | 'strategy' | 'table'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEffectFilter, setSelectedEffectFilter] = useState<'All' | 'Sleep' | 'Daytime' | 'Pain/Relief' | 'Calm'>('All');

  const cannabinoids: CannabinoidInfo[] = [
    {
      id: 'thc',
      name: 'THC',
      fullName: 'Delta-9-Tetrahydrocannabinol',
      shortDesc: 'The primary intoxicating cannabinoid in cannabis that produces psychoactive effects and targeted symptom relief.',
      fullDesc: 'THC is the most well-known compound in cannabis. It binds directly to CB1 receptors in the central nervous system, which can alter perception, mood, appetite, sensory awareness, and muscle tension. While many patients seek THC for analgesia and mood elevation, higher levels can induce dizziness or anxiety in sensitive individuals.',
      intoxicating: 'Intoxicating',
      imageUrl: 'https://images.openai.com/static-rsc-4/x3E142YJ6gTx4j1FlLI8BgzL2cXhGb_7YsPJHPTpbCZMRvNEDxWNCC9TR5GOUftfNXU_2StPMUawmsjC5kpl4ozWlf04DxipF3Ot1_YrMOCsQYjtsq_g54K3ecLMI0EXLkVa45RJbxyUaC8j2E-bkyKZuJ86lcqrEO5q0T93JihTuTl4kVhJH-kW5Rr7ihv1?purpose=inline',
      shoppingTip: 'Check the THC percentage or milligrams per dose. Higher THC is not automatically better and may increase unwanted side effects like heart racing or paranoia. For daytime function, look for moderate potencies (12%-18%) or balanced CBD:THC products.',
      researchFocus: ['Pain perception & analgesia', 'Nausea & appetite stimulation', 'Muscle spasticity', 'Sleep onset'],
      paLabelNote: 'PA labels list active Delta-9 THC and THCA. On raw flower, Delta-9 THC is typically low (0.5% - 2%) until heated.',
      keyEffects: 'Euphoria, muscle relaxation, appetite stimulation, altered time perception.'
    },
    {
      id: 'cbd',
      name: 'CBD',
      fullName: 'Cannabidiol',
      shortDesc: 'A non-intoxicating cannabinoid renowned for calming nervous tension and mitigating THC intensity.',
      fullDesc: 'CBD does not typically cause the intoxicating "high" associated with THC. Instead, it modulates cannabinoid receptor activity, supports endogenous anandamide levels, and influences serotonin and vanilloid receptors. Purified CBD is an FDA-approved medicine for severe childhood epilepsy syndromes.',
      intoxicating: 'Non-Intoxicating',
      imageUrl: 'https://images.openai.com/static-rsc-4/9jl1VDETzb-8o29KC71gbeHxkbYx1PF7PtfvHuxqYJsQg_0tmjkRtLzz7dI1EvSQqTmgq01w2lCo9CFmk3-Lrj8Ws6CmlI1WlukqInczp1Wb_NQpxaJstEaKTnCfsdIuAfzZoJzco34ZUeRQB8jE4LXWdsjLzKp33DDuvFQGN-BY96obN7Z6NbBYVqbvt-0?purpose=inline',
      shoppingTip: 'Look at the ratio of CBD relative to THC (e.g., 1:1, 2:1, or 20:1). CBD buffers against THC-induced anxiety. Remember that CBD can inhibit liver CYP450 enzymes and interact with prescription medications (like blood thinners or seizure medications). Always disclose usage to your doctor.',
      researchFocus: ['Anxiety reduction & stress resilience', 'Neuroprotection & seizure control', 'Systemic inflammation', 'Easing THC-induced paranoia'],
      paLabelNote: 'Available in PA dispensaries as balanced flower, tinctures, lotions, transdermal patches, and RSO.',
      keyEffects: 'Calming, mental clarity, physical relaxation without intoxication.'
    },
    {
      id: 'cbg',
      name: 'CBG',
      fullName: 'Cannabigerol',
      shortDesc: 'The "mother cannabinoid" from which THC and CBD originate, being studied for inflammation and digestive support.',
      fullDesc: 'CBG is considered the chemical stem cell or precursor of all primary cannabinoids in the cannabis plant. By harvest time, mature plants often contain less than 1% CBG. Research is exploring its interaction with both CB1 and CB2 receptors, adrenergic receptors, and its potential role in gut health.',
      intoxicating: 'Non-Intoxicating',
      imageUrl: 'https://images.openai.com/static-rsc-4/5jQyL6WZH6CawcNbe5x29dM8dzVdiPTPsKKJ4HIndZhlAlb7Ro4XRYWqxdKeJWoK1UN-ESyd7C_kg7mFYEj3OWStB9YN1D1ivHTUh46vp2d04w4CRkSCCEdDn7Em2CAmmHlIduEiVoqadmKMykk0eZr72AEkKW8Dld3EMhy0W__LqXIx46ufRTxAcrWu6Nj1?purpose=inline',
      shoppingTip: 'Consider CBG a compound to learn about and experiment with, not a magical guarantee of a specific effect. In PA dispensaries, look for specialized tinctures or live resin carts fortified with 2%-5%+ CBG.',
      researchFocus: ['Gastrointestinal inflammation & IBD', 'Intraocular pressure & eye health', 'Neuroprotective signaling', 'Antibacterial activity'],
      paLabelNote: 'Listed under minor cannabinoids on PA lab certificates and dispensary menu lab panels.',
      keyEffects: 'Clear-headed focus, gut relaxation, non-drowsy physical ease.'
    },
    {
      id: 'cbn',
      name: 'CBN',
      fullName: 'Cannabinol',
      shortDesc: 'A mildly sedative cannabinoid formed as THC oxidizes and ages, popular in evening and sleep formulations.',
      fullDesc: 'CBN forms naturally over time when harvested cannabis is exposed to oxygen, UV light, and heat, causing Delta-9 THC to slowly degrade. While cannabis folklore often labels CBN as a potent knockout sedative, scientific clinical evidence suggests its sedative reputation stems primarily from its synergy with sedating terpenes like myrcene and linalool.',
      intoxicating: 'Mild / Dose-Dependent',
      imageUrl: 'https://images.openai.com/static-rsc-4/bq0WIFscL_8Tpb-iL6x-S_LbNevgQxmoxDqdbYrWK9nhw1ZGm1UEdiiE28T3fzv48xtIFg0aaqqp37IecBBoWvzXvkZZWbrY7JaIj9fjIwwkL7W_g7J828U6h1jPykm2IL06NG23vuqf2m72xNvLAhRAhwh02DmwQuzJOVjm9dA?purpose=inline',
      shoppingTip: "Don't assume a product will automatically make you sleepy just because it highlights CBN on the front label. Inspect the entire formulation: check whether it has a supportive terpene blend (Myrcene, Linalool) and whether THC is present.",
      researchFocus: ['Sleep latency & restorative rest', 'Synergistic sedation with THC', 'Muscle tension easing', 'Bone cell stimulation'],
      paLabelNote: 'Commonly formulated in specialized PA nighttime sleep drops, capsules, and evening vape blends.',
      keyEffects: 'Heavy eyelids, body tranquility, nighttime wind-down.'
    },
    {
      id: 'cbc',
      name: 'CBC',
      fullName: 'Cannabichromene',
      shortDesc: 'A non-intoxicating minor cannabinoid that amplifies the therapeutic entourage effect and brain plasticity.',
      fullDesc: 'CBC is one of the earliest cannabinoids discovered, yet it remains relatively understudied in human trials. It does not bind strongly to CB1 or CB2 receptors; instead, it binds with TRPA1 and TRPV1 channels (receptors involved in the transmission of pain and temperature signals).',
      intoxicating: 'Non-Intoxicating',
      imageUrl: 'https://images.openai.com/static-rsc-4/73D6hoLT5wC8TYoNd8366-4JwvoYdAnvnKUE10I4L8XLIHr6yvQPeuSGU2YuNQpF5qQZGcLMjjY5LczdmjCFqrwNy9UTB1YXZ-X9bkggaz0uDyOLOUwW3ojZQtpWWweXfXVaoe7o8Rs4v41ky4zMqAuEZrpYdbfNOROoOPAWJRBlYoEcp_mzD_hnAFVvKoE0?purpose=inline',
      shoppingTip: 'CBC frequently appears in full-spectrum and whole-plant extracts (like RSO). Its presence suggests a rich, diverse chemical profile, even though its individual contribution in isolation is still being researched.',
      researchFocus: ['Neurogenesis (growth of new neural cells)', 'Inflammatory cascade modulation', 'Mood & anti-depressive pathways', 'Skin health'],
      paLabelNote: 'Found naturally in fractional percentages (0.2% - 1.5%) in high-quality full-spectrum PA concentrates.',
      keyEffects: 'Mood uplift, gentle comfort, boosts entourage action of other cannabinoids.'
    },
    {
      id: 'thcv',
      name: 'THCV',
      fullName: 'Tetrahydrocannabivarin',
      shortDesc: 'A unique cannabinoid researched for daytime alertness, metabolic regulation, and appetite moderation.',
      fullDesc: 'THCV has a chemical structure closely related to THC (a 3-carbon propyl side chain instead of a 5-carbon pentyl chain). At low to moderate doses, it behaves as a CB1 antagonist, meaning it can actually block some intoxicating effects of THC and help suppress sudden appetite spikes (earning it the colloquial nickname "diet weed").',
      intoxicating: 'Mild / Dose-Dependent',
      imageUrl: 'https://images.openai.com/static-rsc-4/5hwqbJZwQWvvBXZ57mA4qH32xgq9NUuyPmodmFiCJhlCl0Er3zy_bUQHJUWPfK3PxHm-uwIEa21neCSQuIjf-DQdNckHbEnxDMjyLg3UGBP-ThRGzVxM1OLxrRsaz1XdEHOLzTq_VvG5mnxg8qZsUJu5LocS8JyS4fm2WMWku_bUILB6bhqNvG8559t8kBaB?purpose=inline',
      shoppingTip: 'If you want daytime mental clarity, energy, and zero sluggish "couch-lock," ask your dispensary staff for African landrace-derived strains (like Durban Poison) or specialized vape formulations showing >0.5% THCV.',
      researchFocus: ['Appetite suppression & satiety signaling', 'Blood sugar regulation & metabolic health', 'Panic disorder reduction', 'Tremor management'],
      paLabelNote: 'Prominently highlighted on PA lab labels in classic sativas like Durban, Novarine, and Pineapple Express.',
      keyEffects: 'Energy, razor-sharp focus, reduced snacking impulse, functional motivation.'
    },
    {
      id: 'thca',
      name: 'THCA',
      fullName: 'Tetrahydrocannabinolic Acid',
      shortDesc: 'The raw, non-psychoactive acid present in raw flower that converts into active THC when heated.',
      fullDesc: 'Living and freshly dried cannabis plants do not produce THC directly; they synthesize THCA. In its raw unheated form, THCA is too large to fit directly into CB1 brain receptors, so it causes zero intoxication. Heating it (smoking, vaping, or baking) strips away a carboxyl group in a process called decarboxylation.',
      intoxicating: 'Raw Precursor',
      shoppingTip: 'On PA dispensary menus, raw flower might show "THCA: 26.4%, THC: 0.8%". To estimate actual potency after vaporization, use the standard conversion formula: Active THC = THC + (THCA × 0.877). Raw THCA tinctures provide powerful relief without any head high.',
      researchFocus: ['Strong anti-nausea & antiemetic properties', 'Immune modulation', 'Joint and inflammatory comfort', 'Neuroprotective support'],
      paLabelNote: 'This is the main compound measured on raw dispensary flower and live resin extracts before heat is applied.',
      keyEffects: 'Non-intoxicating, cellular calm, joint ease, digestive comfort when consumed unheated.'
    },
    {
      id: 'cbda',
      name: 'CBDA',
      fullName: 'Cannabidiolic Acid',
      shortDesc: 'The raw acidic parent of CBD, showing potent interaction with serotonin 5-HT1A receptors in scientific studies.',
      fullDesc: 'CBDA is the direct precursor found in living hemp and high-CBD cannabis cultivars. Preclinical studies indicate that CBDA exhibits up to 100 times greater binding affinity for certain serotonin 5-HT1A receptors than activated CBD, making it of extreme interest for acute nausea and mood balance.',
      intoxicating: 'Raw Precursor',
      shoppingTip: 'Look for cold-pressed, raw hemp/cannabis tinctures or unheated whole-plant formulations if you wish to experience CBDA benefits without any psychoactive effects.',
      researchFocus: ['Potent anti-nausea & motion sensitivity', 'Serotonin receptor signaling', 'Selective COX-2 enzyme inhibition', 'Stress response'],
      paLabelNote: 'Present in high-CBD flower strains (like Harlequin, Remedy, and AC/DC) and cold-processed wellness tinctures.',
      keyEffects: 'Rapid stomach soothing, mental equilibrium, cooling bodily comfort.'
    }
  ];

  const terpenes: TerpeneInfo[] = [
    {
      id: 'myrcene',
      name: 'Beta-Myrcene',
      aroma: 'Earthy, herbal, ripe mango, cloves, musky forest floor',
      naturalSources: ['Mangoes', 'Hops', 'Lemongrass', 'Thyme', 'Bay leaves'],
      tone: 'Relaxing / Sedating',
      fullDesc: 'The most abundant terpene found in modern cannabis. Myrcene has been shown to increase the permeability of biological membranes, facilitating quicker cannabinoid absorption across the blood-brain barrier. High-myrcene strains (often >0.5% - 1%) are classic choices for nighttime relief.',
      shoppingTip: 'If a strain has more than 0.5% myrcene, anticipate heavier physical relaxation and potential drowsiness ("couch-lock"). Perfect for evening pain or insomnia.',
      boilingPoint: '332°F (167°C)',
      synergyWith: 'THC, CBN, and Linalool for deep, restful sleep.'
    },
    {
      id: 'limonene',
      name: 'D-Limonene',
      aroma: 'Bright citrus, lemon peel, sweet orange, grapefruit',
      naturalSources: ['Citrus fruit rinds', 'Juniper', 'Peppermint', 'Rosemary'],
      tone: 'Uplifting / Mood',
      fullDesc: 'A cheerful, aromatic monoterpene that readily crosses the blood-brain barrier to modulate serotonin and dopamine transmission. Limonene is also recognized for soothing gastrointestinal acidity and stress-induced tension.',
      shoppingTip: 'Strains testing high in limonene are ideal for daytime mood elevation, social confidence, and lifting mental fatigue without causing heavy physical grogginess.',
      boilingPoint: '349°F (176°C)',
      synergyWith: 'CBD and Pinene for clear-minded anxiety relief without sedation.'
    },
    {
      id: 'pinene',
      name: 'Alpha & Beta-Pinene',
      aroma: 'Fresh pine needles, rosemary, damp cedar, eucalyptus',
      naturalSources: ['Pine trees & conifers', 'Rosemary', 'Basil', 'Dill', 'Parsley'],
      tone: 'Focus & Clarity',
      fullDesc: 'The most common terpene in the natural botanical world. Pinene is an acetylcholinesterase inhibitor, meaning it helps preserve neurotransmitters crucial for memory and mental alertness. It also acts as a natural bronchodilator to support open breathing.',
      shoppingTip: 'If THC sometimes makes you forgetful or hazy, choose strains high in pinene. It helps counteract short-term memory blips while keeping you mentally alert.',
      boilingPoint: '311°F (155°C)',
      synergyWith: 'CBD and THCV for daytime work, creative tasks, and outdoor activity.'
    },
    {
      id: 'linalool',
      name: 'Linalool',
      aroma: 'Delicate floral, fresh lavender blossoms, sweet spring spice',
      naturalSources: ['Lavender', 'Sweet basil', 'Mint', 'Birch bark', 'Cinnamon'],
      tone: 'Calming / Anti-Anxiety',
      fullDesc: 'Widely recognized from centuries of lavender aromatherapy. Linalool exerts gentle calming actions on glutamate and GABA neurotransmitter systems, easing muscle contractions and reducing nervous apprehension.',
      shoppingTip: 'Look for strains with >0.2% - 0.5% linalool if your primary symptom is somatic anxiety, racing thoughts, panic sensitivity, or stress-related muscle tightness.',
      boilingPoint: '388°F (198°C)',
      synergyWith: 'CBD, CBN, and Myrcene for non-racing, serene tranquility.'
    },
    {
      id: 'caryophyllene',
      name: 'Beta-Caryophyllene',
      aroma: 'Cracked black pepper, spicy wood, clove, rich earthy warmth',
      naturalSources: ['Black peppercorns', 'Cloves', 'Cinnamon', 'Oregano', 'Allspice'],
      tone: 'Soothe & Digest',
      fullDesc: 'A fascinating "dietary cannabinoid." Beta-caryophyllene is the only known terpene capable of directly binding to human CB2 receptors (found primarily on immune cells and peripheral nerves), making it a potent anti-inflammatory agent that bypasses the psychoactive CB1 receptor entirely.',
      shoppingTip: 'An absolute superstar terpene for joint aches, arthritis, neuropathic discomfort, and stomach lining protection. Very common in potent PA extracts.',
      boilingPoint: '320°F (160°C)',
      synergyWith: 'CBG, CBD, and THC for physical inflammation and joint ease.'
    },
    {
      id: 'humulene',
      name: 'Alpha-Humulene',
      aroma: 'Earthy, dry wood, crisp hops, herbaceous autumn breeze',
      naturalSources: ['Hops (beer brewing)', 'Coriander', 'Sage', 'Ginseng'],
      tone: 'Soothe & Digest',
      fullDesc: 'An isomer of caryophyllene that works in tandem to inhibit inflammatory pathways. Interestingly, humulene has been studied for its potential anorectic (appetite suppressing) properties, often counteracting sudden snack cravings.',
      shoppingTip: 'Strains with prominent humulene are favored by patients dealing with chronic swelling or inflammatory bowel conditions who wish to avoid strong munchies.',
      boilingPoint: '223°F (106°C)',
      synergyWith: 'Beta-Caryophyllene and THCV for anti-inflammatory daytime comfort.'
    },
    {
      id: 'terpinolene',
      name: 'Terpinolene',
      aroma: 'Complex herbal, wildflowers, lilacs, pine needle, crisp citrus zest',
      naturalSources: ['Nutmeg', 'Tea tree', 'Lilacs', 'Apples', 'Cumin'],
      tone: 'Uplifting / Mood',
      fullDesc: 'A multidimensional, less common terpene found only in select sativa-leaning cultivars. Terpinolene creates a notably cerebral, energetic, and imaginative headspace. However, in patients prone to panic, high-terpinolene strains can feel overly stimulating.',
      shoppingTip: 'Proceed with awareness: patients who love terpinolene praise its invigorating creative spark, but sensitive new patients may find it too racier than a calming myrcene.',
      boilingPoint: '365°F (185°C)',
      synergyWith: 'THCV and Pinene for motivation, cleaning the house, or social events.'
    },
    {
      id: 'eucalyptol',
      name: 'Eucalyptol (Cineole)',
      aroma: 'Cool menthol, eucalyptus leaves, refreshing camphor, herbal tea',
      naturalSources: ['Eucalyptus', 'Bay leaves', 'Tea tree', 'Mugwort', 'Sage'],
      tone: 'Focus & Clarity',
      fullDesc: 'Known for its distinct cooling sensation, eucalyptol is commonly utilized in respiratory rubs. In cannabis, it produces a clear, refreshing sensation that expands sinus and bronchial passages and clears mental haze.',
      shoppingTip: 'Usually present in smaller fractions (0.05% - 0.2%), but even small amounts add a clean, crisp finish to vaporizer pulls and promote clear breathing.',
      boilingPoint: '349°F (176°C)',
      synergyWith: 'Pinene and Limonene for a refreshing head-clearing daytime vape.'
    }
  ];

  // Filtered lists
  const filteredCannabinoids = cannabinoids.filter(c => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = c.name.toLowerCase().includes(q) ||
      c.fullName.toLowerCase().includes(q) ||
      c.shortDesc.toLowerCase().includes(q) ||
      c.shoppingTip.toLowerCase().includes(q) ||
      c.keyEffects.toLowerCase().includes(q);

    if (!matchesSearch) return false;

    if (selectedEffectFilter === 'Sleep') {
      return c.id === 'cbn' || c.id === 'thc';
    }
    if (selectedEffectFilter === 'Daytime') {
      return c.id === 'thcv' || c.id === 'cbg' || c.id === 'cbd';
    }
    if (selectedEffectFilter === 'Pain/Relief') {
      return c.id === 'thc' || c.id === 'cbg' || c.id === 'cbd' || c.id === 'thca';
    }
    if (selectedEffectFilter === 'Calm') {
      return c.id === 'cbd' || c.id === 'cbg' || c.id === 'cbda';
    }
    return true;
  });

  const filteredTerpenes = terpenes.filter(t => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = t.name.toLowerCase().includes(q) ||
      t.aroma.toLowerCase().includes(q) ||
      t.tone.toLowerCase().includes(q) ||
      t.fullDesc.toLowerCase().includes(q) ||
      t.shoppingTip.toLowerCase().includes(q);

    if (!matchesSearch) return false;

    if (selectedEffectFilter === 'Sleep') {
      return t.id === 'myrcene' || t.id === 'linalool';
    }
    if (selectedEffectFilter === 'Daytime') {
      return t.id === 'limonene' || t.id === 'pinene' || t.id === 'terpinolene';
    }
    if (selectedEffectFilter === 'Pain/Relief') {
      return t.id === 'caryophyllene' || t.id === 'humulene' || t.id === 'myrcene';
    }
    if (selectedEffectFilter === 'Calm') {
      return t.id === 'linalool' || t.id === 'limonene';
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      
      {/* Hero Banner: Route 420 PA Blue & Yellow */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white rounded-3xl p-6 sm:p-12 shadow-xl border-b-4 border-yellow-400 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl space-y-5 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400 text-blue-950 text-xs font-black tracking-wider uppercase shadow-xs">
            <FlaskConical className="w-3.5 h-3.5 text-blue-950" />
            <span>Comprehensive Patient Reference</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-white tracking-tight leading-tight">
            A Patient-Friendly Guide to Cannabinoids & Terpenes
          </h1>

          <p className="text-blue-100 text-base sm:text-lg leading-relaxed">
            When shopping for medical marijuana in Pennsylvania, labels list cannabinoids, terpene profiles, THC percentages, and CBD content. These names can feel confusing at first, but understanding the basics empowers you to ask better questions and make confident, repeatable choices.
          </p>

          <div className="p-4 sm:p-5 rounded-2xl bg-blue-900/80 border border-blue-700/80 text-sm text-blue-100 flex items-start gap-3.5 shadow-xs">
            <Sparkles className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="text-yellow-300 font-bold block mb-1">
                The Golden Rule: You Don't Need to Memorize Everything!
              </strong>
              Start by understanding a few key terms, define the relief you’re seeking, and always take it <strong>Slow and Low</strong> as you discover what chemistry works best with your body.
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation Filter Bar */}
      <section className="bg-white rounded-2xl border-2 border-slate-200 p-4 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Compounds' },
              { id: 'cannabinoids', label: 'Cannabinoids (THC, CBD...)' },
              { id: 'terpenes', label: 'Terpenes (Myrcene...)' },
              { id: 'strategy', label: '4-Step Shopping Strategy' },
              { id: 'table', label: 'Quick Reference Matrix' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTabSection(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTabSection === tab.id
                    ? 'bg-blue-950 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-blue-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search compounds or effects..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:bg-white"
            />
          </div>
        </div>

        {/* Goal Quick Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-1">
            Goal Filter:
          </span>
          {[
            { id: 'All', label: 'All Symptoms' },
            { id: 'Sleep', label: '🌙 Evening & Sleep' },
            { id: 'Daytime', label: '☀️ Daytime & Energy' },
            { id: 'Pain/Relief', label: '🛡️ Joint & Pain Ease' },
            { id: 'Calm', label: '🌿 Anti-Anxiety & Calm' },
          ].map(filter => (
            <button
              key={filter.id}
              onClick={() => setSelectedEffectFilter(filter.id as any)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                selectedEffectFilter === filter.id
                  ? 'bg-yellow-400 text-blue-950 font-black shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
          {selectedEffectFilter !== 'All' && (
            <button
              onClick={() => setSelectedEffectFilter('All')}
              className="text-xs text-blue-900 underline font-medium cursor-pointer ml-2"
            >
              Reset Filter
            </button>
          )}
        </div>
      </section>

      {/* SECTION 1: MAIN CANNABINOIDS */}
      {(activeTabSection === 'all' || activeTabSection === 'cannabinoids') && (
        <section className="space-y-6">
          <div className="border-b-2 border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase bg-blue-100 text-blue-950">
                  Section 1
                </span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  The Primary Active Compounds
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-blue-950 mt-1">
                Main Cannabinoids
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md">
              Cannabinoids interact with your body's endocannabinoid system (ECS), modulating sleep, pain signaling, inflammation, and mood.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCannabinoids.map(cannabinoid => (
              <div 
                key={cannabinoid.id}
                className="bg-white rounded-2xl border-2 border-slate-200 overflow-hidden shadow-xs hover:border-blue-900 transition-all flex flex-col"
              >
                {/* Header row */}
                <div className="p-5 sm:p-6 bg-slate-50/80 border-b border-slate-200 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-2xl font-black text-blue-950 tracking-tight font-serif">
                        {cannabinoid.name}
                      </span>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        cannabinoid.intoxicating === 'Intoxicating'
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : cannabinoid.intoxicating === 'Non-Intoxicating'
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : cannabinoid.intoxicating === 'Raw Precursor'
                          ? 'bg-blue-100 text-blue-900 border border-blue-300'
                          : 'bg-purple-100 text-purple-900 border border-purple-300'
                      }`}>
                        {cannabinoid.intoxicating}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-500">
                      {cannabinoid.fullName}
                    </p>
                  </div>

                  {/* Chemical Icon / Diagram Thumbnail */}
                  {cannabinoid.imageUrl ? (
                    <div className="relative group shrink-0">
                      <img 
                        src={cannabinoid.imageUrl} 
                        alt={`${cannabinoid.name} chemical molecular structure`} 
                        className="w-16 h-16 sm:w-20 sm:h-20 object-contain rounded-lg border border-slate-200 bg-white p-1 shadow-2xs group-hover:scale-105 transition-transform"
                        onError={(e) => {
                          // Hide broken image and replace with icon badge if remote OpenAI link expires
                          (e.currentTarget as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-900 shrink-0">
                      <Dna className="w-6 h-6 text-blue-900" />
                    </div>
                  )}
                </div>

                {/* Body content */}
                <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {cannabinoid.fullDesc}
                    </p>

                    {/* Research Focus tags */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        Studied Potential:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {cannabinoid.researchFocus.map((focus, i) => (
                          <span 
                            key={i} 
                            className="inline-flex items-center text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200"
                          >
                            <CheckCircle2 className="w-3 h-3 text-emerald-600 mr-1.5 shrink-0" />
                            {focus}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Shopping Tip Callout Box */}
                  <div className="mt-4 p-4 rounded-xl bg-amber-50/90 border border-amber-200 text-xs text-amber-950 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-amber-900 uppercase tracking-wide">
                      <Info className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>Shopping Tip:</span>
                    </div>
                    <p className="leading-relaxed text-amber-900">
                      {cannabinoid.shoppingTip}
                    </p>
                    <p className="text-[11px] text-amber-800/80 pt-1 border-t border-amber-200/60 font-medium">
                      <strong>PA Label Note:</strong> {cannabinoid.paLabelNote}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 2: MAIN TERPENES */}
      {(activeTabSection === 'all' || activeTabSection === 'terpenes') && (
        <section className="space-y-6">
          <div className="border-b-2 border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black uppercase bg-yellow-400 text-blue-950">
                  Section 2
                </span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  The Aromatics of Cannabis
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-black text-blue-950 mt-1">
                Main Terpenes & The Entourage Effect
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md">
              Terpenes are natural aromatic oils produced in trichomes that give strains their fragrance and steer bodily effects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredTerpenes.map(terpene => (
              <div 
                key={terpene.id}
                className="bg-white rounded-2xl border-2 border-slate-200 p-5 shadow-xs hover:border-yellow-500 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  {/* Badge & Name */}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif font-black text-lg text-blue-950">
                      {terpene.name}
                    </h3>
                    <span className="p-1 rounded-lg bg-yellow-100 text-yellow-800">
                      <Leaf className="w-4 h-4" />
                    </span>
                  </div>

                  <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-md ${
                    terpene.tone === 'Relaxing / Sedating'
                      ? 'bg-indigo-100 text-indigo-900 border border-indigo-200'
                      : terpene.tone === 'Uplifting / Mood'
                      ? 'bg-amber-100 text-amber-900 border border-amber-200'
                      : terpene.tone === 'Focus & Clarity'
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                      : 'bg-rose-100 text-rose-900 border border-rose-200'
                  }`}>
                    {terpene.tone}
                  </span>

                  {/* Aroma Profile */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Aroma & Taste:
                    </span>
                    <p className="text-xs text-slate-800 font-medium leading-snug">
                      {terpene.aroma}
                    </p>
                  </div>

                  {/* Natural Sources */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Also Found In Nature:
                    </span>
                    <p className="text-xs text-slate-600">
                      {terpene.naturalSources.join(', ')}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    {terpene.fullDesc}
                  </p>
                </div>

                {/* Shopping Tip Card */}
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] space-y-1 text-slate-700">
                    <strong className="text-blue-950 block font-bold">Shopping Tip:</strong>
                    <p>{terpene.shoppingTip}</p>
                  </div>
                  
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold px-1">
                    <span>Boil: {terpene.boilingPoint}</span>
                    <span>Synergy: {terpene.synergyWith.split(' ')[0]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: 4-STEP SHOPPING STRATEGY */}
      {(activeTabSection === 'all' || activeTabSection === 'strategy') && (
        <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border-t-4 border-yellow-400 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="px-3 py-1 rounded-full bg-yellow-400 text-blue-950 text-xs font-black uppercase tracking-wider">
              Section 3: Practical Checklist
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-white">
              The 4-Step Patient Shopping Strategy
            </h2>
            <p className="text-blue-200 text-sm">
              Use this quick framework whenever reviewing dispensary menus or discussing options with a Pennsylvania pharmacist.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 space-y-3">
              <div className="w-9 h-9 rounded-xl bg-yellow-400 text-blue-950 font-black flex items-center justify-center text-base shadow-sm">
                1
              </div>
              <h3 className="font-serif font-bold text-lg text-white">
                Clarify Your Goal & Timing
              </h3>
              <p className="text-xs text-blue-100 leading-relaxed">
                Are you looking for rapid relief to fall asleep at night, or non-intoxicating support so you can work and care for your family during the daytime? Your goal dictates whether you choose sedating (Myrcene/CBN) or invigorating (Limonene/Pinene/CBD) profiles.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 space-y-3">
              <div className="w-9 h-9 rounded-xl bg-yellow-400 text-blue-950 font-black flex items-center justify-center text-base shadow-sm">
                2
              </div>
              <h3 className="font-serif font-bold text-lg text-white">
                Choose Cannabinoid Baseline
              </h3>
              <p className="text-xs text-blue-100 leading-relaxed">
                Check the THC:CBD ratio. If you are new or sensitive to anxiety, pick a balanced 1:1 formulation or high-CBD tincture. If seeking strong pain or sleep support, check Delta-9 THC / THCA content and verify moderate dosages (5mg - 10mg).
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 space-y-3">
              <div className="w-9 h-9 rounded-xl bg-yellow-400 text-blue-950 font-black flex items-center justify-center text-base shadow-sm">
                3
              </div>
              <h3 className="font-serif font-bold text-lg text-white">
                Inspect Terpene Percentages
              </h3>
              <p className="text-xs text-blue-100 leading-relaxed">
                In PA, lab stickers show exact terpene fractions. Total terpene content typically ranges from 1.0% to 3.5%+. Check the top two or three terpenes: Myrcene promotes sleep; Caryophyllene relieves pain; Limonene uplifts mood; Pinene guards focus.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 space-y-3">
              <div className="w-9 h-9 rounded-xl bg-yellow-400 text-blue-950 font-black flex items-center justify-center text-base shadow-sm">
                4
              </div>
              <h3 className="font-serif font-bold text-lg text-white">
                Start Low, Go Slow & Log
              </h3>
              <p className="text-xs text-blue-100 leading-relaxed">
                Begin with a single low dose (e.g. 1 puff of a vaporizer or 2.5mg-5mg of tincture) and wait the full onset period (15 mins for vapor, 90 mins for ingestibles). Record the strain, dose, and response in your Route 420 Patient Journal.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4: QUICK REFERENCE COMPARISON MATRIX */}
      {(activeTabSection === 'all' || activeTabSection === 'table') && (
        <section className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-bold text-blue-950 uppercase tracking-wider">
                Section 4: Master Table
              </span>
              <h2 className="text-2xl font-serif font-bold text-slate-900">
                Quick-Reference Comparison Matrix
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Side-by-side comparison of active compounds, effects, and shopping guidelines.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 border-b-2 border-slate-300 text-slate-700 uppercase font-black tracking-wider">
                  <th className="py-3 px-4">Compound</th>
                  <th className="py-3 px-3">Class</th>
                  <th className="py-3 px-4">Primary Aroma / Source</th>
                  <th className="py-3 px-4">Target Physiological Effects</th>
                  <th className="py-3 px-4">Key Patient Shopping Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                {/* THC */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-blue-950">THC</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">Cannabinoid</span></td>
                  <td className="py-3 px-4">Cannabis trichomes</td>
                  <td className="py-3 px-4">Psychoactive, deep pain relief, appetite, sleep</td>
                  <td className="py-3 px-4">High THC ≠ automatically better. Moderate first.</td>
                </tr>
                {/* CBD */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-blue-950">CBD</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold">Cannabinoid</span></td>
                  <td className="py-3 px-4">Cannabis / Hemp flower</td>
                  <td className="py-3 px-4">Non-intoxicating calm, anti-inflammatory, eases anxiety</td>
                  <td className="py-3 px-4">Check CBD:THC ratio. Disclose med interactions.</td>
                </tr>
                {/* CBG */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-blue-950">CBG</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold">Cannabinoid</span></td>
                  <td className="py-3 px-4">Stem cell precursor in young plants</td>
                  <td className="py-3 px-4">Gut health, daytime mental focus, neurosupport</td>
                  <td className="py-3 px-4">Look for specialized live extracts with 2%-5%+ CBG.</td>
                </tr>
                {/* CBN */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-blue-950">CBN</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-900 font-bold">Cannabinoid</span></td>
                  <td className="py-3 px-4">Aged, oxidized THC</td>
                  <td className="py-3 px-4">Gentle nighttime sedation when paired with terpenes</td>
                  <td className="py-3 px-4">Check full formula; don't assume sleep from CBN alone.</td>
                </tr>
                {/* THCV */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-blue-950">THCV</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-purple-100 text-purple-900 font-bold">Cannabinoid</span></td>
                  <td className="py-3 px-4">African landrace sativas (Durban)</td>
                  <td className="py-3 px-4">Alertness, energy, appetite moderation</td>
                  <td className="py-3 px-4">Sought for daytime clarity and hunger management.</td>
                </tr>
                {/* Beta-Myrcene */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-blue-950">Beta-Myrcene</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-900 font-bold">Terpene</span></td>
                  <td className="py-3 px-4">Mangoes, hops, cloves, lemongrass</td>
                  <td className="py-3 px-4">Heavy physical relaxation, sedation ("couch-lock")</td>
                  <td className="py-3 px-4">&gt;0.5% Myrcene suggests strong nighttime effects.</td>
                </tr>
                {/* D-Limonene */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-blue-950">D-Limonene</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-900 font-bold">Terpene</span></td>
                  <td className="py-3 px-4">Lemon rinds, oranges, grapefruit</td>
                  <td className="py-3 px-4">Mood elevation, stress reduction, digestive ease</td>
                  <td className="py-3 px-4">Great for combating depression and day fatigue.</td>
                </tr>
                {/* Alpha-Pinene */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-blue-950">Alpha-Pinene</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-900 font-bold">Terpene</span></td>
                  <td className="py-3 px-4">Pine needles, rosemary, damp cedar</td>
                  <td className="py-3 px-4">Mental alertness, counteracts THC memory fog</td>
                  <td className="py-3 px-4">Select for focused daytime tasks and open breathing.</td>
                </tr>
                {/* Linalool */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-blue-950">Linalool</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-900 font-bold">Terpene</span></td>
                  <td className="py-3 px-4">Lavender blossoms, sweet spice</td>
                  <td className="py-3 px-4">Anti-anxiety, nervous system quiet, muscle ease</td>
                  <td className="py-3 px-4">Look for &gt;0.2% if sensitive to THC nervousness.</td>
                </tr>
                {/* Beta-Caryophyllene */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-blue-950">Beta-Caryophyllene</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-900 font-bold">Terpene</span></td>
                  <td className="py-3 px-4">Black pepper, cloves, cinnamon</td>
                  <td className="py-3 px-4">Binds to CB2 receptors; potent joint/pain relief</td>
                  <td className="py-3 px-4">Superstar for arthritis, inflammation, and gut ease.</td>
                </tr>
                {/* Terpinolene */}
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-blue-950">Terpinolene</td>
                  <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-900 font-bold">Terpene</span></td>
                  <td className="py-3 px-4">Lilacs, nutmeg, tea tree, apples</td>
                  <td className="py-3 px-4">Vibrant cerebral energy, creative spark</td>
                  <td className="py-3 px-4">Use caution if prone to anxiety or racing thoughts.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* SECTION 5: QUESTIONS TO ASK YOUR DISPENSARY CONSULTANT */}
      <section className="bg-yellow-50 rounded-3xl border-2 border-yellow-300 p-6 sm:p-10 space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-yellow-400 text-blue-950 flex items-center justify-center shrink-0 shadow-xs">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-serif font-black text-blue-950">
              Questions to Ask During Your Dispensary Consultation
            </h2>
            <p className="text-xs sm:text-sm text-yellow-950 mt-1">
              Pennsylvania dispensaries employ certified pharmacists or knowledgeable patient care advocates. Bring these questions with you!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="bg-white p-4 rounded-xl border border-yellow-200 space-y-1.5 shadow-2xs">
            <span className="font-bold text-blue-950 block">1. Total Terpene Content:</span>
            <p className="text-slate-600">
              "What is the total terpene percentage of this batch, and which specific terpenes make up the top three concentrations?"
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-yellow-200 space-y-1.5 shadow-2xs">
            <span className="font-bold text-blue-950 block">2. Preventing Anxiety Spikes:</span>
            <p className="text-slate-600">
              "I am sensitive to feeling jittery or nervous. Which strains have high Caryophyllene, Linalool, or CBD to cushion the THC?"
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-yellow-200 space-y-1.5 shadow-2xs">
            <span className="font-bold text-blue-950 block">3. True Nighttime Relief:</span>
            <p className="text-slate-600">
              "I have trouble staying asleep through the night. Do you carry a product with elevated Myrcene and CBN rather than high THC alone?"
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-yellow-200 space-y-1.5 shadow-2xs">
            <span className="font-bold text-blue-950 block">4. Prescription Safety:</span>
            <p className="text-slate-600">
              "I take daily prescription medications. Could the dispensary pharmacist review my list for potential CYP450 enzyme interactions with CBD or THC?"
            </p>
          </div>
        </div>
      </section>

      {/* Pennsylvania Legal & Health Reminder Box */}
      <section className="bg-slate-100 rounded-2xl p-5 border border-slate-300 text-xs text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-blue-900 shrink-0" />
          <p>
            <strong>Pennsylvania Patient Reminder:</strong> Keep all medical cannabis products sealed in original dispensary packaging with patient barcode labels intact. During vehicular transit, keep exit bags secured in your trunk.
          </p>
        </div>
        <span className="text-[11px] font-bold text-blue-950 whitespace-nowrap bg-white px-3 py-1.5 rounded-lg border border-slate-200">
          35 P.S. § 10231.101 et seq.
        </span>
      </section>

    </div>
  );
};
