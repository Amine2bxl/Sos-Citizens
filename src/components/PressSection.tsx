import { ExternalLink } from 'lucide-react';
import { PRESS } from '../data/sosData';

export const PressSection = () => (
  <section id="histoire" className="py-14 sm:py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">

      <div className="max-w-2xl mb-10 sm:mb-14">
        <h2 className="text-xl sm:text-3xl font-extrabold text-[#0b1a2f] mb-3">
          Comment on a fait annuler 2 532,23 € d'amendes pour un seul citoyen.
        </h2>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          L'affaire Hicham, couverte par La Dernière Heure et Bruxelles Today en mars 2026, résume ce qu'on fait chaque jour pour des centaines de Bruxellois.
        </p>
      </div>

      {/* Timeline-style story */}
      <div className="relative border-l-2 border-slate-200 pl-6 sm:pl-8 space-y-8 sm:space-y-10 mb-10">

        <div className="relative">
          <div className="absolute -left-[33px] sm:-left-[37px] w-4 h-4 rounded-full bg-red-500 border-4 border-white" />
          <p className="text-slate-400 text-xs font-medium mb-1">Septembre 2025</p>
          <h3 className="font-bold text-slate-900 text-base sm:text-lg">Sa carte riverain expire. Personne ne le prévient.</h3>
          <p className="text-slate-600 text-sm leading-relaxed mt-1">
            Hicham habite le quartier Franz Guillaume à Woluwe depuis des années. Sa carte de stationnement résidentiel expire — sans courrier de rappel de la commune. Les scan-cars passent deux fois par jour. Les amendes s'accumulent : deux par jour, parfois plus.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -left-[33px] sm:-left-[37px] w-4 h-4 rounded-full bg-amber-500 border-4 border-white" />
          <p className="text-slate-400 text-xs font-medium mb-1">Octobre 2025 — 35 redevances, 2 532,23 €</p>
          <h3 className="font-bold text-slate-900 text-base sm:text-lg">Il nous contacte. On prend le dossier en main.</h3>
          <p className="text-slate-600 text-sm leading-relaxed mt-1">
            On invoque l'Ordonnance bruxelloise du 6 juillet 2022. On exige les preuves photographiques de chaque passage de scan-car. On relève des incohérences dans les numéros de référence. On signale que Parking.brussels continuait d'émettre des avis alors que la contestation était en cours — ce qui est illégal.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -left-[33px] sm:-left-[37px] w-4 h-4 rounded-full bg-emerald-500 border-4 border-white" />
          <p className="text-slate-400 text-xs font-medium mb-1">Février 2026 — Victoire.</p>
          <h3 className="font-bold text-slate-900 text-base sm:text-lg">35 redevances annulées. Zéro euro à payer.</h3>
          <p className="text-slate-600 text-sm leading-relaxed mt-1">
            Parking.brussels confirme par écrit : « Nous confirmons l'annulation des 35 redevances, la procédure de recouvrement étant, par ce fait, clôturée. » Hicham ne paiera pas un centime.
          </p>
        </div>
      </div>

      {/* Press links */}
      <div className="bg-slate-50 rounded-xl p-4 sm:p-6 border border-slate-200">
        <p className="text-xs font-semibold text-slate-900 mb-3">Sources de presse :</p>
        <div className="flex flex-wrap gap-3">
          {PRESS.map((p) => (
            <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer"
              className="text-xs text-blue-700 hover:text-blue-900 font-medium flex items-center gap-1 bg-white px-3 py-2 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors">
              {p.source} <span className="text-slate-400">({p.date})</span> <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          ))}
        </div>
      </div>

    </div>
  </section>
);
