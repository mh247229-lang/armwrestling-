import React, { useState } from 'react';
import { Dumbbell, Trash2, X, Plus } from 'lucide-react';
import { Button } from './Shared';
import { AppState, Session, SetData, Hand } from '../types';
import { CATALOG, ANGLE_BENEFITS, CABLE_BENEFITS, DEFAULT_ANGLES, DEFAULT_CABLES } from '../constants';
import { uid } from '../utils';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const WorkoutsTab: React.FC<Props> = ({ state, setState }) => {
  const [isPickerOpen, setPickerOpen] = useState(false);
  const [targetBoxId, setTargetBoxId] = useState<string | null>(null);
  
  const updateCurrent = (fn: (s: Session) => Session) => {
    setState((prev) => {
      if (!prev.current) return prev;
      return { ...prev, current: fn(prev.current) };
    });
  };

  const addBox = () => updateCurrent(s => ({ ...s, boxes: [...s.boxes, { id: uid(), title: "New Group", items: [] }] }));
  const removeBox = (bid: string) => updateCurrent(s => ({ ...s, boxes: s.boxes.filter(b => b.id !== bid) }));
  const renameBox = (bid: string, t: string) => updateCurrent(s => ({
    ...s, boxes: s.boxes.map(b => b.id === bid ? { ...b, title: t } : b)
  }));

  const addExToBox = (name: string) => {
    if (!targetBoxId) return;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const catItem = CATALOG.flatMap(g => g.items).find(i => i.name === name);
    updateCurrent(s => ({
      ...s, boxes: s.boxes.map(b => b.id === targetBoxId ? {
        ...b, items: [...b.items, { id: uid(), exercise: name, sets: [] }]
      } : b)
    }));
    setPickerOpen(false);
  };

  const removeEx = (bid: string, eid: string) => updateCurrent(s => ({
    ...s, boxes: s.boxes.map(b => b.id === bid ? { ...b, items: b.items.filter(i => i.id !== eid) } : b)
  }));

  const addSet = (bid: string, eid: string) => {
    let catItem = null;
    state.current?.boxes.forEach(b => b.items.forEach(i => { if(i.id===eid) catItem = CATALOG.flatMap(g=>g.items).find(c => c.name === i.exercise)}));

    const newSet: SetData = {
      id: uid(), hand: "R", weight: "10", unit: "kg", mode: "reps", reps: "10", hold: "10s",
      angle: catItem?.angles ? catItem.angles[0] : "-",
      cable: "Front", img: "", showInfo: false
    };
    
    updateCurrent(s => ({
      ...s, boxes: s.boxes.map(b => b.id === bid ? {
        ...b, items: b.items.map(i => i.id === eid ? { ...i, sets: [...i.sets, newSet] } : i)
      } : b)
    }));
  };

  const updateSet = (bid: string, eid: string, sid: string, patch: Partial<SetData>) => {
    updateCurrent(s => ({
      ...s, boxes: s.boxes.map(b => b.id === bid ? {
        ...b, items: b.items.map(i => i.id === eid ? {
          ...i, sets: i.sets.map(set => set.id === sid ? { ...set, ...patch } : set)
        } : i)
      } : b)
    }));
  };

  const removeSet = (bid: string, eid: string, sid: string) => {
    updateCurrent(s => ({
      ...s, boxes: s.boxes.map(b => b.id === bid ? {
        ...b, items: b.items.map(i => i.id === eid ? {
          ...i, sets: i.sets.filter(set => set.id !== sid)
        } : i)
      } : b)
    }));
  };

  const finishSession = () => {
    setState((prev) => ({
        ...prev,
        sessions: [prev.current!, ...prev.sessions],
        current: null,
        tab: "Home"
    }));
  };

  if (!state.current) {
    return (
      <div className="h-full flex flex-col justify-center items-center pb-20">
        <Dumbbell size={64} className="text-neutral-800 mb-4" />
        <Button onClick={() => {
             const newSession: Session = { id: uid(), name: `Workout #${state.sessions.length + 1}`, startISO: new Date().toISOString(), boxes: [], notes: "" };
             setState((prev) => ({ ...prev, current: newSession }));
        }}>+ NEW TRAINING</Button>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-black uppercase text-white truncate max-w-[200px]">{state.current.name}</h1>
        <Button variant="primary" onClick={finishSession} className="py-2 px-3 text-xs">FINISH</Button>
      </div>

      {state.current.boxes.map(box => (
        <div key={box.id} className="bg-neutral-900/50 border border-neutral-800 rounded-xl overflow-hidden mb-6">
          <div className="bg-neutral-900 p-3 flex justify-between items-center border-b border-neutral-800">
            <input 
              value={box.title} 
              onChange={(e) => renameBox(box.id, e.target.value)}
              className="bg-transparent font-bold text-red-500 outline-none w-full"
            />
            <button onClick={() => removeBox(box.id)} className="text-neutral-600 hover:text-red-500"><Trash2 size={16} /></button>
          </div>
          <div className="p-3 space-y-4">
            {box.items.map(item => {
               const catInfo = CATALOG.flatMap(g => g.items).find(c => c.name === item.exercise);
               return (
                <div key={item.id} className="bg-black/40 rounded-lg p-3 border border-neutral-800/50">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-bold text-white">{item.exercise}</h4>
                      {catInfo && <span className="text-[10px] uppercase bg-neutral-800 text-neutral-400 px-1.5 py-0.5 rounded">{catInfo.mode}</span>}
                    </div>
                    <div className="flex gap-2">
                       <button onClick={() => removeEx(box.id, item.id)} className="text-neutral-600"><X size={16} /></button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {item.sets.map((set, idx) => (
                      <div key={set.id} className="flex flex-wrap gap-2 items-center text-sm bg-neutral-900/80 p-2 rounded border border-neutral-800">
                        <div className="text-neutral-500 text-xs w-4">#{idx+1}</div>
                        <select 
                          value={set.hand} 
                          onChange={(e) => updateSet(box.id, item.id, set.id, { hand: e.target.value as Hand })}
                          className="bg-neutral-800 text-white rounded px-1 py-1 text-xs outline-none border border-neutral-700"
                        >
                          <option value="R">R</option>
                          <option value="L">L</option>
                        </select>
                        
                        <div className="flex items-center bg-neutral-800 rounded border border-neutral-700 overflow-hidden">
                          <input 
                            type="number" className="w-12 bg-transparent text-center text-white outline-none py-1 text-xs" 
                            value={set.weight} onChange={e => updateSet(box.id, item.id, set.id, { weight: e.target.value })} 
                          />
                          <span className="text-[10px] text-neutral-500 px-1 border-l border-neutral-700">{set.unit}</span>
                        </div>

                        {set.mode === 'reps' ? (
                           <input 
                             type="number" className="w-10 bg-neutral-800 text-center text-white outline-none py-1 rounded border border-neutral-700 text-xs" 
                             placeholder="Reps" value={set.reps} onChange={e => updateSet(box.id, item.id, set.id, { reps: e.target.value })} 
                           />
                        ) : (
                           <input 
                             type="text" className="w-12 bg-neutral-800 text-center text-white outline-none py-1 rounded border border-neutral-700 text-xs" 
                             placeholder="Time" value={set.hold} onChange={e => updateSet(box.id, item.id, set.id, { hold: e.target.value })} 
                           />
                        )}

                        {catInfo?.mode === 'angle' && (
                           <div className="flex flex-col relative">
                             <label className="text-[8px] text-neutral-500 absolute -top-3 left-0 w-full text-center uppercase font-bold">ANGLE</label>
                             <select value={set.angle} onChange={e => updateSet(box.id, item.id, set.id, { angle: e.target.value })} className="w-16 bg-neutral-800 text-xs text-white rounded-t py-1 border border-neutral-700 outline-none">
                                {(catInfo.angles || DEFAULT_ANGLES).map(a => <option key={a} value={a}>{a}</option>)}
                             </select>
                             <div className="text-[9px] bg-red-900/30 text-red-400 px-1 text-center rounded-b border-x border-b border-neutral-700 h-4 flex items-center justify-center">
                                {ANGLE_BENEFITS[set.angle] || "Angle"}
                             </div>
                           </div>
                        )}
                         {catInfo?.mode === 'cable' && (
                           <div className="flex flex-col relative">
                             <label className="text-[8px] text-neutral-500 absolute -top-3 left-0 w-full text-center uppercase font-bold">CABLE</label>
                             <select value={set.cable} onChange={e => updateSet(box.id, item.id, set.id, { cable: e.target.value })} className="w-16 bg-neutral-800 text-xs text-white rounded-t py-1 border border-neutral-700 outline-none">
                                {DEFAULT_CABLES.map(c => <option key={c} value={c}>{c}</option>)}
                             </select>
                             <div className="text-[9px] bg-blue-900/30 text-blue-400 px-1 text-center rounded-b border-x border-b border-neutral-700 h-4 flex items-center justify-center whitespace-nowrap overflow-hidden w-16">
                                {CABLE_BENEFITS[set.cable] || "Mode"}
                             </div>
                           </div>
                        )}

                        <button onClick={() => removeSet(box.id, item.id, set.id)} className="ml-auto text-neutral-600 hover:text-red-900"><Trash2 size={14} /></button>
                      </div>
                    ))}
                  </div>
                  
                  <button onClick={() => addSet(box.id, item.id)} className="w-full mt-2 py-2 border border-dashed border-neutral-700 text-neutral-500 text-xs rounded hover:bg-neutral-800 hover:text-neutral-300 transition-colors flex justify-center items-center gap-1">
                    <Plus size={12} /> ADD SET
                  </button>
                </div>
              );
            })}
            <Button variant="secondary" className="w-full py-2 text-sm" onClick={() => { setTargetBoxId(box.id); setPickerOpen(true); }}>
              + ADD EXERCISE
            </Button>
          </div>
        </div>
      ))}

      <Button variant="outline" onClick={addBox} className="w-full border-dashed py-4 text-neutral-400">
        + ADD TRAINING GROUP
      </Button>

      {isPickerOpen && (
        <div className="fixed inset-0 z-[60] bg-black/90 flex flex-col animate-fade-in">
          <div className="flex justify-between items-center p-4 border-b border-neutral-800 bg-neutral-950">
            <h2 className="font-bold text-white">Select Exercise</h2>
            <button onClick={() => setPickerOpen(false)}><X className="text-white" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {CATALOG.map(group => (
              <div key={group.group}>
                <h3 className="text-xs font-bold text-neutral-500 mb-2 uppercase tracking-wider flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${group.color}`}></div> {group.group}
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {group.items.map(item => (
                    <button 
                      key={item.name} 
                      onClick={() => addExToBox(item.name)}
                      className="text-left p-3 bg-neutral-900 border border-neutral-800 rounded-lg hover:bg-neutral-800 active:scale-[0.98] transition-transform"
                    >
                      <div className="text-sm font-medium text-white">{item.name}</div>
                      <div className="text-[10px] text-neutral-500 mt-1 truncate">{item.benefit}</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutsTab;