import { StateCannabisInfo } from './statesData';
import { Dispensary, QualifyingCondition } from '../types';
import { PA_QUALIFYING_CONDITIONS } from './conditions';
import { PA_DISPENSARIES, MT_DISPENSARIES } from './dispensaries';

// State-Specific Conditions
export const getStateQualifyingConditions = (stateId: string): QualifyingCondition[] => {
  const upper = stateId.toUpperCase();
  if (upper === 'PA') {
    return PA_QUALIFYING_CONDITIONS;
  }

  if (upper === 'FL') {
    return [
      { id: 'cancer', name: 'Cancer', category: 'Oncology', description: 'Pain, nausea, cachexia, or neuropathy resulting from cancer or oncology treatments.' },
      { id: 'epilepsy', name: 'Epilepsy & Seizure Disorders', category: 'Neurological', description: 'Intractable seizures and epileptic conditions.' },
      { id: 'glaucoma', name: 'Glaucoma', category: 'Ophthalmic', description: 'Elevated ocular pressure resistant to conventional ophthalmic treatments.' },
      { id: 'hiv-aids', name: 'HIV / AIDS', category: 'Immunological', description: 'Wasting syndrome, anorexia, and neuropathic pain.' },
      { id: 'ptsd', name: 'Post-Traumatic Stress Disorder (PTSD)', category: 'Mental Health', description: 'Diagnosed traumatic stress disorders certified by a state-qualified physician.' },
      { id: 'als', name: 'Amyotrophic Lateral Sclerosis (ALS)', category: 'Neurological', description: 'Severe motor neuron disease causing spasticity, pain, and appetite loss.' },
      { id: 'crohns', name: 'Crohn’s Disease', category: 'Gastrointestinal', description: 'Severe abdominal cramping, inflammation, and digestive distress.' },
      { id: 'parkinsons', name: 'Parkinson’s Disease', category: 'Neurological', description: 'Motor tremors, rigidity, sleep disturbance, and neuropathic stiffness.' },
      { id: 'ms', name: 'Multiple Sclerosis (MS)', category: 'Neurological', description: 'Intractable spasticity and severe chronic neuropathic pain.' },
      { id: 'terminal', name: 'Terminal Conditions', category: 'Palliative', description: 'Conditions diagnosed by a physician other than the qualified certifying physician.' },
      { id: 'chronic-nonmalignant', name: 'Chronic Nonmalignant Pain', category: 'Pain Management', description: 'Pain caused by or originating from a qualifying medical condition that persists beyond the usual course.' },
      { id: 'comparable', name: 'Medical Conditions of Same Kind or Class', category: 'Physician Discretion', description: 'Debilitating symptoms comparable in severity to statutory qualifying conditions.' }
    ];
  }

  if (upper === 'OH') {
    return [
      { id: 'chronic-pain', name: 'Chronic, Severe, or Intractable Pain', category: 'Pain Management', description: 'Persistent pain diagnosed and certified by an Ohio CTR-certified physician.' },
      { id: 'ptsd', name: 'Post-Traumatic Stress Disorder (PTSD)', category: 'Mental Health', description: 'Traumatic stress symptoms managed under clinical physician care.' },
      { id: 'cancer', name: 'Cancer', category: 'Oncology', description: 'Pain, nausea, appetite loss, and treatment side effects.' },
      { id: 'arthritis', name: 'Arthritis', category: 'Musculoskeletal', description: 'Joint inflammation, degenerative arthritis, and severe mobility discomfort.' },
      { id: 'fibromyalgia', name: 'Fibromyalgia', category: 'Pain Management', description: 'Widespread musculoskeletal pain, chronic fatigue, and cognitive fog.' },
      { id: 'epilepsy', name: 'Epilepsy & Seizure Disorders', category: 'Neurological', description: 'Uncontrolled seizure episodes and neurological convulsions.' },
      { id: 'ms', name: 'Multiple Sclerosis', category: 'Neurological', description: 'Spasticity, muscle spasms, and neuropathic numbness.' },
      { id: 'ibd', name: 'Inflammatory Bowel Disease (Crohn’s / Colitis)', category: 'Gastrointestinal', description: 'Intestinal inflammation and abdominal cramping.' },
      { id: 'alzheimers', name: 'Alzheimer’s Disease', category: 'Neurological', description: 'Severe agitation, night-time distress, and appetite decline.' },
      { id: 'tourette', name: 'Tourette Syndrome', category: 'Neurological', description: 'Involuntary motor or vocal tics impacting daily life.' },
      { id: 'sickle-cell', name: 'Sickle Cell Anemia', category: 'Hematological', description: 'Vaso-occlusive pain episodes requiring pain mitigation.' },
      { id: 'parkinsons', name: 'Parkinson’s Disease', category: 'Neurological', description: 'Tremors, postural instability, and motor stiffness.' }
    ];
  }

  if (upper === 'NY') {
    return [
      { id: 'physician-discretion', name: 'Clinical Practitioner Discretion', category: 'General', description: 'Under New York MRTA, certifying practitioners can certify patients for ANY condition they believe medical cannabis will clinically treat.' },
      { id: 'chronic-pain', name: 'Severe or Chronic Pain', category: 'Pain Management', description: 'Persistent pain degrading patient physical functioning and quality of life.' },
      { id: 'ptsd', name: 'PTSD & Severe Anxiety', category: 'Mental Health', description: 'Trauma-related panic, nightmares, hypervigilance, and acute anxiety.' },
      { id: 'insomnia', name: 'Severe Sleep Disorders & Insomnia', category: 'Sleep', description: 'Intractable sleeplessness certified by a healthcare practitioner.' },
      { id: 'cancer', name: 'Cancer', category: 'Oncology', description: 'Relief from chemotherapy-induced nausea, cachexia, and neuropathy.' },
      { id: 'neuropathy', name: 'Peripheral Neuropathies', category: 'Neurological', description: 'Nerve damage causing tingling, electric shooting sensations, or numbness.' },
      { id: 'harm-reduction', name: 'Substance Use Harm Reduction', category: 'Addiction Medicine', description: 'Opioid substitution and substance dependence harm reduction.' },
      { id: 'ms', name: 'Multiple Sclerosis & Spasticity', category: 'Neurological', description: 'Muscle tightness, tremors, and spastic mobility limitations.' }
    ];
  }

  if (upper === 'CA') {
    return [
      { id: 'broad-discretion', name: 'Broad Physician Discretion (Prop 215)', category: 'General', description: 'California law explicitly allows physicians to recommend cannabis for ANY condition that substantially limits patient health or major life activities.' },
      { id: 'chronic-pain', name: 'Chronic & Intractable Pain', category: 'Pain Management', description: 'Joint pain, back pain, migraines, and inflammatory pain.' },
      { id: 'anxiety-depression', name: 'Severe Anxiety & Depressive Disorders', category: 'Mental Health', description: 'Mood regulation, panic mitigation, and stress relief.' },
      { id: 'insomnia', name: 'Chronic Sleep Disturbances', category: 'Sleep', description: 'Restless leg syndrome, insomnia, and sleep architecture disruption.' },
      { id: 'migraine', name: 'Intractable Migraines', category: 'Neurological', description: 'Severe headache attacks accompanied by aura, light sensitivity, and nausea.' },
      { id: 'cancer', name: 'Cancer & Chemotherapy Care', category: 'Oncology', description: 'Appetite stimulation, nausea prevention, and oncology comfort.' },
      { id: 'arthritis', name: 'Rheumatoid & Osteoarthritis', category: 'Musculoskeletal', description: 'Joint stiffness, swelling, and reduced range of motion.' },
      { id: 'adult-use-note', name: 'Adult-Use 21+ Note', category: 'Adult-Use', description: 'Adults 21+ in California do not require medical certification to purchase at licensed adult-use dispensaries (medical card provides sales tax exemption).' }
    ];
  }

  if (upper === 'TX') {
    return [
      { id: 'epilepsy', name: 'Epilepsy & Seizure Disorders', category: 'Neurological', description: 'Seizure disorders resistant to standard anti-epileptic medications.' },
      { id: 'ms', name: 'Multiple Sclerosis', category: 'Neurological', description: 'Muscle spasticity and motor spasms certified by a registered CUP neurologist/physician.' },
      { id: 'als', name: 'Amyotrophic Lateral Sclerosis (ALS)', category: 'Neurological', description: 'Motor neuron disease under the Texas Compassionate Use Program.' },
      { id: 'cancer', name: 'Cancer', category: 'Oncology', description: 'All forms of diagnosed cancer are eligible under TCUP.' },
      { id: 'autism', name: 'Autism Spectrum Disorder', category: 'Neurodevelopmental', description: 'Diagnosed autism accompanied by agitation or behavioural distress.' },
      { id: 'ptsd', name: 'Post-Traumatic Stress Disorder', category: 'Mental Health', description: 'Diagnosed PTSD certified under Texas Compassionate Use Registry (CURT).' },
      { id: 'incurable-neuro', name: 'Incurable Neurodegenerative Diseases', category: 'Neurological', description: 'Over 100 specified neurodegenerative conditions approved by Texas DSHS.' },
      { id: 'spasticity', name: 'Medical Conditions Causing Spasticity', category: 'Musculoskeletal', description: 'Severe muscle spasms resulting from injury or neuromuscular disease.' }
    ];
  }

  // Default rich condition framework
  return [
    { id: 'chronic-pain', name: 'Severe or Intractable Chronic Pain', category: 'Pain Management', description: 'Persistent pain unresponsive to conventional therapies or where opioids are contraindicated.' },
    { id: 'ptsd', name: 'Post-Traumatic Stress Disorder (PTSD)', category: 'Mental Health', description: 'Clinically diagnosed PTSD managed under medical supervision.' },
    { id: 'cancer', name: 'Cancer & Oncology Care', category: 'Oncology', description: 'Relief from chemotherapy nausea, pain, cachexia, and wasting symptoms.' },
    { id: 'epilepsy', name: 'Epilepsy & Seizure Disorders', category: 'Neurological', description: 'Intractable seizures and epileptic conditions.' },
    { id: 'ms', name: 'Multiple Sclerosis & Spasticity', category: 'Neurological', description: 'Severe muscle spasms, spasticity, and mobility discomfort.' },
    { id: 'ibd', name: 'Inflammatory Bowel Disease (Crohn’s / Colitis)', category: 'Gastrointestinal', description: 'Severe digestive inflammation, abdominal pain, and gastrointestinal distress.' },
    { id: 'neuropathy', name: 'Peripheral Neuropathies', category: 'Neurological', description: 'Intractable nerve pain or chronic nerve injury.' },
    { id: 'terminal', name: 'Terminal Illness / Palliative Care', category: 'Palliative', description: 'Compassionate symptom management for end-stage conditions.' }
  ];
};

// State-Specific Curated Dispensaries
export const getStateDispensaries = (stateId: string, stateName: string): Dispensary[] => {
  const upper = stateId.toUpperCase();
  if (upper === 'PA') {
    return PA_DISPENSARIES.slice(0, 10);
  }

  if (upper === 'MT') {
    return MT_DISPENSARIES;
  }

  if (upper === 'CA') {
    return [
      {
        id: 'stiiizy-dtla',
        name: 'STIIIZY - Downtown Los Angeles',
        brand: 'STIIIZY',
        region: 'Southern California / Los Angeles',
        city: 'Los Angeles',
        address: '728 E Commercial St',
        zip: '90012',
        phone: '(213) 935-8025',
        hours: 'Mon-Sun: 9:00 AM - 10:00 PM',
        features: ['Adult-Use 21+ & Medical', 'Interactive Pod Bar', 'Online Pre-order', 'ATM Available'],
        firstTimeDiscount: '20% off entire order for first-time visitors',
        veteranDiscount: '15% everyday veteran discount',
        seniorDiscount: '10% discount for seniors (65+)',
        onSitePharmacist: false,
        curbsideAvailable: true,
        onlineOrdering: true
      },
      {
        id: 'harborside-oakland',
        name: 'Harborside - Oakland (Historic Flagship)',
        brand: 'Harborside',
        region: 'San Francisco Bay Area',
        city: 'Oakland',
        address: '1840 Embarcadero',
        zip: '94606',
        phone: '(888) 994-2726',
        hours: 'Mon-Sun: 9:00 AM - 9:00 PM',
        features: ['Pioneering Medical Dispensary since 2006', 'Clone Nursery Plants', 'Drive-Thru Pickup', 'Knowledgeable Patient Guides'],
        firstTimeDiscount: '25% off first order with Harborside Club sign-up',
        veteranDiscount: '20% military veteran appreciation',
        seniorDiscount: '15% senior discount (60+)',
        onSitePharmacist: false,
        curbsideAvailable: true,
        onlineOrdering: true
      },
      {
        id: 'sweet-flower-weho',
        name: 'Sweet Flower - West Hollywood',
        brand: 'Sweet Flower',
        region: 'Los Angeles Metro',
        city: 'West Hollywood',
        address: '8161 Santa Monica Blvd',
        zip: '90046',
        phone: '(323) 591-2662',
        hours: 'Mon-Sun: 8:00 AM - 10:00 PM',
        features: ['Boutique Patient Wellness Consults', 'Curated Terpene Menus', 'Fast In-store Express Pickup', 'Delivery Available'],
        firstTimeDiscount: '20% off your first purchase',
        veteranDiscount: '15% discount for veterans',
        seniorDiscount: '10% discount for seniors',
        onSitePharmacist: false,
        curbsideAvailable: true,
        onlineOrdering: true
      },
      {
        id: 'peoples-oc',
        name: 'People’s California - Santa Ana / Orange County',
        brand: 'People’s California',
        region: 'Orange County',
        city: 'Santa Ana',
        address: '2721 S Grand Ave',
        zip: '92705',
        phone: '(714) 582-3446',
        hours: 'Mon-Sun: 8:00 AM - 10:00 PM',
        features: ['Largest Dispensary Showroom in OC', 'Dedicated Medical Consultation Desk', 'Free Parking', 'Lab-Tested Inventory'],
        firstTimeDiscount: '20% first-time customer discount',
        veteranDiscount: '15% veteran discount',
        seniorDiscount: '10% senior discount',
        onSitePharmacist: false,
        curbsideAvailable: true,
        onlineOrdering: true
      }
    ];
  }

  if (upper === 'NY') {
    return [
      {
        id: 'housing-works-nyc',
        name: 'Housing Works Cannabis Co - Greenwich Village / NYC',
        brand: 'Housing Works',
        region: 'New York City / Manhattan',
        city: 'New York',
        address: '750 Broadway',
        zip: '10003',
        phone: '(212) 674-0500',
        hours: 'Mon-Sun: 11:00 AM - 9:00 PM',
        features: ['First Adult-Use Dispensary in NY State', 'Non-profit Social Equity Organization', 'Delivery Across Manhattan', 'NYS Lab Verified'],
        firstTimeDiscount: 'Rewards point signup bonus',
        veteranDiscount: '15% veteran discount',
        seniorDiscount: '10% senior discount',
        onSitePharmacist: false,
        curbsideAvailable: false,
        onlineOrdering: true
      },
      {
        id: 'columbia-care-brooklyn',
        name: 'Cannabist (Columbia Care) - Brooklyn Medical & Adult',
        brand: 'Columbia Care / Cannabist',
        region: 'New York City / Brooklyn',
        city: 'Brooklyn',
        address: '44 Court St',
        zip: '11201',
        phone: '(212) 271-0925',
        hours: 'Mon-Sat: 10:00 AM - 7:00 PM | Sun: 11:00 AM - 5:00 PM',
        features: ['Licensed NYS Pharmacist Consultations', 'Medical Cardholder Fast Lane', 'High-CBD Ratio Specialist', 'Near Borough Hall Metro'],
        firstTimeDiscount: '20% off first medical patient order',
        veteranDiscount: '20% off for verified veterans',
        seniorDiscount: '15% senior wellness discount',
        onSitePharmacist: true,
        curbsideAvailable: false,
        onlineOrdering: true
      },
      {
        id: 'dank-716-buffalo',
        name: 'Dank 716 - Buffalo / Western NY',
        brand: 'Dank 716',
        region: 'Western New York / Buffalo',
        city: 'Buffalo',
        address: '501 Main St',
        zip: '14203',
        phone: '(716) 240-9333',
        hours: 'Mon-Sat: 10:00 AM - 9:00 PM | Sun: 11:00 AM - 6:00 PM',
        features: ['Downtown Buffalo Metro Location', 'NYS Grown Craft Flower', 'Express Order Ahead Counter', 'Locally Owned'],
        firstTimeDiscount: '15% off first purchase with email signup',
        veteranDiscount: '15% everyday veteran discount',
        seniorDiscount: '10% discount for seniors (60+)',
        onSitePharmacist: false,
        curbsideAvailable: true,
        onlineOrdering: true
      }
    ];
  }

  if (upper === 'OH') {
    return [
      {
        id: 'botanist-columbus',
        name: 'The Botanist - Columbus Metro',
        brand: 'The Botanist',
        region: 'Central Ohio / Columbus',
        city: 'Columbus',
        address: '1153 S Front St',
        zip: '43206',
        phone: '(614) 732-0420',
        hours: 'Mon-Sat: 9:00 AM - 8:00 PM | Sun: 10:00 AM - 6:00 PM',
        features: ['Division of Cannabis Control Certified', 'On-Site Patient Consultation', 'Curbside Order Pickup', 'Loyalty Rewards Program'],
        firstTimeDiscount: '20% off first order for certified Ohio patients',
        veteranDiscount: '25% indigent & veteran discount program',
        seniorDiscount: '15% senior wellness discount',
        onSitePharmacist: true,
        curbsideAvailable: true,
        onlineOrdering: true
      },
      {
        id: 'terrasana-cleveland',
        name: 'Terrasana Cannabis - Cleveland / Garfield Heights',
        brand: 'Terrasana',
        region: 'Northeast Ohio / Cleveland',
        city: 'Garfield Heights',
        address: '10500 Antenucci Blvd',
        zip: '44125',
        phone: '(216) 306-0300',
        hours: 'Mon-Sat: 10:00 AM - 8:00 PM | Sun: 10:00 AM - 5:00 PM',
        features: ['Physician Recommended Dosages', 'Online Live Inventory', 'Patient Private Intake Room', 'Handicap Accessible'],
        firstTimeDiscount: '15% off first visit',
        veteranDiscount: '20% everyday veteran discount',
        seniorDiscount: '10% senior discount (60+)',
        onSitePharmacist: true,
        curbsideAvailable: true,
        onlineOrdering: true
      },
      {
        id: 'verilife-cincinnati',
        name: 'Verilife - Cincinnati Metro',
        brand: 'Verilife',
        region: 'Southwest Ohio / Cincinnati',
        city: 'Cincinnati',
        address: '5431 Ridge Ave',
        zip: '45213',
        phone: '(513) 401-8123',
        hours: 'Mon-Sat: 9:00 AM - 9:00 PM | Sun: 10:00 AM - 6:00 PM',
        features: ['Dual Adult-Use & Medical Serving Lanes', 'Dedicated Medical Patient Priority', 'Online Reservation Counter'],
        firstTimeDiscount: '15% off first order',
        veteranDiscount: '20% veteran discount',
        seniorDiscount: '15% senior discount',
        onSitePharmacist: true,
        curbsideAvailable: true,
        onlineOrdering: true
      }
    ];
  }

  if (upper === 'FL') {
    return [
      {
        id: 'trulieve-miami',
        name: 'Trulieve - Miami Downtown',
        brand: 'Trulieve',
        region: 'South Florida / Miami-Dade',
        city: 'Miami',
        address: '1920 N Miami Ave',
        zip: '33136',
        phone: '(305) 902-6010',
        hours: 'Mon-Sat: 9:00 AM - 8:30 PM | Sun: 10:00 AM - 5:00 PM',
        features: ['Florida OMMU Licensed', 'Florida Medical Card Verification', 'Free State Delivery for Qualifying Patients', 'Consultant Counter'],
        firstTimeDiscount: '60% off first purchase (Florida Welcome Discount)',
        veteranDiscount: '20% everyday veteran discount',
        seniorDiscount: '10% Wisdom Day senior discount',
        onSitePharmacist: false,
        curbsideAvailable: true,
        onlineOrdering: true
      },
      {
        id: 'muv-orlando',
        name: 'MÜV - Orlando Downtown',
        brand: 'MÜV / Verano',
        region: 'Central Florida / Orlando',
        city: 'Orlando',
        address: '4223 N John Young Pkwy',
        zip: '32804',
        phone: '(407) 801-4420',
        hours: 'Mon-Sat: 9:00 AM - 7:00 PM | Sun: 11:00 AM - 5:00 PM',
        features: ['Award-winning Transdermal Topicals & Inhalers', 'Medically Focused Formulations', 'Drive-Thru Window', 'Order Ahead'],
        firstTimeDiscount: '25% off first purchase',
        veteranDiscount: '22% veteran discount',
        seniorDiscount: '10% senior discount (55+)',
        onSitePharmacist: false,
        curbsideAvailable: true,
        onlineOrdering: true
      },
      {
        id: 'surterra-tampa',
        name: 'Surterra Wellness - Tampa Metro',
        brand: 'Surterra Wellness',
        region: 'Tampa Bay',
        city: 'Tampa',
        address: '2558 E Fowler Ave',
        zip: '33612',
        phone: '(813) 609-4200',
        hours: 'Mon-Sat: 9:00 AM - 8:00 PM | Sun: 10:00 AM - 5:00 PM',
        features: ['OMMU State Registry Integration', 'Therapeutic Cannabinoid Ratios (1:1, 1:9, Calm, Relief)', 'Patient Consultation Desk'],
        firstTimeDiscount: '60% off first visit welcome discount',
        veteranDiscount: '15% everyday veteran discount',
        seniorDiscount: '10% senior discount',
        onSitePharmacist: false,
        curbsideAvailable: true,
        onlineOrdering: true
      }
    ];
  }

  if (upper === 'TX') {
    return [
      {
        id: 'texas-original-austin',
        name: 'Texas Original - Austin Flagship Dispensary',
        brand: 'Texas Original',
        region: 'Central Texas / Austin',
        city: 'Austin',
        address: '121 Riverbend Rd',
        zip: '78744',
        phone: '(512) 334-6880',
        hours: 'Mon-Sat: 9:00 AM - 6:00 PM',
        features: ['Texas Compassionate Use Program (TCUP) Licensed', 'Prescription Verification via CURT Database', 'Statewide Direct Delivery', 'Medical Consultation'],
        firstTimeDiscount: '20% off first TCUP patient order',
        veteranDiscount: '20% military veteran discount',
        seniorDiscount: '10% senior discount',
        onSitePharmacist: true,
        curbsideAvailable: true,
        onlineOrdering: true
      },
      {
        id: 'goodblend-houston',
        name: 'goodblend Texas - Houston Pickup Hub',
        brand: 'goodblend',
        region: 'Greater Houston',
        city: 'Houston',
        address: '2800 Post Oak Blvd',
        zip: '77056',
        phone: '(844) 633-8989',
        hours: 'Mon-Fri: 10:00 AM - 5:00 PM',
        features: ['Texas CURT Prescription Processing', 'Formulated Low-THC Tinctures & Gummies', 'Registered Pharmacist Guidance'],
        firstTimeDiscount: '15% off first order with physician referral',
        veteranDiscount: '15% veteran discount',
        seniorDiscount: '10% senior discount',
        onSitePharmacist: true,
        curbsideAvailable: true,
        onlineOrdering: true
      }
    ];
  }

  // Universal state dispensary list for other states
  return [
    {
      id: `${stateId.toLowerCase()}-licensed-dispensary-1`,
      name: `${stateName} State Licensed Dispensary - Central Hub`,
      brand: `${stateName} Patient Care`,
      region: `${stateName} Central Metro`,
      city: 'Capital City',
      address: '100 State Capitol Blvd',
      zip: '10001',
      phone: '(800) 420-7828',
      hours: 'Mon-Sat: 9:00 AM - 8:00 PM | Sun: 10:00 AM - 5:00 PM',
      features: ['State Health Department Licensed', 'Government Photo ID Required', 'Patient Consultation Counter', 'Seed-to-Sale Tested Products'],
      firstTimeDiscount: '20% off first visit for state cardholders/registered adults',
      veteranDiscount: '15% military veteran discount',
      seniorDiscount: '10% senior discount (60+)',
      onSitePharmacist: false,
      curbsideAvailable: true,
      onlineOrdering: true
    },
    {
      id: `${stateId.toLowerCase()}-licensed-dispensary-2`,
      name: `Wellness Center of ${stateName}`,
      brand: `${stateName} Wellness`,
      region: `${stateName} Metro North`,
      city: 'Metro City',
      address: '420 Main St',
      zip: '10002',
      phone: '(800) 420-7829',
      hours: 'Mon-Sun: 10:00 AM - 7:00 PM',
      features: ['Online Order Ahead', 'Wheelchair Accessible', 'Certified Patient Advocates', 'State Lab Tested Inventory'],
      firstTimeDiscount: '15% off first purchase',
      veteranDiscount: '20% everyday veteran discount',
      seniorDiscount: '10% senior discount',
      onSitePharmacist: false,
      curbsideAvailable: true,
      onlineOrdering: true
    }
  ];
};

// State-Specific FAQs
export interface StateFaq {
  question: string;
  shortAnswer: string;
  detailedAnswer: string;
}

export const getStateFaqs = (state: StateCannabisInfo): StateFaq[] => {
  return [
    {
      question: `What are the legal possession limits for cannabis in ${state.name}?`,
      shortAnswer: state.possessionLimits,
      detailedAnswer: `Under ${state.name} cannabis statutes, authorized individuals are permitted to possess: ${state.possessionLimits}. All products must remain sealed in their official state-licensed dispensary packaging with patient or compliance barcode labels intact while in transit.`
    },
    {
      question: `Can I consume or smoke dry flower in ${state.name}?`,
      shortAnswer: state.restrictedForms.some(r => r.toLowerCase().includes('combustion') || r.toLowerCase().includes('smoking')) 
        ? `No combustion/smoking. ${state.name} requires dry herb vaporization or approved formulations.` 
        : `Yes, in authorized private locations subject to ${state.name} statutes.`,
      detailedAnswer: state.restrictedForms.some(r => r.toLowerCase().includes('combustion') || r.toLowerCase().includes('smoking'))
        ? `In ${state.name}, state law prohibits smoking dry flower by open flame. Patients must utilize dry herb vaporizers which heat cannabinoids below combustion, preventing toxic smoke and combustion carcinogens.`
        : `In ${state.name}, consumption is permitted for authorized adults or certified patients in private residences or licensed premises. Ingesting in public spaces, motor vehicles, or on federal property remains strictly prohibited by law.`
    },
    {
      question: `Does ${state.name} accept out-of-state medical cards (Reciprocity)?`,
      shortAnswer: state.reciprocity === 'none' 
        ? `No. ${state.name} does NOT recognize out-of-state medical cards.`
        : state.reciprocity === 'adult-use-access' 
          ? `Adults 21+ can purchase under adult-use regulations regardless of state residency.`
          : `Yes, ${state.reciprocitySummary}`,
      detailedAnswer: `${state.reciprocitySummary}. Furthermore, under federal law, cannabis cannot be transported across state lines under any circumstance, even between neighboring legal states.`
    },
    {
      question: `Can patients cultivate cannabis at home in ${state.name}?`,
      shortAnswer: state.homeGrowAllowed 
        ? `Yes. ${state.homeGrowDetails}` 
        : `No. Home cultivation is prohibited in ${state.name}.`,
      detailedAnswer: state.homeGrowDetails
    },
    {
      question: `What official documents must I bring to a dispensary in ${state.name}?`,
      shortAnswer: `Valid government-issued photo ID (driver’s license or passport) and your ${state.name} medical card (if purchasing under medical regulations).`,
      detailedAnswer: `To enter a state-licensed dispensary in ${state.name}, you must present an unexpired physical government-issued photo ID. If purchasing medical cannabis, you must also provide your physical or verified digital ${state.name} patient registration issued by ${state.governingBody}. Non-registered individuals or minors without approved caregiver status cannot enter the dispensary sales floor.`
    },
    {
      question: `Can I travel outside ${state.name} with cannabis purchased legally here?`,
      shortAnswer: `No. Federal law strictly prohibits transporting cannabis across any state line.`,
      detailedAnswer: `Regardless of the cannabis laws in neighboring jurisdictions, federal interstate commerce statutes (Title 21 USC Controlled Substances Act) classify cannabis as a Schedule I substance. Crossing any state border, airport checkpoint (TSA), or entering federal parks/bases with cannabis remains a federal felony.`
    }
  ];
};
