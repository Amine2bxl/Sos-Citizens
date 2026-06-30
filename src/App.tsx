import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PressSection } from './components/PressSection';
import { MissionsSection } from './components/MissionsSection';
import { EligibilitySimulator } from './components/EligibilitySimulator';
import { GuideSection } from './components/GuideSection';
import { ContactFormSection } from './components/ContactFormSection';
import { LegalPage } from './components/LegalPage';
import { Footer } from './components/Footer';

export default function App() {
  const [page, setPage] = useState<'home'|'legal'>('home');
  const [legalTab, setLegalTab] = useState<'mentions'|'privacy'|'cgv'>('mentions');
  const [modal, setModal] = useState(false);
  const [diag, setDiag] = useState('');

  const openForm = () => setModal(true);
  const goHome = () => { setPage('home'); window.scrollTo({top:0,behavior:'smooth'}); };
  const openLegal = () => { setLegalTab('mentions'); setPage('legal'); window.scrollTo({top:0,behavior:'smooth'}); };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onOpenForm={openForm} currentPage={page} onGoHome={goHome} />

      <main className="flex-1">
        {page === 'home' ? (
          <>
            <Hero onOpenForm={openForm} />
            <PressSection />
            <MissionsSection onOpenForm={openForm} />
            <EligibilitySimulator onSelectResult={(s) => { setDiag(s); setModal(true); }} />
            <GuideSection />
            <ContactFormSection initialSummary={diag} />
          </>
        ) : (
          <LegalPage onBack={goHome} initialSection={legalTab} setSection={setLegalTab} />
        )}
      </main>

      <Footer onOpenLegal={openLegal} />

      {modal && (
        <ContactFormSection initialSummary={diag} isOpenModal onCloseModal={() => { setModal(false); setDiag(''); }} />
      )}
    </div>
  );
}
