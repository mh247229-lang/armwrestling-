import React from 'react';
import { HeroCard } from './Shared';
import TechAnalyzer from './TechAnalyzer';

const SecretsTab: React.FC = () => {
  const categories = [
    {
        title: "TOPROLL MASTERY",
        secrets: [
            { title: "Low Hand Toproll", text: "The ultimate counter to a hook. Attack their bottom fingers. Drop your wrist, pronate hard through your thumb, and drag straight back." },
            { title: "Posting Toproll", text: "Climb high. Attack their fingertips. Keep your knuckle high and drive through your index finger." },
            { title: "Defensive Toproll", text: "If you are losing center, pronate and pull back. Do not try to hit sideways. Open their hand first." }
        ]
    },
    {
        title: "HOOK WARFARE",
        secrets: [
            { title: "Supination Drag", text: "Don't just cup. Supinate (turn palm up) as you drag. This forces their wrist to break sideways." },
            { title: "High Hook", text: "Keep your elbow inside, but drive your shoulder forward. Attack their radial bone (top of forearm) while in a hook." },
            { title: "The Desperation Hook", text: "If you are pinned, drop your shoulder below the table and commit 100% of your bodyweight to the catch." }
        ]
    },
    {
        title: "THE PRESS",
        secrets: [
            { title: "Flop Press", text: "Advanced move. Abandon your wrist. Push with your tricep and shoulder. Speed is key." },
            { title: "Shoulder Commit", text: "Your shoulder must be behind your hand. If your hand is outside your shoulder, you will break your arm." }
        ]
    },
    {
        title: "DEFENSE & RECOVERY",
        secrets: [
            { title: "The King's Move", text: "Drop below the table. Lock your elbow at the end range. Use bone lock, not muscle. Dangerous but effective." },
            { title: "Escaping the Hook", text: "If caught deep, do not pull back. Push forward and pronate to slip out to the straps." }
        ]
    }
  ];

  return (
    <div className="pb-24">
      <h1 className="text-3xl font-black text-white mb-6">SECRETS</h1>
      <p className="text-neutral-400 mb-6 text-sm">
        The complete encyclopedia of armwrestling mechanics, counters, and finishing moves.
      </p>
      
      <TechAnalyzer />

      <div className="space-y-8 mt-8">
        {categories.map((cat) => (
            <div key={cat.title}>
                <h3 className="text-lg font-black text-white border-l-4 border-red-600 pl-3 mb-4">{cat.title}</h3>
                <div className="space-y-4">
                    {cat.secrets.map(s => (
                        <HeroCard key={s.title} title={s.title}>
                            <p className="text-sm text-neutral-300 leading-relaxed">{s.text}</p>
                        </HeroCard>
                    ))}
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default SecretsTab;