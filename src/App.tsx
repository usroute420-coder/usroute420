/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { USRoute420Section } from './components/USRoute420Section';
import { StatePersonalSite } from './components/StatePersonalSite';
import { Footer } from './components/Footer';
import { CalmingModal } from './components/CalmingModal';
import { US_STATES_DATA, StateCannabisInfo } from './data/statesData';

export default function App() {
  const [activeStateId, setActiveStateId] = useState<string | null>(null);
  const [isCalmingModalOpen, setIsCalmingModalOpen] = useState<boolean>(false);

  // Initialize and sync route with browser URL pathname
  useEffect(() => {
    const parsePath = () => {
      const path = window.location.pathname.replace(/^\/+|\/+$/g, '').trim();
      if (!path) {
        setActiveStateId(null);
        document.title = 'US Route 420 (usroute420.com) - 50-State Cannabis Landing Page & Regulations Directory';
        return;
      }

      // Check against state ID (e.g., CA, NY, OH, PA) or state slug (e.g., california)
      const matched = US_STATES_DATA.find(
        (s) => s.id.toLowerCase() === path.toLowerCase() || s.slug.toLowerCase() === path.toLowerCase()
      );

      if (matched) {
        setActiveStateId(matched.id);
        document.title = `US Route 420 - ${matched.name} (usroute420.com/${matched.id}) - Official State Guide & Regulations`;
      } else {
        setActiveStateId(null);
        document.title = 'US Route 420 (usroute420.com) - 50-State Cannabis Landing Page & Regulations Directory';
      }
    };

    parsePath();

    const handlePopState = () => {
      parsePath();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Handler to launch a state's personal site
  const handleLaunchStateSite = (stateId: string) => {
    const matched = US_STATES_DATA.find((s) => s.id.toUpperCase() === stateId.toUpperCase());
    if (matched) {
      setActiveStateId(matched.id);
      window.history.pushState(null, '', `/${matched.id}`);
      document.title = `US Route 420 - ${matched.name} (usroute420.com/${matched.id}) - Official State Guide & Regulations`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handler to return to the US Route 420 national hub
  const handleBackToNational = () => {
    setActiveStateId(null);
    window.history.pushState(null, '', '/');
    document.title = 'US Route 420 (usroute420.com) - 50-State Cannabis Landing Page & Regulations Directory';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find active state object
  const currentStateObj: StateCannabisInfo | undefined = useMemo(() => {
    if (!activeStateId) return undefined;
    return US_STATES_DATA.find((s) => s.id === activeStateId);
  }, [activeStateId]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased flex flex-col selection:bg-red-200 selection:text-blue-950">
      
      {currentStateObj ? (
        /* =========================================================================
           DEDICATED STATE PERSONAL SITE (e.g. usroute420.com/CA, usroute420.com/PA)
           ========================================================================= */
        <StatePersonalSite
          state={currentStateObj}
          onBackToNational={handleBackToNational}
          onNavigateToState={handleLaunchStateSite}
          openCalmingModal={() => setIsCalmingModalOpen(true)}
        />
      ) : (
        /* =========================================================================
           MAIN NATIONAL LANDING PAGE (usroute420.com)
           ========================================================================= */
        <>
          {/* Sticky Navigation & Top Utility Bar */}
          <Header
            openCalmingModal={() => setIsCalmingModalOpen(true)}
          />

          {/* Main Content Area: US Route 420 National Landing Page */}
          <main className="flex-1">
            <USRoute420Section
              onLaunchStateSite={handleLaunchStateSite}
            />
          </main>

          {/* Footer */}
          <Footer 
            openCalmingModal={() => setIsCalmingModalOpen(true)}
          />
        </>
      )}

      {/* Calming Guide Modal (Accessible universally across National & State sites) */}
      <CalmingModal
        isOpen={isCalmingModalOpen}
        onClose={() => setIsCalmingModalOpen(false)}
      />
    </div>
  );
}
