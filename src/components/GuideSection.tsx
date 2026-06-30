import { useState } from 'react';
import { GUIDE } from '../data/sosData';

export const GuideSection = () => {
  const [activeId, setActiveId] = useState(GUIDE[0].id);
  const current = GUIDE.find(g => g.id === activeId) || GUIDE[0];

  return (
    <section id="guide" className="py-14 sm:py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        <div className="max-w-xl mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-3xl font-extrabold text-[#0b1a2f] mb-2">Quoi faire selon votre situation.</h2>
          <p className="text-slate-500 text-sm">Les bons réflexes, sans jargon.</p>
        </div>

        {/* Simple pills */}
        <div className="flex gap-2 mb-5 overflow-x-auto pb-1 -mx-1 px-1">
          {GUIDE.map(g => (
            <button key={g.id} onClick={() => setActiveId(g.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors shrink-0 ${
                activeId === g.id ? 'bg-[#0b1a2f] text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}>
              {g.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 animate-fade-in">
          <div className="flex flex-col md:flex-row gap-5">

            <div className="flex-1 space-y-2.5">
              {current.steps.map((s, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 text-[10px] font-bold mt-0.5">{i + 1}</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>

            <div className="md:w-56 bg-blue-50 border border-blue-100 text-blue-900 p-4 rounded-xl shrink-0">
              <p className="font-semibold text-xs mb-1">À retenir</p>
              <p className="text-[13px] leading-snug">{current.tip}</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
