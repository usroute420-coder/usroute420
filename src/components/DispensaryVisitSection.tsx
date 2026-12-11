import React from 'react';
import { 
  MapPin, 
  Lock, 
  CreditCard, 
  FileCheck, 
  ShoppingBag, 
  CheckCircle2, 
  HelpCircle, 
  AlertCircle, 
  ArrowRight,
  ShieldAlert,
  Coins,
  ChevronRight,
  Info
} from 'lucide-react';

interface DispensaryVisitSectionProps {
  setActiveTab: (tab: string) => void;
}

export const DispensaryVisitSection: React.FC<DispensaryVisitSectionProps> = ({ setActiveTab }) => {

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      
      {/* Introduction Hero Card */}
      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-10 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-4 border border-blue-200">
          <MapPin className="w-3.5 h-3.5 text-blue-700" />
          <span>Section 5 • Practical Walkthrough</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-slate-900 tracking-tight mb-4">
          Visiting a Dispensary: What to Expect
        </h1>

        <div className="prose prose-slate max-w-none text-slate-600 space-y-4 text-base leading-relaxed">
          <p className="text-lg text-slate-900 font-semibold">
            Visiting a dispensary for the first time can feel a little overwhelming, but that’s completely normal! Knowing what to expect can make the experience much easier.
          </p>
          <p>
            Pennsylvania dispensaries follow state rules and safety procedures to protect patients, verify information, and confirm orders.
          </p>
          <p>
            Remember, you don’t have to know everything! Dispensary staff are there to help, answer your questions, and make your visit as comfortable as possible. Take your time, and never be afraid to ask for help!
          </p>
        </div>

      </section>

      {/* The 6-Step Walkthrough */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-800">
            Step-by-Step Experience
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1">
            Your First Dispensary Visit in 6 Steps
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Here is exactly what will happen from the moment you park to when you arrive back home.
          </p>
        </div>

        <div className="space-y-6">
          {/* Step 1 */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-900 text-yellow-400 flex items-center justify-center font-black text-lg shrink-0 shadow-xs">
                1
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-serif font-bold text-slate-900">
                  Step 1: Before You Go
                </h3>
                <ul className="space-y-2 text-slate-600 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-900 font-bold">•</span>
                    <span><strong>Bring your valid Pennsylvania medical marijuana ID card.</strong> Only patients or caregivers with a valid state-issued medical marijuana card may enter the dispensary.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-900 font-bold">•</span>
                    <span><strong>Bring an additional government-issued photo ID</strong> (e.g. driver’s license) to cross-verify your identity.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-900 font-bold">•</span>
                    <span><strong>Check the dispensary's website</strong> for current hours, menus, online ordering options, and payment policies.</span>
                  </li>
                </ul>

                {/* Official Pennsylvania Medical Marijuana Program Patient & Caregiver Card Sample */}
                <div className="my-3 overflow-hidden rounded-xl border-2 border-slate-200 bg-white shadow-xs max-w-xs sm:max-w-sm">
                  <div className="p-2.5 bg-slate-50/80 flex items-center justify-center">
                    <img 
                      src="/assets/aistudio/image_56da766b.png" 
                      alt="Official Pennsylvania Medical Marijuana Program Patient and Caregiver Identification Card sample"
                      className="w-full max-h-56 sm:max-h-64 object-contain rounded-md drop-shadow-xs"
                    />
                  </div>
                  <div className="bg-slate-100/90 px-3 py-1.5 text-[11px] text-slate-700 font-bold flex items-center justify-between border-t border-slate-200">
                    <span>PA MMJ Identification Card (Patient & Caregiver)</span>
                    <span className="text-blue-950 bg-yellow-400 px-2 py-0.5 rounded text-[10px] uppercase font-black">Sample</span>
                  </div>
                </div>

                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-300 text-xs text-blue-950 font-medium">
                  <strong>A quick tip:</strong> Your first visit may take longer than future visits, so allow yourself some extra time to consult with staff without rushing.
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-900 text-yellow-400 flex items-center justify-center font-black text-lg shrink-0 shadow-xs">
                2
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-serif font-bold text-slate-900">
                  Step 2: Entering the Dispensary
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Many Pennsylvania dispensaries have locked outer or inner security vestibules and a secure check-in process. You may need to press a buzzer or hold your medical marijuana ID card up to a security camera before the front door is unlocked.
                </p>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-700">
                  The check-in process may feel unfamiliar at first, but it’s a routine state-required security measure to help keep patients safe. If several patients arrive at once, please be patient as each person is checked in separately.
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-900 text-yellow-400 flex items-center justify-center font-black text-lg shrink-0 shadow-xs">
                3
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-serif font-bold text-slate-900">
                  Step 3: Checking In
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Once inside the reception area, a dispensary security officer or intake employee will verify your eligibility and check you into the dispensary's patient system.
                </p>
                <ul className="space-y-2 text-slate-600 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-900 font-bold">•</span>
                    <span>You’ll be asked to show your medical marijuana ID card so it can be scanned into Pennsylvania’s state tracking system.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-900 font-bold">•</span>
                    <span>During your first visit, the employee will help set up your dispensary account, explain first-time patient discounts (often 20% to 50% off!), and introduce any loyalty rewards programs.</span>
                  </li>
                </ul>
                <p className="text-xs text-slate-500">
                  Future check-ins are typically much faster once your patient profile is saved in their system.
                </p>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-900 text-yellow-400 flex items-center justify-center font-black text-lg shrink-0 shadow-xs">
                4
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-serif font-bold text-slate-900">
                  Step 4: Exploring the Products
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  After check-in, an employee will unlock the second door leading into the sales floor or dispensing area. Depending on the dispensary layout, you will find:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-2">
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                    <strong className="block text-blue-950 font-bold mb-1">Ordering Kiosks</strong>
                    Touchscreen devices to explore product profiles, and build your electronic shopping basket.
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                    <strong className="block text-blue-950 font-bold mb-1">Staff Assistance</strong>
                    Friendly, knowledgeable staff who can explain product types, available consumption methods, and beginner-friendly doses.
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                    <strong className="block text-blue-950 font-bold mb-1">On-Site Pharmacist</strong>
                    Every PA dispensary is required by law to have a licensed medical professional available for private consultations.
                  </div>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Feel free to ask questions about product types, package sizes, potency, ingredients, and prices. You’re not expected to know everything, and there’s no need to feel nervous! If you’re unsure where to start, simply say: <em>“I’m new to medical cannabis and would appreciate a little guidance.”</em> The staff is there to help you feel comfortable and confident.
                </p>
                <div className="text-xs text-slate-500 italic">
                  Note: Dispensary staff cannot see your qualifying condition. Sharing the relief you’re looking for can help them recommend products that may best meet your needs.
                </div>
              </div>
            </div>
          </div>

          {/* Step 5 */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-900 text-yellow-400 flex items-center justify-center font-black text-lg shrink-0 shadow-xs">
                5
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-serif font-bold text-slate-900">
                  Step 5: Reviewing Your Order at Checkout
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Once your order is ready, you’ll head to the register. Keep your medical marijuana ID card handy so the employee can verify your identity and order.
                </p>
                
                {/* 5 verification items */}
                <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-950">
                    BEFORE PAYING, THE EMPLOYEE WILL CONFIRM EACH PRODUCT IS CORRECT:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-800 font-medium">
                    <li className="flex items-center gap-2">
                      <span className="text-blue-900 font-bold">1.</span> Product name and format (vape, tincture, flower)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-900 font-bold">2.</span> Quantity and package size (e.g. 3.5g, 0.5g)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-900 font-bold">3.</span> Total price and applied first-time discounts
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-blue-900 font-bold">4.</span> That the order matches exactly what you intended to buy
                    </li>
                  </ul>
                </div>

                <div className="p-3 bg-slate-100 rounded-lg text-xs text-slate-600 leading-relaxed">
                  <strong>Return Policy Reminder:</strong> Under federal and Pennsylvania Department of Health regulations, dispensaries may have restrictions on accepting returns. To avoid disappointment, it’s best to start with a small quantity rather than purchasing multiples of a product you haven’t tried before. If you experience a genuine hardware issue, such as a broken cartridge, keep your receipt, original packaging, and product label, and contact the dispensary promptly for guidance.
                </div>
              </div>
            </div>
          </div>

          {/* Step 6 */}
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-900 text-yellow-400 flex items-center justify-center font-black text-lg shrink-0 shadow-xs">
                6
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-serif font-bold text-slate-900">
                  Step 6: You're Ready to Go!
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Once your order is complete, you’ll receive your dispensary exit bag along with a copy of your receipt and an adverse effects information sheet. During your trip home, keep the bag secured in your vehicle’s trunk.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  When you get home, keep your products in their original packaging and follow the recommended storage instructions. Generally, products should be stored in a cool, dark place away from heat and keep securely out of reach of children and pets.
                </p>
                <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-300 text-xs text-blue-950 font-semibold">
                  Remember the Route 420 rule: <strong>Slow and Low. Take your time, stay informed, and ask for help whenever you need it.</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Do You Tip Dispensary Employees? */}
      <section className="bg-slate-50 rounded-2xl border-2 border-slate-200 p-6 sm:p-10 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-wider">
          <Coins className="w-4 h-4 text-yellow-600" />
          <span>Section 6 • Dispensary Etiquette</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
          Should You Tip Dispensary Employees?
        </h2>

        <div className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-3">
          <p>
            If an employee has gone above and beyond to make your visit a positive experience, you’re welcome to show your appreciation by leaving a tip in the jars available at checkout. Tipping is never expected or required.
          </p>
          <p>
            Whether you choose to tip or simply offer a sincere thank-you, your appreciation is always valued. What matters most is that you leave feeling comfortable, respected, and confident in the information and guidance you received during your visit.
          </p>
        </div>
      </section>

      {/* Ready to Browse Dispensaries */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 text-center space-y-4 border-2 border-yellow-400">
        <h3 className="text-2xl font-serif font-bold text-white">
          Ready to Check Out What Local Menus Offer?
        </h3>
        <p className="text-blue-200 text-sm max-w-xl mx-auto">
          Explore current dispensary menus across Philadelphia, Pittsburgh, Harrisburg, Lehigh Valley, Scranton, and Erie.
        </p>
        <button
          onClick={() => setActiveTab('menus')}
          className="px-6 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 text-blue-950" />
          <span>Browse Pennsylvania Dispensaries & Menus</span>
        </button>
      </section>

    </div>
  );
};
