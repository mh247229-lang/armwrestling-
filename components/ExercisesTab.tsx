import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronRight, Dumbbell, Youtube, Edit3, Target } from 'lucide-react';
import { AppState } from '../types';
import { CATALOG, ANGLE_BENEFITS, DEFAULT_ANGLES, DEFAULT_CABLES, CABLE_BENEFITS } from '../constants';
import { getExerciseDetails } from '../utils';

interface Props {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const ExercisesTab: React.FC<Props> = ({ state, setState }) => {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);
  
  const filteredCatalog = useMemo(() => CATALOG.map(group => ({
    ...group,
    items: group.items.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
  })).filter(group => group.items.length > 0), [search]);

  const toggleExpand = (name: string) => setExpanded(expanded === name ? null : name);

  const updateNote = (name: string, text: string) => {
    setState((prev) => ({
      ...prev,
      exerciseNotes: { ...prev.exerciseNotes, [name]: text }
    }));
  };

  const DetailSection = ({ title, text }: { title: string, text: string }) => (
    <div className="mb-4">
      <h4 className="text-xs font-black text-red-500 uppercase mb-1 tracking-wider">{title}</h4>
      <p className="text-sm text-neutral-300 leading-relaxed">{text}</p>
    </div>
  );

  return (
    <div className="pb-24">
      <h1 className="text-3xl font-black text-white mb-6">EXERCISES</h1>
      
      <div className="relative mb-6">
        <Search className="absolute left-3 top-3 text-neutral-500" size={18} />
        <input 
          type="text" 
          placeholder="Search exercises..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-neutral-900 border border-neutral-800 rounded-xl py-3 pl-10 pr-4 text-white outline-none focus:border-red-600 placeholder:text-neutral-600"
        />
      </div>

      <div className="space-y-4">
        {filteredCatalog.map(group => (
          <div key={group.group}>
            <h3 className="text-xs font-bold text-neutral-500 mb-2 uppercase tracking-wider flex items-center gap-2 ml-1">
               <div className={`w-2 h-2 rounded-full ${group.color}`}></div> {group.group}
            </h3>
            <div className="space-y-3">
              {group.items.map(item => {
                const isExp = expanded === item.name;
                const details = getExerciseDetails(item, group.group);
                const note = state.exerciseNotes[item.name] || "";

                return (
                  <div key={item.name} className={`bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden transition-all duration-300 ${isExp ? 'shadow-[0_0_15px_rgba(0,0,0,0.5)] border-neutral-700' : ''}`}>
                    <button 
                      onClick={() => toggleExpand(item.name)}
                      className="w-full flex justify-between items-center p-4 text-left hover:bg-neutral-800/50 transition-colors"
                    >
                      <div>
                        <h4 className={`font-bold text-sm ${isExp ? 'text-red-500' : 'text-white'}`}>{item.name}</h4>
                        {!isExp && <p className="text-[10px] text-neutral-500 mt-0.5 truncate w-48">{item.benefit}</p>}
                      </div>
                      {isExp ? <ChevronDown className="text-red-500" size={20} /> : <ChevronRight className="text-neutral-600" size={20} />}
                    </button>
                    
                    {isExp && (
                      <div className="p-4 pt-0 animate-fade-in">
                         {/* Image Placeholder */}
                         <div className="w-full h-48 bg-neutral-950 rounded-lg mb-4 relative overflow-hidden group">
                            <div className="absolute inset-0 flex items-center justify-center text-neutral-700 bg-neutral-800">
                               <Dumbbell size={48} />
                            </div>
                            <img src={details.image} className="w-full h-full object-cover relative z-10 opacity-80 group-hover:scale-105 transition-transform duration-700" alt={item.name} onError={(e) => e.currentTarget.style.display = 'none'} />
                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent z-20"></div>
                            <div className="absolute bottom-2 left-3 z-30">
                               <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded uppercase font-bold tracking-wider">{item.mode} MODE</span>
                            </div>
                         </div>
                         
                         {/* YouTube Link Button */}
                         <a 
                            href={`https://www.youtube.com/results?search_query=armwrestling+${item.name.replace(/\s/g, '+')}`}
                            target="_blank" 
                            rel="noreferrer"
                            className="flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg mb-4 font-bold text-xs transition-colors shadow-lg shadow-red-900/20"
                         >
                            <Youtube size={16} /> WATCH TUTORIAL
                         </a>

                         <h2 className="text-xl font-black text-white mb-4 leading-tight">{item.name}</h2>

                         {/* Notes Section */}
                         <div className="mb-6">
                            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-neutral-400 uppercase tracking-wider">
                              <Edit3 size={12} /> Personal Notes
                            </div>
                            <textarea 
                              value={note}
                              onChange={(e) => updateNote(item.name, e.target.value)}
                              placeholder="Write your cues, settings, or reminders here..."
                              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-sm text-neutral-300 focus:border-red-600 focus:text-white outline-none min-h-[80px] resize-none"
                            />
                         </div>

                         <DetailSection title="Focus Areas" text={details.focus} />
                         <DetailSection title="Equipment" text={details.equipment} />
                         <DetailSection title="Preparation" text={details.prep} />
                         <DetailSection title="Execution" text={details.execution} />
                         <DetailSection title="Key Tips" text={details.tips} />

                         {/* Mode Specific Table */}
                         {item.mode === 'angle' && (
                           <div className="mt-6 border-t border-neutral-800 pt-4">
                             <h4 className="text-xs font-black text-white uppercase mb-2 flex items-center gap-2"><Target size={12} className="text-red-500" /> Angle Benefits</h4>
                             <div className="grid grid-cols-2 gap-2">
                               {/* @ts-ignore */}
                               {(item.angles || DEFAULT_ANGLES).map((a: any) => (
                                 <div key={a} className="bg-neutral-950 p-2 rounded border border-neutral-800 flex justify-between items-center">
                                    <span className="text-xs font-bold text-white">{a}</span>
                                    <span className="text-[10px] text-neutral-500">{ANGLE_BENEFITS[a] || "General"}</span>
                                 </div>
                               ))}
                             </div>
                           </div>
                         )}

                         {item.mode === 'cable' && (
                           <div className="mt-6 border-t border-neutral-800 pt-4">
                             <h4 className="text-xs font-black text-white uppercase mb-2 flex items-center gap-2"><Target size={12} className="text-blue-500" /> Cable Direction Benefits</h4>
                             <div className="grid grid-cols-1 gap-2">
                               {DEFAULT_CABLES.map((c) => (
                                 <div key={c} className="bg-neutral-950 p-2 rounded border border-neutral-800 flex justify-between items-center">
                                    <span className="text-xs font-bold text-white">{c}</span>
                                    <span className="text-[10px] text-neutral-500">{CABLE_BENEFITS[c] || "General"}</span>
                                 </div>
                               ))}
                             </div>
                           </div>
                         )}

                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        {filteredCatalog.length === 0 && (
          <div className="text-center text-neutral-500 py-10">
            No exercises found.
          </div>
        )}
      </div>
    </div>
  );
};

export default ExercisesTab;