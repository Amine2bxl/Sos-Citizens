import { Phone, Mail, ArrowUpRight } from 'lucide-react';
import { ASBL } from '../data/sosData';

interface Props { onOpenLegal: () => void; }

export const Footer = ({ onOpenLegal }: Props) => (
  <footer className="bg-[#0b1a2f] text-slate-400 pt-10 pb-8">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">

      <div className="flex flex-col sm:flex-row justify-between gap-8 pb-8 border-b border-white/10">

        <div className="space-y-2">
          <span className="text-white font-extrabold text-lg tracking-tight">SOS<span className="text-blue-400">.</span>CITIZENS</span>
          <p className="text-xs text-slate-500 max-w-xs">Association sans but lucratif · Aide aux citoyens face aux amendes de mobilité à Bruxelles.</p>
          <p className="text-[11px] text-slate-600">BCE {ASBL.bce} · {ASBL.hq}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-300">Contact</p>
            <a href={`tel:${ASBL.phone.replace(/\s/g,'')}`} className="flex items-center gap-1.5 text-xs hover:text-white"><Phone className="w-3 h-3 text-blue-400"/>{ASBL.phone}</a>
            <a href={`mailto:${ASBL.email}`} className="flex items-center gap-1.5 text-xs hover:text-white font-mono"><Mail className="w-3 h-3 text-blue-400"/>{ASBL.email}</a>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-300">Légal</p>
            <button onClick={onOpenLegal}
              className="text-xs hover:text-white flex items-center gap-1 text-left">
              Mentions légales, RGPD & CGV <ArrowUpRight className="w-3 h-3 text-slate-600"/>
            </button>
          </div>
        </div>

      </div>

      <p className="pt-6 text-[11px] text-slate-600">© {new Date().getFullYear()} SOS CITIZENS ASBL · BCE {ASBL.bce}</p>

    </div>
  </footer>
);
