'use client';

import { useState } from 'react';
import Navbar, { ActiveView } from '@/components/Navbar';
import Sidebar, { Section } from '@/components/Sidebar';
import Landing from '@/components/Landing';
import LoginModal from '@/components/LoginModal';
import MasteryDashboard from '@/components/MasteryDashboard';
import QuestionBank from '@/components/sections/QuestionBank';
import MockTest from '@/components/sections/MockTest';
import ConceptLibrary from '@/components/sections/ConceptLibrary';
import CaseStudies from '@/components/sections/CaseStudies';
import { useSession } from '@/lib/SessionContext';

export default function App() {
  const { session } = useSession();
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [activeSection, setActiveSection] = useState<Section>('dashboard');
  const [showLogin, setShowLogin] = useState(false);

  const handleEnterTrainer = () => {
    if (!session.name) {
      setShowLogin(true);
    } else {
      setActiveView('trainer');
    }
  };

  const handleLoginEnter = () => {
    setShowLogin(false);
    setActiveView('trainer');
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard': return <MasteryDashboard />;
      case 'questions': return <QuestionBank />;
      case 'mocktest':  return <MockTest />;
      case 'library':   return <ConceptLibrary />;
      case 'cases':     return <CaseStudies />;
    }
  };

  const isTrainer = activeView === 'trainer';

  return (
    <div className={`flex flex-col bg-slate-50 dark:bg-slate-900 ${isTrainer ? 'h-screen overflow-hidden' : 'min-h-screen'}`}>

      <Navbar activeView={activeView} onViewChange={(v) => {
        if (v === 'trainer') { handleEnterTrainer(); } else { setActiveView(v); }
      }} />

      {/* Login Modal */}
      {showLogin && (
        <LoginModal onEnter={handleLoginEnter} />
      )}

      {/* Landing view — scrollable */}
      {!isTrainer && (
        <div className="flex-1">
          <Landing onEnterTrainer={handleEnterTrainer} />
        </div>
      )}

      {/* Trainer view — fixed height with sidebar */}
      {isTrainer && (
        <div className="flex flex-1 overflow-hidden">
          <Sidebar active={activeSection} onSelect={setActiveSection} />
          <main className="flex-1 overflow-y-auto p-8 mesh-bg">
            <div className="relative z-10">
              {renderSection()}
            </div>
          </main>
        </div>
      )}

    </div>
  );
}
