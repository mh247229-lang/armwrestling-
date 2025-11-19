import React from 'react';
import { LogOut, AlertCircle } from 'lucide-react';
import { HeroCard, Button } from './Shared';
import { AppState, UserProfile } from '../types';

interface Props {
  state: AppState;
  updateProfile: (p: Partial<UserProfile>) => void;
  reset: () => void;
  logout: () => void;
}

const SettingsTab: React.FC<Props> = ({ state, updateProfile, reset, logout }) => {
  const p = state.profile;
  const Field = ({ label, val, k, type = "text" }: any) => (
    <div className="flex justify-between items-center py-3 border-b border-neutral-800">
      <span className="text-neutral-400 text-sm">{label}</span>
      <input type={type} value={val} onChange={e => updateProfile({ [k]: e.target.value })} className="bg-transparent text-right text-white outline-none w-32 focus:text-red-500" />
    </div>
  );

  return (
    <div className="pb-24">
      <h1 className="text-3xl font-black text-white mb-6">SETTINGS</h1>

      {state.user && (
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-4 mb-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-xl font-bold text-white">
                {state.user.name[0]}
            </div>
            <div>
                <h3 className="font-bold text-white">{state.user.name}</h3>
                <p className="text-xs text-neutral-500">{state.user.email}</p>
            </div>
            <button onClick={logout} className="ml-auto text-red-500 hover:bg-red-950/30 p-2 rounded-full">
                <LogOut size={20} />
            </button>
        </div>
      )}
      
      <HeroCard title="PROFILE">
         <Field label="Age" val={p.age} k="age" type="number" />
         <Field label="Weight" val={p.weight} k="weight" type="number" />
         <Field label="Height" val={p.height} k="height" />
         <Field label="Biceps (cm)" val={p.biceps} k="biceps" type="number" />
         <Field label="Forearm (cm)" val={p.forearm} k="forearm" type="number" />
         <Field label="Wrist (cm)" val={p.wrist} k="wrist" type="number" />
         <Field label="Freq/Week" val={p.freqPerWeek} k="freqPerWeek" type="number" />
         <Field label="Notify Time" val={p.notifyTime} k="notifyTime" type="time" />
      </HeroCard>

      <div className="mt-8 space-y-3">
        {state.user && (
             <Button variant="outline" onClick={logout} className="w-full border-red-900/30 text-red-500">
             <LogOut size={18} /> LOGOUT
           </Button>
        )}
        <Button variant="danger" onClick={reset} className="w-full">
          <AlertCircle size={18} /> CLEAR ALL DATA
        </Button>
        <p className="text-center text-xs text-neutral-600 mt-4">Armwrestling Trainer V2 • Build 2.1.0</p>
      </div>
    </div>
  );
};

export default SettingsTab;