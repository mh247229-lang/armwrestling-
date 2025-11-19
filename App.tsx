import React, { useState, useEffect } from 'react';
import { Home, Dumbbell, Book, Brain, Settings } from 'lucide-react';
import { AppState, Session, UserProfile } from './types';
import { DEFAULT_STATE, STORAGE_KEY } from './constants';
import { uid } from './utils';
import Onboarding from './components/Onboarding';
import HomeTab from './components/HomeTab';
import WorkoutsTab from './components/WorkoutsTab';
import ExercisesTab from './components/ExercisesTab';
import SecretsTab from './components/SecretsTab';
import SettingsTab from './components/SettingsTab';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);

  // Load State
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Merge saved state with default state to ensure new fields (like exerciseNotes) are present
        setState({ ...DEFAULT_STATE, ...parsed });
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
    setLoaded(true);
  }, []);

  // Save State
  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, loaded]);

  const updateProfile = (patch: Partial<UserProfile>) => {
    setState(prev => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  };

  const connectGoogle = () => {
     // Simulation of Google Login
     setState(prev => ({
        ...prev,
        user: {
            name: "Armwrestler",
            email: "puller@example.com",
            photo: ""
        }
     }));
  };

  const logout = () => {
      if(window.confirm("Log out?")) {
          setState(prev => ({ ...prev, user: null, didOnboard: false }));
      }
  };

  const resetApp = () => {
    if (window.confirm("Are you sure? This will delete all workouts and progress.")) {
      localStorage.removeItem(STORAGE_KEY);
      window.location.reload();
    }
  };

  if (!loaded) return <div className="bg-black h-screen w-screen flex items-center justify-center text-red-600 font-bold">Loading...</div>;

  if (!state.didOnboard) {
    return (
      <div className="bg-black min-h-screen font-sans max-w-[430px] mx-auto relative shadow-2xl shadow-black overflow-hidden">
        <Onboarding state={state} updateProfile={updateProfile} connectGoogle={connectGoogle} finish={() => setState(s => ({ ...s, didOnboard: true }))} />
      </div>
    );
  }

  const NavIcon = ({ tab, icon: Icon, label }: { tab: AppState['tab'], icon: React.ElementType, label: string }) => (
    <button 
      onClick={() => setState(s => ({ ...s, tab }))}
      className={`flex flex-col items-center gap-1 flex-1 transition-colors ${state.tab === tab ? 'text-red-500' : 'text-neutral-500 hover:text-neutral-300'}`}
    >
      <Icon size={24} strokeWidth={state.tab === tab ? 2.5 : 2} />
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );

  return (
    <div className="bg-neutral-950 min-h-screen text-neutral-100 font-sans selection:bg-red-500 selection:text-white">
      <div className="max-w-[430px] mx-auto min-h-screen bg-neutral-950 relative shadow-2xl shadow-black flex flex-col">
        
        {/* Header */}
        <div className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-900 px-6 py-4 flex justify-between items-center">
          <div className="font-black text-lg tracking-tighter">AW<span className="text-red-600">TRAINER</span></div>
          <div className="flex gap-2 items-center">
            {state.user && (
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-xs font-bold text-white border border-neutral-800">
                    {state.user.name[0]}
                </div>
            )}
            {!state.user && (
                <div className="w-8 h-8 rounded-full bg-neutral-900 flex items-center justify-center text-xs font-bold border border-neutral-800 text-neutral-400">
                {state.profile.weight}{state.profile.weightUnit}
                </div>
            )}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 px-4 py-6 overflow-y-auto no-scrollbar scroll-smooth">
          {state.tab === "Home" && <HomeTab state={state} setState={setState} goToTab={(t) => setState(s => ({ ...s, tab: t }))} />}
          {state.tab === "Workouts" && <WorkoutsTab state={state} setState={setState} />}
          {state.tab === "Exercises" && <ExercisesTab state={state} setState={setState} />}
          {state.tab === "Secrets" && <SecretsTab />}
          {state.tab === "Settings" && <SettingsTab state={state} updateProfile={updateProfile} reset={resetApp} logout={logout} />}
        </div>

        {/* Bottom Nav */}
        <div className="h-20 w-full fixed bottom-0 left-1/2 -translate-x-1/2 max-w-[430px] bg-neutral-950/95 backdrop-blur border-t border-red-900/30 z-50 flex items-center justify-around px-2 pb-2">
          <NavIcon tab="Home" icon={Home} label="Home" />
          <NavIcon tab="Workouts" icon={Dumbbell} label="Workouts" />
          <NavIcon tab="Exercises" icon={Book} label="Exercises" />
          <NavIcon tab="Secrets" icon={Brain} label="Secrets" />
          <NavIcon tab="Settings" icon={Settings} label="Settings" />
        </div>

      </div>
    </div>
  );
};

export default App;