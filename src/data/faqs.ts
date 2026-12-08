export interface FAQItem {
  id: string;
  category: 'Products & Regulations' | 'Dispensary Visits' | 'Health & Safety' | 'PA Card & Program';
  question: string;
  shortAnswer: string;
  detailedAnswer: string;
}

export const ROUTE420_FAQS: FAQItem[] = [
  {
    id: 'dispensary-vs-smoke-shop',
    category: 'Products & Regulations',
    question: "What's the difference between dispensary products and products sold online or at smoke shops?",
    shortAnswer: "PA dispensaries sell lab-tested, state-tracked medicine. Smoke shops sell unregulated, synthetic or chemically converted hemp derivatives.",
    detailedAnswer: `Pennsylvania medical marijuana dispensaries operate under strict Pennsylvania Department of Health (DOH) regulations. Every product is tracked seed-to-sale (via state seed-to-sale compliance systems), manufactured by licensed PA grower-processors, and tested by independent third-party laboratories for potency, heavy metals, pesticides, residual solvents, and microbiological contaminants.

In contrast, products sold in gas stations, smoke shops, or online often contain synthesized cannabinoids like Delta-8 THC, THC-O, or HHC derived from industrial hemp using harsh chemical acid catalysts. These are not regulated by the PA Department of Health, often lack valid Certificates of Analysis (COAs), and may contain harmful impurities or inaccurate dosages. Buying through authorized Pennsylvania dispensaries ensures you know the exact potency, terpenes, and purity of what you are consuming.`
  },
  {
    id: 'is-marijuana-as-dangerous-as-alcohol',
    category: 'Health & Safety',
    question: 'Does cannabis pose a comparable public health threat to alcohol?',
    shortAnswer: 'Cannabis has a significantly lower risk profile for physical overdose and organ toxicity than alcohol, but requires responsible, informed use.',
    detailedAnswer: `From a toxicological standpoint, cannabis has a much wider therapeutic index than alcohol. Unlike alcohol or opioids, cannabis does not suppress the brainstem functions that control breathing and heart rate, meaning a fatal physical overdose from cannabinoids alone is virtually impossible. 

However, cannabis is an active medication with real psychoactive and physiological effects. Consuming too much (especially with high-THC products or edibles) can cause acute anxiety, elevated heart rate, paranoia, dizziness, or temporary impairment. It is crucial to adhere to the Route 420 "Slow and Low" principle: start with minimal doses, allow sufficient time for onset, never drive under the influence, and consult your medical provider regarding interactions with other medications.`
  },
  {
    id: 'what-to-bring-to-dispensary',
    category: 'Dispensary Visits',
    question: 'What should I bring to a Pennsylvania dispensary?',
    shortAnswer: 'Bring your physical PA Medical Marijuana ID card, a second valid government-issued photo ID, and cash (or debit card).',
    detailedAnswer: `Whenever you visit a Pennsylvania dispensary, you must have with you:
1. Your physical, valid Pennsylvania Department of Health Medical Marijuana ID card. Digital photos or photocopies are not accepted by state law.
2. A second valid government-issued photo ID (such as your Pennsylvania driver’s license, state ID, or U.S. passport).
3. Form of payment: Due to federal banking regulations, credit cards cannot be used directly. Most PA dispensaries accept Cash, and most feature on-site ATMs. Many dispensaries also accept cashless ATM debit (pin-based) or CanPay (electronic debit payment app). Check with your dispensary beforehand.
4. (Optional but recommended): Your Route 420 Patient Cheat Sheet with notes and questions for the on-site pharmacist.`
  },
  {
    id: 'can-someone-come-inside-with-me',
    category: 'Dispensary Visits',
    question: 'Can someone come inside with me?',
    shortAnswer: 'Only registered PA medical patients or state-registered Caregivers are allowed past the secure check-in area.',
    detailedAnswer: `• Sales Floor Access: Only certified patients and legally registered caregivers with an active, state-issued Medical Marijuana Card are permitted past the security vestibule and into the dispensing area. Unregistered family members or friends are not allowed on the sales floor.
• Minor Policy: Children aged 17 and under are permitted to accompany you inside the dispensary.
• Need Assistance? If you require physical or medical assistance, you can designate an official caregiver through the PA Department of Health Patient and Caregiver Registry.
• Caregiver Benefits: Once registered, a caregiver receives their own state ID card. They can accompany you onto the sales floor or visit the dispensary to pick up your medication on your behalf.
• Alternative Options: Many dispensaries offer convenient curbside pickup options if you prefer not to come inside.`
  },
  {
    id: 'can-i-use-curbside-pickup',
    category: 'Dispensary Visits',
    question: 'Can I use curbside pickup?',
    shortAnswer: 'Yes! Many Pennsylvania dispensaries offer curbside pickup for certified patients with online orders.',
    detailedAnswer: `Curbside pickup is authorized in Pennsylvania at participating dispensaries. Typically, you place your order online through the dispensary website or menu system, select "Curbside Pickup", and reserve a time slot.

When you arrive at the dispensary parking lot, you park in a designated curbside space and follow the check-in instructions (often texting the dispensary or checking in through a web link). A dispensary agent will come to your car window, inspect your PA Medical Marijuana Card and state photo ID, verify your order, and complete payment. It is a very convenient option for patients with chronic pain, mobility challenges, or sensory sensitivities.`
  },
  {
    id: 'can-i-return-a-product',
    category: 'Dispensary Visits',
    question: 'Can I return a product?',
    shortAnswer: 'General returns for change of mind or personal dislike are not permitted, but defective items may be exchanged with original packaging.',
    detailedAnswer: `Because Pennsylvania regulates medical cannabis strictly, dispensaries do not accept returns based on personal preference, such as a strain's taste, smell, or effects. However, if you receive a genuinely defective item—like a broken tamper seal or a leaking, non-functional vape cartridge—most locations will offer store credit or an exchange.

To qualify for a defective product return, you generally need to meet these requirements:
• Notify the dispensary quickly, usually within a 7- to 14-day window.
• Keep the original receipt and all original packaging.
• Ensure the state compliance label remains intact on the product.`
  },
  {
    id: 'should-i-tip-dispensary-employees',
    category: 'Dispensary Visits',
    question: 'Should I tip dispensary employees?',
    shortAnswer: 'Tipping is completely optional. Never feel pressured, though small tips for exceptional service are appreciated where permitted.',
    detailedAnswer: `Tipping is never mandatory at Pennsylvania dispensaries. Dispensary agents (often called budtenders or patient wellness consultants) are paid hourly wages, and medical marijuana is first and foremost healthcare.

Some dispensary companies permit tip jars or digital tipping at the register, while others have strict policies prohibiting tips. If a staff member or pharmacist spent extended time patiently answering your questions, helping you review terpene profiles, or finding cost-saving discounts, a $1-$3 tip or simply leaving a glowing review with their manager or on Google is a wonderful way to express gratitude. You should never feel uncomfortable if you choose not to tip.`
  },
  {
    id: 'can-you-smoke-flower-in-pa',
    category: 'PA Card & Program',
    question: 'Can you smoke flower in Pennsylvania, or is vaporization required?',
    shortAnswer: 'Pennsylvania Act 16 prohibits smoking or burning medical marijuana flower. Dry herb must be vaporized.',
    detailedAnswer: `Under Section 304 of Pennsylvania Act 16 (the Medical Marijuana Act), medical cannabis may not be dispensed in dry leaf or flower form for combustion. Patients are legally required to consume dry flower using a dry herb vaporizer (which heats the plant material below the point of combustion to release cannabinoids and terpenes as vapor without smoke or toxic byproducts).

Dispensaries carry dry flower explicitly labeled for vaporization, as well as dry herb vaporizing devices. Ingesting via joints, pipes, or bongs involves combustion and technically violates Pennsylvania program guidelines.`
  },
  {
    id: 'can-i-travel-with-medical-cannabis',
    category: 'Health & Safety',
    question: 'Can I travel out of state or fly with my PA medical marijuana?',
    shortAnswer: 'No. Transporting cannabis across state lines or onto an airplane is a federal offense, even with a valid PA card.',
    detailedAnswer: `Cannabis remains classified as a Schedule I controlled substance under federal law. Crossing state borders—whether driving into New Jersey, New York, Ohio, Maryland, or flying out of Philadelphia or Pittsburgh international airports—is illegal under federal jurisdiction, regardless of whether the neighboring state also has legal cannabis.

When traveling inside Pennsylvania, always transport your medicine in its original child-resistant dispensary packaging with the patient prescription label attached, placed sealed in your vehicle’s trunk or glove compartment away from the driver.`
  }
];
