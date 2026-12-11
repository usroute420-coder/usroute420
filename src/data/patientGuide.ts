export interface TerpeneGuideItem {
  id: string;
  name: string;
  pronunciation: string;
  category: 'Sedating / Relaxing' | 'Anti-Inflammatory / Pain' | 'Uplifting / Mood' | 'Focus & Clarity' | 'Calming / Anti-Anxiety';
  dominantAroma: string;
  foundInNature: string;
  primaryBenefits: string;
  recommendedFor: string;
  boilingPoint: string;
  vapeTempCategory: 'Low (310°F - 340°F)' | 'Medium (345°F - 380°F)' | 'High (385°F - 410°F)';
  famousPaStrains: string[];
  patientTip: string;
  symptoms: string[];
}

export const TERPENES_GUIDE: TerpeneGuideItem[] = [
  {
    id: 'myrcene',
    name: 'Myrcene',
    pronunciation: 'MYR-seen',
    category: 'Sedating / Relaxing',
    dominantAroma: 'Earthy, ripe mango, cloves, musky herbs',
    foundInNature: 'Mangoes, lemongrass, thyme, hops, bay leaves',
    primaryBenefits: 'Powerful physical muscle relaxation, sedative ("couch-lock"), analgesic pain relief. Enhances how easily cannabinoids cross the blood-brain barrier.',
    recommendedFor: 'Evening rest, severe insomnia, muscle spasticity, intractable chronic pain',
    boilingPoint: '334°F (168°C)',
    vapeTempCategory: 'Low (310°F - 340°F)',
    famousPaStrains: ['Bio Jesus (Cresco)', 'OG 18 (Cresco)', 'African Thai #15 (Prime)', 'Brownie Scout (GTI/Rythm)'],
    patientTip: 'Strains with >1.0% Myrcene tend to be heavily sedating and are best saved for evening or bedtime routines.',
    symptoms: ['Insomnia', 'Muscle Spasms', 'Severe Pain', 'Restlessness']
  },
  {
    id: 'caryophyllene',
    name: 'Beta-Caryophyllene',
    pronunciation: 'carry-OFF-uh-leen',
    category: 'Anti-Inflammatory / Pain',
    dominantAroma: 'Peppery, spicy, woody, clove, cracked black pepper',
    foundInNature: 'Black pepper, cloves, rosemary, cinnamon, basil',
    primaryBenefits: 'The only known terpene that acts directly as a cannabinoid by binding to CB2 immune receptors. Exceptional anti-inflammatory, gut-protective, and neuropathic pain soother without psychoactive intoxication.',
    recommendedFor: 'Arthritis, inflammatory bowel conditions (IBD/Crohn’s), neuropathic pain, fibromyalgia',
    boilingPoint: '266°F (130°C)',
    vapeTempCategory: 'Low (310°F - 340°F)',
    famousPaStrains: ['LA Baker (Garcia)', 'Animal Face (Rythm)', 'GG#4 / Gorilla Glue', 'Ice Cream Cake (Terrapin)'],
    patientTip: 'Chewing on or smelling black peppercorns can help calm acute anxiety from THC because Caryophyllene immediately binds to CB2 receptors.',
    symptoms: ['Arthritis & Joint Pain', 'Nerve Pain / Neuropathy', 'Gut Inflammation', 'General Tension']
  },
  {
    id: 'limonene',
    name: 'Limonene',
    pronunciation: 'LIM-o-neen',
    category: 'Uplifting / Mood',
    dominantAroma: 'Bright citrus, freshly sliced lemon, sweet orange rind, lime zest',
    foundInNature: 'Citrus peels, peppermint, juniper, caraway, cardamon',
    primaryBenefits: 'Potent mood elevator, stress-dissipator, and natural gastric acid buffer. Research suggests it facilitates the absorption of other terpenes and cannabinoids through the skin and mucus membranes.',
    recommendedFor: 'Depression, social anxiety, daytime fatigue, morning fog, acid reflux / gastrointestinal discomfort',
    boilingPoint: '349°F (176°C)',
    vapeTempCategory: 'Medium (345°F - 380°F)',
    famousPaStrains: ['Super Lemon Haze', 'Key Lime Kush (Natural Selections)', 'Jet Fuel (Moxie)', 'Sour Diesel'],
    patientTip: 'If high-THC products sometimes make you feel anxious or introspective, choose cultivars where Limonene and Linalool are high to keep your mood buoyant.',
    symptoms: ['Depression & Low Mood', 'Social Anxiety', 'Daytime Fatigue', 'Stress Spikes']
  },
  {
    id: 'linalool',
    name: 'Linalool',
    pronunciation: 'LIN-uh-lool',
    category: 'Calming / Anti-Anxiety',
    dominantAroma: 'Floral lavender, sweet botanical spring blossoms, faint spice',
    foundInNature: 'Lavender, sweet basil, birch bark, mint, coriander',
    primaryBenefits: 'Deep central nervous system sedative, anti-convulsant, and anti-anxiety compound. Helps modulate glutamate receptor transmission, quieting racing thoughts and mental agitation.',
    recommendedFor: 'Panic attacks, generalized anxiety, PTSD hyperarousal, difficulty falling asleep due to mind chatter',
    boilingPoint: '388°F (198°C)',
    vapeTempCategory: 'High (385°F - 410°F)',
    famousPaStrains: ['Do-Si-Dos (Rythm)', 'Zkittlez (Insa)', 'Kosher Kush', 'Granddaddy Purple'],
    patientTip: 'Linalool is prized among PTSD and panic-disorder patients because it provides calm without heavy morning grogginess.',
    symptoms: ['Panic Attacks', 'Racing Thoughts & PTSD', 'Sleep Onset Latency', 'Emotional Agitation']
  },
  {
    id: 'pinene',
    name: 'Alpha & Beta-Pinene',
    pronunciation: 'PIE-neen',
    category: 'Focus & Clarity',
    dominantAroma: 'Fresh crisp pine needles, forest floor, rosemary, eucalyptus',
    foundInNature: 'Pine trees, rosemary, eucalyptus, sage, dill',
    primaryBenefits: 'Natural acetylcholinesterase inhibitor (counteracting short-term memory impairment from THC). Acts as a natural bronchodilator (opens airways and eases respiration), improving alertness and mental focus.',
    recommendedFor: 'Daytime cognitive focus, counteracting THC "brain-fog", mild asthma/respiratory comfort, fatigue',
    boilingPoint: '311°F (155°C)',
    vapeTempCategory: 'Low (310°F - 340°F)',
    famousPaStrains: ['African Thai #15 (Prime)', 'Jack Herer', 'Blue Dream (Select)', 'Moonshine Haze'],
    patientTip: 'If cannabis typically makes you forgetful or lazy, choose a cultivar with >0.5% Pinene to stay clear-headed and alert.',
    symptoms: ['ADHD / Brain Fog', 'Daytime Lethargy', 'Respiratory Tightness', 'Focus Issues']
  },
  {
    id: 'humulene',
    name: 'Humulene (Alpha-Caryophyllene)',
    pronunciation: 'HYOO-myoo-leen',
    category: 'Anti-Inflammatory / Pain',
    dominantAroma: 'Woody, earthy, herbaceous, dry beer hops, subtle spicy notes',
    foundInNature: 'Hops, coriander, cloves, ginseng, sage',
    primaryBenefits: 'Unique among cannabis terpenes for acting as an appetite suppressant (anorectic), rather than stimulating appetite. Potent anti-inflammatory and antibacterial properties.',
    recommendedFor: 'Physical inflammation, patients managing weight or wishing to avoid the "munchies", joint swelling',
    boilingPoint: '223°F (106°C)',
    vapeTempCategory: 'Low (310°F - 340°F)',
    famousPaStrains: ['Sour Diesel', 'White Widow', 'Bubba Kush', 'Original GSC'],
    patientTip: 'Worried about late-night snacking? Look for products pairing high Humulene with Caryophyllene.',
    symptoms: ['Excess Appetite / Munchies Avoidance', 'Joint Swelling', 'Systemic Inflammation']
  },
  {
    id: 'terpinolene',
    name: 'Terpinolene',
    pronunciation: 'tur-PIN-uh-leen',
    category: 'Uplifting / Mood',
    dominantAroma: 'Complex multifaceted aroma: piney, sweet herbal, citrus, fresh floral apples, nutmeg',
    foundInNature: 'Tea tree, nutmeg, lilacs, apples, cumin, parsnips',
    primaryBenefits: 'In cannabis, Terpinolene almost exclusively defines energetic daytime cultivars. Delivers a lucid, creative head boost while offering powerful antioxidant and anti-fungal properties.',
    recommendedFor: 'Morning motivation, chronic daytime fatigue, creative pursuits, depressive numbness',
    boilingPoint: '365°F (185°C)',
    vapeTempCategory: 'Medium (345°F - 380°F)',
    famousPaStrains: ['Durban Poison (&Shine/GTI)', 'Golden Goat', 'Super Lemon G (Terrapin)', 'Ghost Train Haze'],
    patientTip: 'Terpinolene can feel exhilarating. If you are prone to panic or racing heart rates, introduce Terpinolene slowly with low doses.',
    symptoms: ['Chronic Fatigue', 'Apathy & Depressive Slumps', 'Lack of Motivation', 'Mental Dullness']
  },
  {
    id: 'bisabolol',
    name: 'Alpha-Bisabolol',
    pronunciation: 'bih-SAB-o-lole',
    category: 'Calming / Anti-Anxiety',
    dominantAroma: 'Delicate floral, chamomile, sweet herbal tea, warm honey',
    foundInNature: 'German chamomile, Candeia tree bark',
    primaryBenefits: 'Renowned in herbal medicine for skin healing, anti-inflammatory, and calming qualities. Soothes mucosal tissues and provides gentle anxiety reduction.',
    recommendedFor: 'Sensitive stomachs, skin irritations, generalized anxiety, restful calm',
    boilingPoint: '307°F (153°C)',
    vapeTempCategory: 'Low (310°F - 340°F)',
    famousPaStrains: ['Headband', 'Ice Cream Cake', 'Pink Kush', 'GSC Blends'],
    patientTip: 'Frequently found in gentle PA topical salves and nighttime tinctures for soothing mucosal tissue.',
    symptoms: ['Skin & Tissue Sensitivity', 'Stomach Discomfort', 'Nervous Restlessness']
  },
  {
    id: 'ocimene',
    name: 'Ocimene',
    pronunciation: 'OH-sih-meen',
    category: 'Uplifting / Mood',
    dominantAroma: 'Sweet, tropical herbaceous, citrusy, faint woodsy spice',
    foundInNature: 'Sweet basil, orchids, mangoes, oregano, tarragon',
    primaryBenefits: 'Potent decongestant that can help clear nasal passages. Known for natural antiviral, antifungal, and uplifting properties.',
    recommendedFor: 'Sinus pressure, seasonal respiratory congestion, daytime cheer',
    boilingPoint: '150°F (66°C)',
    vapeTempCategory: 'Low (310°F - 340°F)',
    famousPaStrains: ['Clementine', 'Space Queen', 'Dutch Treat', 'Strawberry Cough'],
    patientTip: 'Ocimene vaporizes at very low temperatures. Set your dry herb vape on lower heat to avoid harsh coughing.',
    symptoms: ['Sinus Congestion', 'Daytime Slump', 'Respiratory Sluggishness']
  }
];

export interface DeliveryMethodComparison {
  method: string;
  paLegalFormat: string;
  onset: string;
  peak: string;
  duration: string;
  pros: string[];
  cons: string[];
  idealFor: string;
}

export const DELIVERY_METHODS: DeliveryMethodComparison[] = [
  {
    method: 'Dry Flower Vaporization',
    paLegalFormat: 'Requires dry herb vaporizer (combustion/smoking prohibited by PA Act 16)',
    onset: '1 - 3 minutes',
    peak: '15 - 30 minutes',
    duration: '1.5 - 3 hours',
    pros: ['Immediate feedback for quick relief', 'Full entourage of natural plant terpenes', 'Easy to titrate one puff at a time'],
    cons: ['Shorter duration than ingestibles', 'Slight odor during vaporization', 'Requires device maintenance'],
    idealFor: 'Breakthrough pain, panic spikes, nausea, rapid sleep onset'
  },
  {
    method: 'Liquid Live Resin & Distillate Vapes',
    paLegalFormat: 'Standard 510-threaded cartridges or Pod systems',
    onset: '1 - 2 minutes',
    peak: '10 - 20 minutes',
    duration: '1 - 2.5 hours',
    pros: ['Extremely discreet and portable', 'No grinder or loose herb required', 'Consistent metered draws'],
    cons: ['Very high THC potency (requires micro-draws)', 'Cartridges can clog if kept upside down'],
    idealFor: 'Discreet on-the-go symptomatic relief and travel within PA'
  },
  {
    method: 'Sublingual Tinctures & Drops',
    paLegalFormat: 'MCT oil or alcohol-free drops with calibrated dropper pipette',
    onset: '15 - 45 minutes',
    peak: '60 - 90 minutes',
    duration: '4 - 6 hours',
    pros: ['No inhalation into lungs', 'Extremely precise micro-dropper measurement', 'Blends easily with 1:1 CBD ratios'],
    cons: ['Must hold under tongue for 60 seconds before swallowing for sublingual pathway'],
    idealFor: 'Anxious beginners, steady baseline symptom control, seniors'
  },
  {
    method: 'Oral Capsules & Softgels',
    paLegalFormat: 'Pre-dosed swallowed pills (5mg, 10mg, 25mg, CBN blends)',
    onset: '45 - 90 minutes',
    peak: '2 - 3 hours',
    duration: '6 - 8 hours',
    pros: ['Completely odorless and looks like ordinary vitamins', 'Longest lasting relief', 'Zero guesswork'],
    cons: ['Slow onset: do NOT take a second dose if nothing is felt in 60 minutes', 'Liver metabolism (11-OH-THC) is stronger'],
    idealFor: 'All-night uninterrupted sleep, all-day work shift chronic pain'
  },
  {
    method: 'Full-Extract RSO (Rick Simpson Oil)',
    paLegalFormat: 'Graduated oral syringe (thick amber/black extract)',
    onset: '60 - 120 minutes',
    peak: '3 - 4 hours',
    duration: '8 - 12 hours',
    pros: ['Most economical & potent medicine per milligram', 'Retains full plant waxes & cannabinoids'],
    cons: ['Intensely potent: beginner dose is strictly half a grain of rice size', 'Sticky consistency'],
    idealFor: 'Cancer palliative care, intractable chronic pain, severe opioid taper'
  },
  {
    method: 'Topical Lotions, Creams & Salves',
    paLegalFormat: 'External balms, transdermal patches, lotions',
    onset: '10 - 20 minutes',
    peak: '45 - 60 minutes',
    duration: '2 - 4 hours',
    pros: ['Zero cognitive impairment or head high', 'Targets specific joints, knees, wrists, lower back'],
    cons: ['Will not relieve systemic anxiety or internal neurological conditions'],
    idealFor: 'Localized arthritis, muscle soreness, neuropathy in hands/feet'
  },
  {
    method: 'Concentrates (Live Resin, Rosin, Badder, Sugar & Wax)',
    paLegalFormat: 'Electronic concentrate vaporizer (e-rig) or dab pen (combustion/open torches restricted)',
    onset: '1 - 3 minutes',
    peak: '15 - 30 minutes',
    duration: '2 - 4 hours',
    pros: ['Highest potency per dose (often 70% - 90%+ total cannabinoids)', 'Rich natural terpene profiles and instantaneous therapeutic onset', 'Ideal for patients with high tolerance or severe breakthrough pain'],
    cons: ['Very high THC potency (requires micro-dosing to avoid overconsumption)', 'Requires dedicated concentrate hardware or e-rig device'],
    idealFor: 'Severe intractable pain, muscle spasms, nausea spikes, and experienced patients needing immediate high-potency relief'
  },
  {
    method: 'Sublingual THC Pouches & Oral Troches',
    paLegalFormat: 'Oral mucosal absorption pouches and dissolving troches (authorized in PA dispensaries)',
    onset: '10 - 25 minutes',
    peak: '45 - 60 minutes',
    duration: '3 - 5 hours',
    pros: ['Discreet, smoke-free, and lung-friendly', 'Direct mucosal absorption acts faster than swallowed edibles or capsules', 'Exact metered dosing per unit (e.g. 5mg or 10mg)'],
    cons: ['May produce a slight tingling sensation under the lip or gum', 'Must be kept in place without chewing or swallowing immediately'],
    idealFor: 'Discreet daytime relief, social settings, smoke-free travel, and fast-acting predictable dosing'
  },
  {
    method: 'Suppositories (Rectal & Vaginal)',
    paLegalFormat: 'Pre-formulated medical solid suppositories (cocoa butter or coconut oil base)',
    onset: '15 - 30 minutes',
    peak: '1 - 2 hours',
    duration: '6 - 8 hours',
    pros: ['Superior localized and systemic pelvic bioavailability without digestive breakdown', 'Minimal to no intoxicating "head high" even with high cannabinoid doses', 'Gentle on the stomach when vomiting, nausea, or GI inflammation prevents oral intake'],
    cons: ['Requires cool storage or refrigeration to maintain solid shape', 'Application method may feel unfamiliar or intimidating to new patients'],
    idealFor: 'Endometriosis, pelvic pain, severe menstrual cramps, GI/Crohn’s disease flare-ups, and nausea when swallowing is impossible'
  }
];

export const DOCTOR_QUESTIONS = [
  'Given my medical history and medications, are there any potential drug interactions with cannabinoids?',
  'Would you recommend I start with a balanced 1:1 THC:CBD ratio or a pure low-dose THC product?',
  'Which delivery method (inhalation, tincture, capsule, topical) best suits my primary symptom and lifestyle?',
  'What should I monitor in my personal health journal between now and my next check-up?',
  'Can cannabis help me reduce or taper off any of my current prescription medications (like opioids or NSAIDs)?',
  'Are there any specific terpene profiles (like Myrcene for sleep or Pinene for focus) you suggest looking for?'
];

export const PHARMACIST_QUESTIONS = [
  'I am a first-time patient. Can you show me the lowest-dose product in this category to help me follow "Slow and Low"?',
  'How do I read this state compliance batch label (THC percentage vs total cannabinoid weight)?',
  'What dry herb vaporizer temperature do you recommend to preserve the terpenes in this flower?',
  'What should I do if I accidentally take too much or feel dizzy or anxious?',
  'Are there any discounts today for first-time PA medical patients, veterans, or seniors?'
];
