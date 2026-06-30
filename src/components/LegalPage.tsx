import { useState } from 'react';
import { ArrowLeft, FileText, Lock, Shield } from 'lucide-react';
import { ASBL } from '../data/sosData';

interface Props { onBack: () => void; initialSection: 'mentions'|'privacy'|'cgv'; setSection: (s: 'mentions'|'privacy'|'cgv') => void; }

export const LegalPage = ({ onBack, initialSection, setSection }: Props) => {
  const [tab, setTab] = useState(initialSection);
  const tabs = [
    { id: 'mentions' as const, label: 'Mentions légales', short: 'Mentions', icon: <FileText className="w-4 h-4"/> },
    { id: 'privacy' as const, label: 'Confidentialité', short: 'RGPD', icon: <Lock className="w-4 h-4"/> },
    { id: 'cgv' as const, label: 'Conditions', short: 'CGV', icon: <Shield className="w-4 h-4"/> },
  ];

  const content = {
    mentions: (
      <div className="space-y-5">
        <h2 className="text-lg font-extrabold text-slate-900">Mentions légales</h2>
        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <p><strong>Éditeur :</strong> ASBL SOS CITIZENS · BCE {ASBL.bce} · {ASBL.hq} · Président : {ASBL.president} · {ASBL.email} · {ASBL.phone}</p>
          <p><strong>Objet :</strong> Information, conseil et défense des citoyens face aux redevances de stationnement et sanctions de mobilité en Région de Bruxelles-Capitale.</p>
          <p><strong>Propriété intellectuelle :</strong> Ce site relève du droit d'auteur belge. Les articles de presse cités restent la propriété de leurs éditeurs respectifs.</p>
        </div>
      </div>
    ),
    privacy: (
      <div className="space-y-5">
        <h2 className="text-lg font-extrabold text-slate-900">Politique de confidentialité (RGPD)</h2>
        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <p><strong>Données collectées :</strong> Nom, e-mail, téléphone, commune et n° de redevance, via notre formulaire uniquement.</p>
          <p><strong>Utilisation :</strong> Analyse et suivi de votre dossier. Jamais vendues ni transmises à des tiers.</p>
          <p><strong>Vos droits :</strong> Accès, modification et suppression à tout moment via {ASBL.email} (RGPD — UE 2016/679).</p>
          <p><strong>Cookies :</strong> Aucun cookie de traçage ni suivi publicitaire.</p>
        </div>
      </div>
    ),
    cgv: (
      <div className="space-y-5">
        <h2 className="text-lg font-extrabold text-slate-900">Conditions d'aide</h2>
        <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <p><strong>Service :</strong> Information réglementaire, aide à la contestation et suivi administratif. L'ASBL ne remplace pas un avocat.</p>
          <p><strong>Délais :</strong> Le citoyen reste responsable de l'envoi de ses courriers dans les délais légaux (généralement 10 jours ouvrables).</p>
          <p><strong>Tarification :</strong> Diagnostics et informations gratuits. Contribution associative possible pour les suivis lourds.</p>
          <p><strong>Droit applicable :</strong> Ordonnance bruxelloise du 6 juillet 2022. Droit belge.</p>
        </div>
      </div>
    ),
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 sm:pt-28 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-6 min-h-[44px] group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform"/> Retour au site
        </button>

        <h1 className="text-xl sm:text-2xl font-extrabold text-[#0b1a2f] mb-1">Informations légales</h1>
        <p className="text-xs text-slate-500 mb-6">SOS CITIZENS ASBL · BCE {ASBL.bce}</p>

        <div className="flex gap-1.5 mb-6">
          {tabs.map(t => (
            <button key={t.id} onClick={() => { setTab(t.id); setSection(t.id); }}
              className={`flex-1 p-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors min-h-[44px] ${
                tab === t.id ? 'bg-[#0b1a2f] text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}>
              {t.icon} <span className="hidden sm:inline">{t.label}</span><span className="sm:hidden">{t.short}</span>
            </button>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-8 animate-fade-in">
          {content[tab]}
          <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
            <p className="text-[11px] text-slate-400">Mise à jour : mars 2026</p>
            <button onClick={onBack} className="bg-[#0b1a2f] text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-[#132744]">Retour</button>
          </div>
        </div>

      </div>
    </div>
  );
};
