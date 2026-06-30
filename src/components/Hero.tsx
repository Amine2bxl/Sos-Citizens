import { Shield, ArrowDown } from 'lucide-react';
import { ASBL } from '../data/sosData';

interface Props { onOpenForm: () => void; }

export const Hero = ({ onOpenForm }: Props) => (
  <section className="relative pt-24 pb-14 sm:pt-32 md:pt-40 sm:pb-20 bg-[#0b1a2f] text-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Left */}
        <div className="space-y-5 sm:space-y-6">
          <p className="text-blue-300 text-xs sm:text-sm font-medium">ASBL — 19 communes de Bruxelles</p>
          <h1 className="text-[1.65rem] leading-[1.2] sm:text-4xl md:text-[2.8rem] md:leading-[1.15] font-extrabold tracking-tight">
            Vous avez reçu une amende de parking injuste ?
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-lg">
            On analyse votre dossier, on rédige la contestation, et on suit le dossier jusqu'au bout. Gratuitement pour les cas simples. Pas besoin d'avocat.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button onClick={onOpenForm}
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-5 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm sm:text-base">
              <Shield className="w-5 h-5" /> Soumettre mon avis
            </button>
            <a href="#histoire" className="text-slate-300 hover:text-white font-medium px-5 py-3.5 rounded-xl border border-white/10 hover:border-white/20 text-center text-sm sm:text-base transition-colors flex items-center justify-center gap-2">
              Voir nos résultats <ArrowDown className="w-4 h-4" />
            </a>
          </div>
          <p className="text-slate-500 text-xs">BCE {ASBL.bce} · {ASBL.hq}</p>
        </div>

        {/* Right — Hicham card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-7 space-y-4">
          <p className="text-blue-300 text-xs font-medium uppercase tracking-wide">Affaire Hicham · Woluwe · 2026</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 rounded-xl p-3 sm:p-4 text-center">
              <span className="text-2xl sm:text-3xl font-extrabold block">35</span>
              <span className="text-[11px] text-slate-400">redevances annulées</span>
            </div>
            <div className="bg-white/5 rounded-xl p-3 sm:p-4 text-center">
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400 block">2 532 €</span>
              <span className="text-[11px] text-slate-400">économisés</span>
            </div>
          </div>
          <p className="text-slate-300 text-[13px] leading-relaxed">
            Sa carte riverain avait expiré sans avertissement. Deux scan-cars passaient chaque jour dans son quartier. En un mois : 35 redevances. On a tout fait annuler en cinq mois de bras de fer avec Parking.brussels.
          </p>
          <a href="#histoire" className="text-blue-400 hover:text-blue-300 text-xs font-medium inline-block">
            Lire le détail →
          </a>
        </div>

      </div>
    </div>
  </section>
);
