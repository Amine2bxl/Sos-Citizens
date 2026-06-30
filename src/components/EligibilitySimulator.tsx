import { useState } from 'react';
import { CheckCircle2, AlertTriangle, ArrowRight, RotateCcw } from 'lucide-react';

interface Props { onSelectResult: (s: string) => void; }

export const EligibilitySimulator = ({ onSelectResult }: Props) => {
  const [step, setStep] = useState(1);
  const [doc, setDoc] = useState('');
  const [when, setWhen] = useState('');
  const [why, setWhy] = useState('');

  const reset = () => { setStep(1); setDoc(''); setWhen(''); setWhy(''); };

  const result = when === '< 10 jours'
    ? { ok: true, label: "Contestabilité forte", text: "Vous êtes dans les délais. Contactez-nous maintenant.", color: "bg-emerald-50 border-emerald-200 text-emerald-900" }
    : when === '10 jours – 1 mois'
    ? { ok: true, label: "Encore possible", text: "Hors délai initial, mais des arguments restent valables (bonne foi, absence de notification).", color: "bg-blue-50 border-blue-200 text-blue-900" }
    : { ok: false, label: "Intervention nécessaire", text: "Dossier avancé. Si vous aviez déjà contesté, les frais supplémentaires sont eux-mêmes contestables.", color: "bg-amber-50 border-amber-200 text-amber-900" };

  const btn = "p-3 sm:p-3.5 rounded-xl border border-slate-200 text-left text-[13px] sm:text-sm hover:border-blue-500 hover:bg-blue-50/50 transition-all active:bg-blue-100 cursor-pointer";

  return (
    <section id="test" className="py-14 sm:py-20 bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        <div className="mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-3xl font-extrabold text-[#0b1a2f] mb-2">Votre amende est-elle contestable ?</h2>
          <p className="text-slate-500 text-sm">Répondez à 3 questions. On vous dit tout de suite.</p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-8">

          {/* Progress dots */}
          <div className="flex items-center gap-2 mb-6">
            {[1,2,3,4].map(i => (
              <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${step >= i ? 'bg-blue-600' : 'bg-slate-200'}`} />
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-3 animate-fade-in">
              <p className="font-semibold text-slate-900 text-sm">Qu'avez-vous reçu ?</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {['Redevance scan-car (Parking.brussels)', 'Redevance communale', 'Amende SAC / LEZ', 'Rappel majoré ou huissier'].map(o => (
                  <button key={o} onClick={() => { setDoc(o); setStep(2); }} className={btn}>{o}</button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3 animate-fade-in">
              <div className="flex justify-between items-center">
                <p className="font-semibold text-slate-900 text-sm">Depuis quand ?</p>
                <button onClick={() => setStep(1)} className="text-xs text-blue-600 font-semibold">← Retour</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {['< 10 jours', '10 jours – 1 mois', '+ d\'un mois'].map(o => (
                  <button key={o} onClick={() => { setWhen(o); setStep(3); }} className={`${btn} text-center`}>{o}</button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3 animate-fade-in">
              <div className="flex justify-between items-center">
                <p className="font-semibold text-slate-900 text-sm">Pourquoi c'est injuste ?</p>
                <button onClick={() => setStep(2)} className="text-xs text-blue-600 font-semibold">← Retour</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {["J'avais payé (ticket / app)", 'Carte riverain ou PMR valable', 'Horodateur en panne / signalétique', 'Erreur de plaque', 'Contestation déjà envoyée', 'Accumulation abusive'].map(o => (
                  <button key={o} onClick={() => { setWhy(o); setStep(4); }} className={btn}>{o}</button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 animate-fade-in">
              <div className={`p-4 rounded-xl border ${result.color} flex items-start gap-3`}>
                {result.ok ? <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" /> : <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />}
                <div>
                  <p className="font-bold text-sm">{result.label}</p>
                  <p className="text-[13px] mt-0.5">{result.text}</p>
                </div>
              </div>

              <p className="text-xs text-slate-500">{doc} · {when} · {why}</p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button onClick={reset} className="text-xs font-semibold text-slate-500 hover:text-slate-700 flex items-center justify-center gap-1.5 py-2">
                  <RotateCcw className="w-3.5 h-3.5" /> Recommencer
                </button>
                <button onClick={() => onSelectResult(`${doc} | ${when} | ${why}`)}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-3 rounded-xl flex items-center justify-center gap-2 text-sm flex-1 sm:flex-none">
                  Soumettre mon dossier <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};
