import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';

interface Props {
  onOpenForm: () => void;
  currentPage: 'home' | 'legal';
  onGoHome: () => void;
}

export const Header = ({ onOpenForm, currentPage, onGoHome }: Props) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-slate-800/50 text-white transition-all ${scrolled ? 'bg-[#0b1a2f]/95 backdrop-blur-md py-2.5' : 'bg-[#0b1a2f] py-3 sm:py-4'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">

        <button onClick={onGoHome} className="flex items-center gap-2 min-h-[44px]">
          <span className="text-xl font-extrabold tracking-tight">SOS<span className="text-blue-400">.</span>CITIZENS</span>
        </button>

        {currentPage === 'home' ? (
          <>
            <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-slate-300">
              <a href="#histoire" className="hover:text-white">L'histoire</a>
              <a href="#solutions" className="hover:text-white">Solutions</a>
              <a href="#test" className="hover:text-white">Test rapide</a>
              <a href="#contact" className="hover:text-white">Contact</a>
            </nav>
            <div className="hidden md:flex items-center gap-2.5">
              <a href="tel:+32470533514" className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 bg-white/5 px-3 py-2 rounded-lg border border-white/10">
                <Phone className="w-3.5 h-3.5" /> +32 470 533 514
              </a>
              <button onClick={onOpenForm} className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2.5 rounded-lg">
                Contester une amende
              </button>
            </div>
          </>
        ) : (
          <button onClick={onGoHome} className="text-sm text-blue-300 hover:text-white font-medium min-h-[44px] flex items-center">← Retour</button>
        )}

        {/* Mobile */}
        <div className="flex md:hidden items-center gap-2">
          <button onClick={onOpenForm} className="bg-blue-600 text-white text-[11px] font-semibold px-3 py-2 rounded-lg">Contester</button>
          {currentPage === 'home' && (
            <button onClick={() => setOpen(!open)} className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-300">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>

      {open && currentPage === 'home' && (
        <nav className="md:hidden px-4 pt-3 pb-2 mt-2 border-t border-white/10 flex flex-col gap-1 animate-fade-in">
          {[['#histoire', "L'histoire"], ['#solutions', 'Solutions'], ['#test', 'Test rapide'], ['#contact', 'Nous contacter']].map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-2.5 text-sm text-slate-300 hover:text-white">{label}</a>
          ))}
          <a href="tel:+32470533514" onClick={() => setOpen(false)} className="py-2.5 text-sm text-blue-300 flex items-center gap-2 font-medium">
            <Phone className="w-4 h-4" /> +32 470 533 514
          </a>
        </nav>
      )}
    </header>
  );
};
