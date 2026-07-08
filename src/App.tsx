/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import DashboardView from './components/DashboardView';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');

  const handleStartDemo = () => {
    setView('dashboard');
  };

  const handleBackToHome = () => {
    setView('landing');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {view === 'landing' ? (
        <LandingPage onStartDemo={handleStartDemo} />
      ) : (
        <DashboardView onBackToHome={handleBackToHome} />
      )}
    </div>
  );
}
