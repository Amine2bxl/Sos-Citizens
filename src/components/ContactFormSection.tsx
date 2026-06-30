import { useState, useEffect } from 'react';
import { Phone, Mail, Send, CheckCircle2 } from 'lucide-react';
import { ASBL, COMMUNES } from '../data/sosData';

interface Props { initialSummary?: string; isOpenModal?: boolean; onCloseModal?: () => void; }

export const ContactFormSection = ({ initialSummary = '', isOpenModal = false, onCloseModal }: Props) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [tel, setTel] = useState('');
  const [commune, setCommune] = useState('');
  const [ref, setRef] = useState('');
  const [msg, setMsg] = useState(initialSummary);
  const [sent, setSent] = useState(false);

  useEffect(() => { if (initialSummary) setMsg(prev => prev ? `${prev}\n\n${initialSummary}` : initialSummary); }, [initialSummary]);

  const onSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };
  const input = "w-full px-3 py-3 sm:py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm outline-none bg-white placeholder:text-slate-400";

  const inner = (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

      {/* Left */}
      <div className="lg:col-span-2 space-y-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b1a2f] mb-2">Envoyez-nous votre dossier.</h2>
          <p className="text-slate-500 text-sm">On revient vers vous rapidement avec une analyse concrète.</p>
        </div>

        <div className="space-y-3">
          <a href={`tel:${ASBL.phone.replace(/\s/g,'')}`}
            className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-500 transition-colors">
            <Phone className="w-5 h-5 text-blue-600 shrink-0" />
            <div><p className="text-[10px] text-slate-400 font-medium uppercase">Téléphone</p><p className="text-sm font-semibold text-slate-900 font-mono">{ASBL.phone}</p></div>
          </a>
          <a href={`mailto:${ASBL.email}`}
            className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-500 transition-colors">
            <Mail className="w-5 h-5 text-slate-700 shrink-0" />
            <div><p className="text-[10px] text-slate-400 font-medium uppercase">E-mail</p><p className="text-sm font-semibold text-slate-900 font-mono">{ASBL.email}</p></div>
          </a>
        </div>
        <p className="text-xs text-slate-400">ASBL · BCE {ASBL.bce} · 19 communes</p>
      </div>

      {/* Form */}
      <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
        {sent ? (
          <div className="py-8 text-center space-y-3 animate-fade-in">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">Bien reçu !</h3>
            <p className="text-sm text-slate-500">Merci {name}. On revient vers vous sur {email}.</p>
            <button onClick={() => { setSent(false); if(onCloseModal) onCloseModal(); }}
              className="bg-[#0b1a2f] text-white text-xs font-semibold px-5 py-2.5 rounded-lg mt-2">
              {onCloseModal ? "Fermer" : "Nouveau dossier"}
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className="text-xs font-semibold text-slate-700 mb-1 block">Nom *</label><input type="text" required placeholder="Votre nom" value={name} onChange={e=>setName(e.target.value)} className={input}/></div>
              <div><label className="text-xs font-semibold text-slate-700 mb-1 block">E-mail *</label><input type="email" required placeholder="votre@email.be" value={email} onChange={e=>setEmail(e.target.value)} className={input}/></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className="text-xs font-semibold text-slate-700 mb-1 block">Téléphone *</label><input type="tel" required placeholder="04XX / ..." value={tel} onChange={e=>setTel(e.target.value)} className={input}/></div>
              <div><label className="text-xs font-semibold text-slate-700 mb-1 block">Commune</label>
                <select value={commune} onChange={e=>setCommune(e.target.value)} className={input}>
                  <option value="">Sélectionner</option>
                  {COMMUNES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div><label className="text-xs font-semibold text-slate-700 mb-1 block">N° de redevance</label><input type="text" placeholder="ex: 5000770..." value={ref} onChange={e=>setRef(e.target.value)} className={`${input} font-mono`}/></div>
            <div><label className="text-xs font-semibold text-slate-700 mb-1 block">Votre situation *</label>
              <textarea required rows={3} placeholder="Décrivez brièvement ce qui s'est passé" value={msg} onChange={e=>setMsg(e.target.value)} className={input}/>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 text-sm">
              <Send className="w-4 h-4" /> Envoyer
            </button>
          </form>
        )}
      </div>
    </div>
  );

  if (isOpenModal) return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto p-4 sm:p-6 relative shadow-2xl my-auto">
        <button onClick={onCloseModal} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center text-sm font-bold">✕</button>
        {inner}
      </div>
    </div>
  );

  return <section id="contact" className="py-14 sm:py-20 bg-slate-50"><div className="max-w-6xl mx-auto px-4 sm:px-6">{inner}</div></section>;
};
