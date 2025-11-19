import React from 'react';
import { Play, Plus, Book, Clock, Brain } from 'lucide-react';
import { HeroCard, Button } from './Shared';
import { AppState, Session } from '../types';
import { uid } from '../utils';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  goToTab: (t: AppState['tab']) => void;
}

const HomeTab: React.FC<Props> = ({ state, setState, goToTab }) => {
  const startNewSession = () => {
    const newSession: Session = {
      id: uid(),
      name: `Workout #${state.sessions.length + 1}`,
      startISO: new Date().toISOString(),
      boxes: [],
      notes: ""
    };
    setState((prev) => ({ ...prev, current: newSession, tab: "Workouts" }));
  };

  const requestNotif = () => {
    if ("Notification" in window) {
      Notification.requestPermission().then(p => {
        if(p === 'granted') alert("Reminder set!");
      });
    }
  };

  return (
    <div className="space-y-6 pb-24">
      <div className="flex justify-between items-end mb-4">
        <h1 className="text-3xl font-black text-white">HOME</h1>
        {state.user && (
          <div className="flex items-center gap-2 bg-neutral-900 px-3 py-1 rounded-full border border-neutral-800">
             <div className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-[10px] font-bold">{state.user.name[0]}</div>
             <span className="text-xs text-neutral-300">Hi, {state.user.name.split(' ')[0]}</span>
          </div>
        )}
      </div>

      <HeroCard title="QUICK ACTIONS">
        <div className="space-y-3">
          {state.current ? (
            <Button onClick={() => goToTab("Workouts")} className="w-full">
              <Play size={18} /> RESUME SESSION
            </Button>
          ) : (
            <Button onClick={startNewSession} className="w-full">
              <Plus size={18} /> START WORKOUT
            </Button>
          )}
          <Button variant="secondary" onClick={() => goToTab("Exercises")} className="w-full">
            <Book size={18} /> BROWSE EXERCISES
          </Button>
        </div>
      </HeroCard>

      <HeroCard title="DAILY REMINDER">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-white">{state.profile.notifyTime}</div>
            <div className="text-sm text-neutral-400">{state.profile.freqPerWeek} days / week</div>
          </div>
          <Button variant="outline" onClick={requestNotif}><Clock size={16} /></Button>
        </div>
      </HeroCard>

      <HeroCard title="TIP OF THE DAY">
        <div className="flex gap-4 items-start">
          <Brain className="text-red-500 shrink-0" size={32} />
          <p className="text-neutral-300 italic">
            "Knuckles high, thumb tall, elbow home. Pick your lane (outside roll vs inside cup) before the GO."
          </p>
        </div>
      </HeroCard>
    </div>
  );
};

export default HomeTab;