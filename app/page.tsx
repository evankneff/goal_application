'use client';

import { useState, useEffect } from 'react';
import { AppProvider, useApp } from '@/lib/AppContext';
import Sanctuary from '@/components/zones/Sanctuary';
import MomentumRing from '@/components/zones/MomentumRing';
import TaskList from '@/components/zones/TaskList';
import Controls from '@/components/zones/Controls';
import EmailModal from '@/components/EmailModal';
import GentleNudge from '@/components/GentleNudge';
import DevTools from '@/components/DevTools';
import { shouldShowNudge } from '@/lib/storage';

function HomePage() {
  const { state, incrementInteraction, markEmailSubmitted } = useApp();
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showNudge, setShowNudge] = useState(false);

  // Check for email modal trigger
  useEffect(() => {
    if (state.emailSubmitted) return;

    const checkTriggers = () => {
      const sessionDuration = (Date.now() - state.sessionStartTime) / 1000; // seconds

      // Trigger after 2-3 minutes of interaction OR after completing a cycle
      const timeThreshold = sessionDuration >= 120; // 2 minutes
      const interactionThreshold = state.interactionCount >= 8; // ~complete a full cycle

      if (timeThreshold || interactionThreshold) {
        setShowEmailModal(true);
      }
    };

    const interval = setInterval(checkTriggers, 5000); // Check every 5 seconds

    return () => clearInterval(interval);
  }, [state.emailSubmitted, state.sessionStartTime, state.interactionCount]);

  // Check for nudge trigger on mount
  useEffect(() => {
    if (shouldShowNudge(state.lastVisit)) {
      // Delay showing nudge to allow page to load
      setTimeout(() => setShowNudge(true), 2000);
    }
  }, [state.lastVisit]);

  const handleEmailSubmit = async (email: string) => {
    markEmailSubmitted();
    // Email is already submitted to API by the modal
  };

  return (
    <div className="min-h-screen">
      {/* Main Content Container */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Zone A: Sanctuary */}
        <section>
          <Sanctuary />
        </section>

        {/* Zone B: Momentum Ring */}
        <section>
          <MomentumRing />
        </section>

        {/* Zone C: Task List */}
        <section data-task-list>
          <TaskList />
        </section>

        {/* Zone D: Controls */}
        <section>
          <Controls />
        </section>

        {/* Footer */}
        <footer className="text-center py-8 text-sm text-gray-400">
          <p>Flux MVP - Built with momentum, not streaks</p>
        </footer>
      </main>

      {/* Modals */}
      <EmailModal
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        onSubmit={handleEmailSubmit}
      />

      <GentleNudge
        isOpen={showNudge}
        onClose={() => setShowNudge(false)}
      />

      {/* Developer Tools */}
      <DevTools
        onTriggerNudge={() => setShowNudge(true)}
        onTriggerEmail={() => setShowEmailModal(true)}
      />
    </div>
  );
}

export default function Page() {
  return (
    <AppProvider>
      <HomePage />
    </AppProvider>
  );
}
