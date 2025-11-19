import React, { useState } from 'react';
import { Shield, Zap, Dumbbell } from 'lucide-react';
import { Button } from './Shared';
import { AppState, UserProfile, UnitWeight, UnitHeight } from '../types';

interface Props {
  state: AppState;
  updateProfile: (p: Partial<UserProfile>) => void;
  connectGoogle: () => void;
  finish: () => void;
}

const Onboarding: React.FC<Props> = ({ state, updateProfile, connectGoogle, finish }) => {
  const [step, setStep] = useState(0);
  const p = state.profile;

  const steps = [
    {
      render: () => (
        <div className="flex flex-col items-center justify-center h-full text-center p-6">
          <div className="w-full h-64 bg-gradient-to-b from-neutral-900 to-neutral-950 rounded-2xl mb-8 flex items-center justify-center relative border border-neutral-800 shadow-2xl overflow-hidden">
             <div className="relative animate-fade-in">
                <Shield size={120} className="text-neutral-800" strokeWidth={1} />
                <Zap size={60} className="text-red-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_15px_rgba(220,38,38,0.6)]" strokeWidth={3} fill="currentColor" />
                <div className="absolute -bottom-4 -right-4 bg-neutral-900 p-2 rounded-full border border-neutral-800">
                   <Dumbbell size={32} className="text-neutral-400" />
                </div>
             </div>
          </div>
          <h1 className="text-4xl font-black text-white mb-2 tracking-tight">ARMWRESTLING<br /><span className="text-red-600">TRAINER V2</span></h1>
          <p className="text-neutral-400 mb-8 text-lg">Train smart. Angles, cables, and full-body power—organized for you.</p>
          
          <div className="w-full space-y-3">
             <Button onClick={() => setStep(1)} className="w-full text-lg py-4">START TRAINING</Button>
             <Button variant="google" onClick={() => { connectGoogle(); setStep(1); }} className="w-full text-sm py-3 flex justify-center items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                Connect with Google
             </Button>
          </div>
        </div>
      )
    },
    {
      title: "Your Age",
      render: () => (
        <input type="number" value={p.age} onChange={e => updateProfile({ age: e.target.value })} className="bg-neutral-800 text-3xl p-4 w-full text-center rounded-xl text-white border-2 border-transparent focus:border-red-600 outline-none" placeholder="25" autoFocus />
      )
    },
    {
      title: "Your Weight",
      render: () => (
        <div className="flex gap-4">
          <input type="number" value={p.weight} onChange={e => updateProfile({ weight: e.target.value })} className="bg-neutral-800 text-3xl p-4 w-full text-center rounded-xl text-white border-2 border-transparent focus:border-red-600 outline-none" placeholder="80" />
          <select value={p.weightUnit} onChange={(e) => updateProfile({ weightUnit: e.target.value as UnitWeight })} className="bg-neutral-800 text-white rounded-xl px-4 outline-none">
            <option value="kg">kg</option>
            <option value="lb">lb</option>
          </select>
        </div>
      )
    },
    {
      title: "Your Height",
      render: () => (
        <div className="flex flex-col gap-2">
          <div className="flex gap-4">
            <input type="text" value={p.height} onChange={e => updateProfile({ height: e.target.value })} className="bg-neutral-800 text-3xl p-4 w-full text-center rounded-xl text-white border-2 border-transparent focus:border-red-600 outline-none" placeholder={p.heightUnit === 'ft' ? "5'10" : "180"} />
            <select value={p.heightUnit} onChange={(e) => updateProfile({ heightUnit: e.target.value as UnitHeight })} className="bg-neutral-800 text-white rounded-xl px-4 outline-none">
              <option value="cm">cm</option>
              <option value="ft">ft</option>
            </select>
          </div>
          {p.heightUnit === 'ft' && <p className="text-center text-neutral-500 text-sm">Format: 5'9</p>}
        </div>
      )
    },
    { title: "Biceps Size (cm)", render: () => <input type="number" value={p.biceps} onChange={e => updateProfile({ biceps: e.target.value })} className="bg-neutral-800 text-3xl p-4 w-full text-center rounded-xl text-white border-2 border-transparent focus:border-red-600 outline-none" placeholder="40" /> },
    { title: "Forearm Size (cm)", render: () => <input type="number" value={p.forearm} onChange={e => updateProfile({ forearm: e.target.value })} className="bg-neutral-800 text-3xl p-4 w-full text-center rounded-xl text-white border-2 border-transparent focus:border-red-600 outline-none" placeholder="35" /> },
    { title: "Wrist Size (cm)", render: () => <input type="number" value={p.wrist} onChange={e => updateProfile({ wrist: e.target.value })} className="bg-neutral-800 text-3xl p-4 w-full text-center rounded-xl text-white border-2 border-transparent focus:border-red-600 outline-none" placeholder="18" /> },
    { title: "Training Frequency (Days/Week)", render: () => <input type="number" max={7} min={1} value={p.freqPerWeek} onChange={e => updateProfile({ freqPerWeek: e.target.value })} className="bg-neutral-800 text-3xl p-4 w-full text-center rounded-xl text-white border-2 border-transparent focus:border-red-600 outline-none" placeholder="3" /> },
    { title: "Daily Reminder Time", render: () => <input type="time" value={p.notifyTime} onChange={e => updateProfile({ notifyTime: e.target.value })} className="bg-neutral-800 text-3xl p-4 w-full text-center rounded-xl text-white border-2 border-transparent focus:border-red-600 outline-none" /> },
  ];

  const currentStep = steps[step];

  if (step === 0) return currentStep.render();

  return (
    <div className="flex flex-col h-full p-6 justify-between pt-20">
      <div className="w-full bg-neutral-900 h-2 rounded-full mb-8">
        <div className="bg-red-600 h-full rounded-full transition-all duration-300" style={{ width: `${(step / (steps.length - 1)) * 100}%` }}></div>
      </div>
      
      <div className="flex-1 flex flex-col items-center">
        <h2 className="text-2xl font-bold text-white mb-8">{currentStep.title}</h2>
        {currentStep.render()}
      </div>

      <div className="flex gap-4 w-full">
        <Button variant="secondary" onClick={() => setStep(s => s - 1)} className="flex-1">Back</Button>
        <Button onClick={() => {
          if (step === steps.length - 1) finish();
          else setStep(s => s + 1);
        }} className="flex-1">{step === steps.length - 1 ? "Finish" : "Next"}</Button>
      </div>
    </div>
  );
};

export default Onboarding;