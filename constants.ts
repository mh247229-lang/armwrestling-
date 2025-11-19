import { AppState } from './types';

export const STORAGE_KEY = 'aw_full_v2_en_updated';

export const DEFAULT_ANGLES = ["45°", "80°", "90°", "100°", "120°", "135°"];
export const DEFAULT_CABLES = ["Front", "High Front", "Low Front", "Side", "High Side", "Low Side"];

export const ANGLE_BENEFITS: Record<string, string> = {
  "45°": "Start/Rise",
  "80°": "Peak Torque",
  "90°": "Defense",
  "100°": "Escape",
  "120°": "Open Arm",
  "135°": "Lockout",
  "140°": "Desperation",
  "160°": "King's Move"
};

export const CABLE_BENEFITS: Record<string, string> = {
  "Front": "Base Power",
  "High Front": "Anti-Toproll",
  "Low Front": "Anti-Hook",
  "Side": "Lateral Power",
  "High Side": "Toproll Finish",
  "Low Side": "Hook Defense"
};

export const DEFAULT_STATE: AppState = {
  tab: "Home",
  profile: {
    age: "", sex: "male", weight: "", weightUnit: "kg",
    height: "", heightUnit: "cm", biceps: "", forearm: "", wrist: "",
    freqPerWeek: "3", notifyTime: "09:00"
  },
  user: null,
  didOnboard: false,
  prs: {},
  pr_history: {},
  media: {},
  sessions: [],
  current: null,
  angles: DEFAULT_ANGLES,
  cables: DEFAULT_CABLES,
  measurements: [],
  charts: { selectedPR: "" },
  exerciseNotes: {} 
};

export const CATALOG = [
  {
    group: "TOP ROLL",
    color: "bg-red-600",
    items: [
      { name: "Top Roll – FreeWeight", mode: "angle", benefit: "Basic back pressure strength for toproll.", angles: DEFAULT_ANGLES },
      { name: "Top Roll – Cable Table", mode: "cable", benefit: "Simulates table pressure." },
      { name: "Low Hand Top Roll", mode: "angle", benefit: "Attacking opponent's bottom fingers.", angles: DEFAULT_ANGLES },
      { name: "Top Roll Riser Lift", mode: "general", benefit: "Vertical wrist lifting strength." },
      { name: "Top Roll Back Pressure", mode: "angle", benefit: "Core pulling power.", angles: DEFAULT_ANGLES },
      { name: "Top Roll Posting Lift", mode: "general", benefit: "High knuckle control." }
    ]
  },
  {
    group: "HOOK / CUP / INSIDE",
    color: "bg-orange-600",
    items: [
      { name: "Cup (Wrist Wrench 6cm)", mode: "angle", benefit: "Thick handle cupping strength.", angles: DEFAULT_ANGLES },
      { name: "Cup (Thick Handle)", mode: "general", benefit: "General wrist flexion." },
      { name: "Static Table Cup Hold", mode: "angle", benefit: "Isometric defense in hook.", angles: DEFAULT_ANGLES },
      { name: "Dynamic Cup Drag (Hook Line)", mode: "cable", benefit: "Dragging opponent into a hook." },
      { name: "High Hook Cup (elbow in, supination)", mode: "angle", benefit: "Offensive high hook.", angles: DEFAULT_ANGLES },
      { name: "Inside Hook Drag", mode: "cable", benefit: "Power drag." },
      { name: "Hook Cup Hold", mode: "general", benefit: "Holding the pocket." },
      { name: "Hook Supination Drag", mode: "cable", benefit: "Twisting opponent palm up." },
      { name: "Hook Wrist Max", mode: "general", benefit: "Max effort wrist flexion." },
      { name: "Hook Low Hand Clamp", mode: "general", benefit: "Defensive hook catch." }
    ]
  },
  {
    group: "SIDE PRESSURE & KING'S MOVE",
    color: "bg-yellow-600",
    items: [
      { name: "Side Cable – Front Pull", mode: "cable", benefit: "Lateral power." },
      { name: "Side Cable (Finish)", mode: "cable", benefit: "Finishing power (To Pin)." },
      { name: "Side Cable (Catch)", mode: "cable", benefit: "Defensive side pressure (From Pin)." },
      { name: "Side Cable – Top Feed", mode: "cable", benefit: "High attachment side pressure." },
      { name: "Side Cable – Low Feed", mode: "cable", benefit: "Low attachment side pressure." },
      { name: "Side Pressure (table, safe)", mode: "general", benefit: "Controlled table side pressure." },
      { name: "King's Move Isometric", mode: "angle", benefit: "Open arm defense.", angles: ["120°", "135°", "140°", "160°"] }
    ]
  },
  {
    group: "BACK PRESSURE & RISE",
    color: "bg-lime-600",
    items: [
      { name: "Back Pressure Hammer", mode: "general", benefit: "Brachioradialis isolation." },
      { name: "Static Rise Hold", mode: "general", benefit: "Knuckle height maintenance." },
      { name: "Rising With Wrist Wrench", mode: "angle", benefit: "Complex riser training.", angles: DEFAULT_ANGLES },
      { name: "Back Pressure With Strap (over thumb)", mode: "angle", benefit: "Pronation focused back pressure.", angles: DEFAULT_ANGLES }
    ]
  },
  {
    group: "PRONATION / SUPINATION / DEVIATION",
    color: "bg-green-600",
    items: [
      { name: "Pronation Strap (over thumb)", mode: "angle", benefit: "Essential toproll twist.", angles: DEFAULT_ANGLES },
      { name: "Supination Strap (under thumb)", mode: "general", benefit: "Hook rotation strength." },
      { name: "Ulnar Deviation (toward pinky)", mode: "general", benefit: "Chop/Down pressure." },
      { name: "Radial Deviation (toward thumb)", mode: "general", benefit: "Rising capability." }
    ]
  },
  {
    group: "WRIST & HAND (ARMWRESTLING)",
    color: "bg-emerald-600",
    items: [
      { name: "Wrist Curl (bar/DB)", mode: "general", benefit: "Flexor mass builder." },
      { name: "Reverse Wrist Curl", mode: "general", benefit: "Extensor training." },
      { name: "Wrist Wrench Cupping (table or cable)", mode: "angle", benefit: "Specific cupping strength.", angles: DEFAULT_ANGLES },
      { name: "Rolling Handle Deadlift", mode: "general", benefit: "Thick bar grip strength." }
    ]
  },
  {
    group: "FINGERS / CONTAINMENT",
    color: "bg-teal-600",
    items: [
      { name: "Finger Walks / Plate Pinch", mode: "general", benefit: "Dynamic finger strength." },
      { name: "Plate Pinch (armwrestling grip)", mode: "general", benefit: "Static finger clamp." },
      { name: "Thick Bar Hold (armwrestling focus)", mode: "general", benefit: "Open hand strength." },
      { name: "Captains of Crush (top roll support)", mode: "general", benefit: "Crushing grip." }
    ]
  },
  {
    group: "CHEST",
    color: "bg-cyan-600",
    items: [
        "Bench Press", "Flat Dumbbell Press", "Incline Barbell Press", "Incline Dumbbell Press",
        "Decline Bench Press", "Decline Dumbbell Press", "Machine Chest Press", "Smith Machine Chest Press",
        "Chest Dip (Weighted)", "Cable Crossover High-to-Low", "Cable Crossover Low-to-High", "Pec Deck Machine",
        "Incline Cable Fly", "Flat Cable Fly", "Decline Cable Fly", "Push-Up", "Weighted Push-Up",
        "Svend Press", "Landmine Press", "Guillotine Press", "Iso-Lateral Chest Press Machine", "Hammer Strength Chest Press"
    ].map(n => ({ name: n, mode: "general", benefit: "Chest hypertrophy and pressing power." }))
  },
  {
    group: "SHOULDER",
    color: "bg-sky-600",
    items: [
        "Overhead Press (Barbell)", "Seated Dumbbell Shoulder Press", "Smith Machine Shoulder Press", "Arnold Press",
        "Lateral Raise (DB)", "Cable Lateral Raise", "Machine Lateral Raise", "Front Raise (Plate/DB)",
        "Reverse Pec Deck (Rear Delt)", "Rear Delt DB Fly", "Face Pull", "Upright Row (EZ Bar)",
        "Landmine Shoulder Press", "Cuban Press", "Y-Raise", "High Incline DB Press", "Single Arm Cable Y-Raise"
    ].map(n => ({ name: n, mode: "general", benefit: "Shoulder stability and overhead strength." }))
  },
  {
    group: "BACK",
    color: "bg-blue-600",
    items: [
        "Pull-Up", "Chin-Up", "Lat Pulldown (Wide)", "Lat Pulldown (Neutral)", "Close Grip Lat Pulldown",
        "Bent Over Barbell Row", "Pendlay Row", "T-Bar Row", "Seated Cable Row", "Single Arm DB Row",
        "Machine Row", "Chest Supported Row", "Cable Straight Arm Pulldown", "Meadows Row", "Deadlift",
        "Rack Pull", "Shrugs"
    ].map(n => ({ name: n, mode: "general", benefit: "Back thickness and pulling power." }))
  },
  {
    group: "ABS",
    color: "bg-indigo-600",
    items: [
        "Hanging Knee Raise", "Hanging Leg Raise", "Toes-to-Bar", "Ab Wheel Rollout", "Cable Crunch",
        "Weighted Sit-Up", "Plank", "Side Plank", "Russian Twist", "Bicycle Crunch", "Reverse Crunch",
        "Captain’s Chair Raise", "Garhammer Raise", "Pallof Press"
    ].map(n => ({ name: n, mode: "general", benefit: "Core stability." }))
  },
  {
    group: "BICEPS",
    color: "bg-violet-600",
    items: [
        "Barbell Curl", "EZ-Bar Curl", "Alternating DB Curl", "Incline DB Curl", "Preacher Curl",
        "Hammer Curl", "Concentration Curl", "Cable Curl", "Reverse Curl", "Zottman Curl",
        "Spider Curl", "Bayesian Curl", "Drag Curl"
    ].map(n => ({ name: n, mode: "general", benefit: "Elbow flexion strength." }))
  },
  {
    group: "TRICEPS",
    color: "bg-purple-600",
    items: [
        "Close-Grip Bench Press", "Weighted Triceps Dip", "Rope Pushdown", "Straight Bar Pushdown",
        "Overhead Rope Extension", "Skullcrusher", "Cross-Body Cable Extension", "Kickback (DB)",
        "Single Arm Pressdown", "JM Press"
    ].map(n => ({ name: n, mode: "general", benefit: "Elbow extension power." }))
  },
  {
    group: "LEG",
    color: "bg-fuchsia-600",
    items: [
        "Back Squat", "Front Squat", "Hack Squat", "Leg Press", "Bulgarian Split Squat",
        "Walking Lunge", "Reverse Lunge", "Step-Up", "Romanian Deadlift", "DB Romanian Deadlift",
        "Hip Thrust", "Glute Bridge", "Leg Extension", "Leg Curl (Seated)", "Leg Curl (Lying)",
        "Standing Calf Raise", "Seated Calf Raise", "Sled Push"
    ].map(n => ({ name: n, mode: "general", benefit: "Lower body drive and balance." }))
  },
  {
    group: "FINGER / GRIP (general)",
    color: "bg-pink-600",
    items: [
        "Plate Pinch Carry", "Captains of Crush (R/L)", "Finger Curls (BB)"
    ].map(n => ({ name: n, mode: "general", benefit: "Raw hand strength." }))
  }
];