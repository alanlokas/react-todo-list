import React, { useState, useEffect } from 'react';
import { getUserProfile } from './utils/storage';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Archive from './components/Archive';
import { LayoutDashboard, Archive as ArchiveIcon, Settings } from 'lucide-react';
import './App.css';

function App() {
  const [userProfile, setUserProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'archive', 'settings'

  useEffect(() => {
    const profile = getUserProfile();
    setUserProfile(profile);
  }, []);

  const handleOnboardingComplete = (profile) => {
    setUserProfile(profile);
    setActiveTab('dashboard');
  };

  if (!userProfile) return <div className="loading">Loading...</div>;

  if (!userProfile.onboardingComplete) {
    return <Onboarding onComplete={handleOnboardingComplete} initialProfile={userProfile} />;
  }

  return (
    <div className="app-container">
      <nav className="sidebar">
        <div className="sidebar-brand">
          <h2>SpendWise</h2>
        </div>
        <ul className="sidebar-nav">
          <li className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
            <LayoutDashboard size={20} /> <span>Dashboard</span>
          </li>
          <li className={activeTab === 'archive' ? 'active' : ''} onClick={() => setActiveTab('archive')}>
            <ArchiveIcon size={20} /> <span>Archive</span>
          </li>
          <li className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>
            <Settings size={20} /> <span>Settings</span>
          </li>
        </ul>
      </nav>

      <main className="main-content">
        {activeTab === 'dashboard' && <Dashboard userProfile={userProfile} />}
        {activeTab === 'archive' && <Archive />}
        {activeTab === 'settings' && (
           <div className="settings-page">
             <div className="card">
               <h2>Settings</h2>
               <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>Update your income sources and profile settings.</p>
               <button className="btn-add" onClick={() => setUserProfile({ ...userProfile, onboardingComplete: false })}>
                 Edit Income Sources
               </button>
             </div>
           </div>
        )}
      </main>
    </div>
  );
}

export default App;
