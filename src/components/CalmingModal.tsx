import React, { useState, useEffect } from 'react';
import { X, Heart, Shield, CheckCircle2, Wind, Sparkles } from 'lucide-react';

interface CalmingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CalmingModal: React.FC<CalmingModalProps> = ({ isOpen, onClose }) => {
  const [breathePhase, setBreathePhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [seconds, setSeconds] = useState(4);

  useEffect(() => {
    if (!isOpen) return;

    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setBreathePhase((phase) => {
            if (phase === 'Inhale') return 'Hold';
            if (phase === 'Hold') return 'Exhale';
            return 'Inhale';
          });
          return 4;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-slate-200 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 text-blue-900 mb-2">
          <Heart className="w-5 h-5 text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-bold tracking-wider uppercase text-blue-900">Safe Space • Route 420 Care</span>
        </div>

        <h3 className="text-2xl font-serif font-black text-slate-900 mb-2">
          Feeling Overwhelmed? You Are Safe.
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          First, take a deep breath. Cannabis can sometimes feel intense or cause a rapid heartbeat, but <strong>this feeling is temporary and will pass</strong>. Cannabinoids do not shut down your respiratory system. You are completely safe.
        </p>

        {/* Guided Breathing Pacer */}
        <div className="bg-blue-50 rounded-xl p-5 mb-6 border-2 border-blue-200 text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-blue-900 uppercase tracking-wider mb-2">
            <Wind className="w-4 h-4 text-yellow-600" />
            <span>Gentle Breathing Pacer</span>
          </div>
          <div className="text-3xl font-serif font-black text-blue-950 mb-1">
            {breathePhase}
          </div>
          <div className="text-sm text-blue-800 font-bold">
            {seconds} second{seconds > 1 ? 's' : ''} remaining
          </div>
          <div className="w-36 h-2 bg-slate-200 rounded-full mx-auto mt-3 overflow-hidden">
            <div 
              className="h-full bg-yellow-400 transition-all duration-1000 ease-linear rounded-full"
              style={{ width: `${((4 - seconds + 1) / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* 4 Proven Actions to Ease Intensity */}
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          4 Fast Steps to Ground Yourself
        </h4>
        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div className="w-6 h-6 rounded-full bg-yellow-400 text-blue-950 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              1
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Sniff or Chew Black Peppercorns</p>
              <p className="text-xs text-slate-600">
                Black pepper is packed with the terpene <em>Beta-Caryophyllene</em>, which binds to cannabinoid receptors and helps neutralize THC-induced panic.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              2
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Sip Cold Water or Citrus Juice</p>
              <p className="text-xs text-slate-600">
                Hydration soothes dry mouth and grounds the nervous system. Lemon juice contains Limonene, which helps ease mental stress.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div className="w-6 h-6 rounded-full bg-yellow-100 text-yellow-900 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              3
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Take Pure CBD If Available</p>
              <p className="text-xs text-slate-600">
                CBD acts as a negative allosteric modulator on the CB1 receptor, naturally dialling down THC’s psychoactive intensity.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
            <div className="w-6 h-6 rounded-full bg-blue-900 text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              4
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Lie Down with a Weighted Blanket or Calming Music</p>
              <p className="text-xs text-slate-600">
                Dim the lights, turn on a familiar cozy television show or podcast, and remind yourself: in an hour or two, you will be resting comfortably.
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold text-sm transition-colors shadow-sm cursor-pointer"
        >
          I Feel Calmer, Thank You
        </button>
      </div>
    </div>
  );
};
