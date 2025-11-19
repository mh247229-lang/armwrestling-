export const uid = () => Math.random().toString(36).substring(2, 9);

export function getExerciseDetails(item: any, group: string) {
  const isArmwrestling = ["TOP ROLL", "HOOK", "SIDE PRESSURE", "BACK PRESSURE", "PRONATION", "WRIST", "FINGERS"].some(k => group.includes(k));
  
  return {
    image: `https://picsum.photos/800/600?random=${Math.floor(Math.random() * 1000)}`,
    focus: isArmwrestling ? "Forearm, Wrist, Tendon Integrity" : "Target Muscle Hypertrophy & Strength",
    equipment: item.name.toLowerCase().includes("cable") ? "Cable Machine, Handle Attachment" 
               : item.name.toLowerCase().includes("dumb") ? "Dumbbells" 
               : item.name.toLowerCase().includes("bar") ? "Barbell" 
               : "Armwrestling Table / Standard Gym Equipment",
    prep: isArmwrestling 
          ? "Stand at the table or pulley system. Brace your core and align your shoulder with your hand. Maintain a tight angle." 
          : "Set up your station. Ensure stability and proper grip before lifting.",
    execution: isArmwrestling 
          ? "Apply pressure through the wrist and fingers. Do not break your form. Move with your body, not just your arm." 
          : "Control the eccentric phase. Explode on the concentric. Full range of motion.",
    tips: isArmwrestling 
          ? "Keep your knuckles high. Don't let your wrist crack back." 
          : "Breathe out on exertion. Keep core tight."
  };
}