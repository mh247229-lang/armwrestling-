import React, { useState, useMemo } from 'react';
import { Brain, X, Sliders, Target, Zap, Shield } from 'lucide-react';
import { Button } from './Shared';
import { DEFAULT_ANGLES, DEFAULT_CABLES } from '../constants';

const TechAnalyzer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [params, setParams] = useState({
    name: "Cup",
    thickness: 4,
    strap: false,
    mode: "Cable",
    subMode: "Front", 
    angle: "90°"
  });

  const analysis = useMemo(() => {
    let thicknessLogic = "";
    if (params.thickness <= 2) thicknessLogic = "Primary focus on **finger strength & containment**. Excellent for preventing finger peeling.";
    else if (params.thickness <= 4) thicknessLogic = "Balanced **Cup torque & clamp pressure**. The standard training range for overall strength.";
    else if (params.thickness <= 6) thicknessLogic = "High **Wrist domination**. Forces heavy forearm recruitment as fingers are compromised.";
    else thicknessLogic = "Extreme **Thick Grip**. Specific counter to Top Rollers. Prevents finger peeling by forcing open-hand strength.";

    const strapLogic = params.strap 
      ? "Strap ON transfers power directly to **Wrist & Forearm**, bypassing finger containment. Allows max loading."
      : "Strap OFF tests **Finger Accuracy** and pure hand integrity.";

    let modeLogic = "";
    if (params.mode === 'Cable') {
      const cableMap: any = {
        "Front": "Targets direct flexion. Builds base cup power.",
        "High Front": "Attacks the riser. Good for high-hook setup.",
        "Low Front": "Drags the opponent down. Defensive hook pressure.",
        "Side": "Pure lateral power. Finishing strength.",
        "High Side": "High attachment side pressure. Attacks toproll and finishes matches.",
        "Low Side": "Low attachment side pressure. Defensive side hook integrity."
      };
      modeLogic = cableMap[params.subMode] || "General cable resistance.";
    } else {
      const elbowMap: any = {
        "Elbow on stomach": "Tight defense. Max body commitment.",
        "Elbow tight": "Standard pulling position.",
        "Elbow away": "Isolates the arm. Reduces body leverage.",
        "Elbow far": "Advanced only. Simulates over-extension."
      };
      modeLogic = elbowMap[params.subMode] || "Free weight isolation.";
    }

    const angleMap: any = {
      "45°": "Rising control & Start position strength.",
      "80°": "The **Peak Torque** angle. Max interaction with opponent's fingers.",
      "90°": "Full Containment. Perfect for defensive catching.",
      "100°": "Back pressure integration. Escaping deep hooks.",
      "120°": "Open arm defense (King's Move base).",
      "135°": "Finishing power & Lockout strength."
    };
    const angleLogic = angleMap[params.angle] || "Specific angle mechanics.";

    return { thicknessLogic, strapLogic, modeLogic, angleLogic };
  }, [params]);

  if (!isOpen) {
    return (
      <Button variant="secondary" onClick={() => setIsOpen(true)} className="w-full mb-6 border border-red-900/30 bg-gradient-to-r from-neutral-900 to-red-950/20">
        <Sliders size={18} className="text-red-500" /> OPEN SMART TECH ANALYZER
      </Button>
    );
  }

  return (
    <div className="bg-neutral-900 border border-red-900/50 rounded-xl p-4 mb-6 shadow-2xl animate-fade-in">
      <div className="flex justify-between items-center mb-4 border-b border-neutral-800 pb-2">
        <h3 className="font-bold text-red-500 flex items-center gap-2"><Brain size={18} /> TECH ANALYZER</h3>
        <button onClick={() => setIsOpen(false)}><X size={18} className="text-neutral-500" /></button>
      </div>

      {/* Controls */}
      <div className="space-y-4 mb-6">
        <div>
           <label className="text-xs text-neutral-400 uppercase font-bold block mb-1">Handle Thickness: {params.thickness}cm</label>
           <input type="range" min="1" max="8" step="0.5" value={params.thickness} onChange={e => setParams({...params, thickness: parseFloat(e.target.value)})} className="w-full accent-red-600 h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer" />
           <div className="flex justify-between text-[10px] text-neutral-600 mt-1"><span>1cm (Fingers)</span><span>8cm (Open Hand)</span></div>
        </div>

        <div className="flex gap-2">
          <button onClick={() => setParams({...params, strap: !params.strap})} className={`flex-1 py-2 rounded text-xs font-bold border ${params.strap ? 'bg-red-900/20 border-red-600 text-red-500' : 'bg-neutral-800 border-neutral-700 text-neutral-400'}`}>
            STRAP: {params.strap ? "ON" : "OFF"}
          </button>
          <select value={params.angle} onChange={e => setParams({...params, angle: e.target.value})} className="flex-1 bg-neutral-800 text-white text-xs rounded border border-neutral-700 px-2 outline-none">
            {DEFAULT_ANGLES.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>

        <div className="flex gap-2">
           <select value={params.mode} onChange={e => setParams({...params, mode: e.target.value, subMode: e.target.value === 'Cable' ? 'Front' : 'Elbow tight'})} className="w-1/3 bg-neutral-800 text-white text-xs rounded border border-neutral-700 px-2 py-2 outline-none">
             <option value="Cable">Cable</option>
             <option value="Free">Free Weight</option>
           </select>
           <select value={params.subMode} onChange={e => setParams({...params, subMode: e.target.value})} className="flex-1 bg-neutral-800 text-white text-xs rounded border border-neutral-700 px-2 py-2 outline-none">
             {params.mode === 'Cable' 
               ? DEFAULT_CABLES.map(o => <option key={o} value={o}>{o}</option>)
               : ["Elbow on stomach", "Elbow tight", "Elbow away", "Elbow far"].map(o => <option key={o} value={o}>{o}</option>)
             }
           </select>
        </div>
      </div>

      {/* Report */}
      <div className="space-y-3 bg-black/40 p-4 rounded-lg border border-neutral-800">
        <div className="flex items-start gap-3">
          <Target size={16} className="text-red-500 mt-1 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-white uppercase">Thickness Impact</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">{analysis.thicknessLogic}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Zap size={16} className="text-yellow-500 mt-1 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-white uppercase">Mechanics ({params.angle})</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">{analysis.angleLogic}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Shield size={16} className="text-blue-500 mt-1 shrink-0" />
          <div>
            <h4 className="text-xs font-bold text-white uppercase">Utility ({params.subMode})</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">{analysis.modeLogic} {analysis.strapLogic}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechAnalyzer;