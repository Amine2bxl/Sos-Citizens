import { Car, ShieldCheck, Scale, FileText, ArrowRight } from 'lucide-react';
import { SOLUTIONS } from '../data/sosData';

interface Props { onOpenForm: () => void; }

const icons: Record<string, typeof Car> = { Car, ShieldCheck, Scale, FileText };

export const MissionsSection = ({ onOpenForm }: Props) => (
  <section id="solutions" className="py-14 sm:py-20 bg-slate-50">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">

      <div className="max-w-xl mb-8 sm:mb-12">
        <h2 className="text-xl sm:text-3xl font-extrabold text-[#0b1a2f] mb-2">On intervient sur ces 4 sujets.</h2>
        <p className="text-slate-500 text-sm">250+ dossiers traités sur les 19 communes de Bruxelles.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8">
        {SOLUTIONS.map((s) => {
          const Icon = icons[s.icon] || Scale;
          return (
            <div key={s.label} className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex items-start gap-3 sm:gap-4 hover:border-slate-300 transition-colors">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-700 shrink-0 mt-0.5">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-900 text-sm">{s.label}</h3>
                <p className="text-slate-500 text-xs mt-0.5">{s.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      <button onClick={onOpenForm}
        className="bg-[#0b1a2f] hover:bg-[#132744] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors flex items-center gap-2 w-full sm:w-auto justify-center">
        Soumettre mon dossier <ArrowRight className="w-4 h-4" />
      </button>

    </div>
  </section>
);
