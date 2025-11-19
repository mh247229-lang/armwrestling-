export type UnitWeight = 'kg' | 'lb';
export type UnitHeight = 'cm' | 'ft';
export type Hand = 'R' | 'L';

export interface UserProfile {
  age: string;
  sex: 'male' | 'female';
  weight: string;
  weightUnit: UnitWeight;
  height: string;
  heightUnit: UnitHeight;
  biceps: string;
  forearm: string;
  wrist: string;
  freqPerWeek: string;
  notifyTime: string;
}

export interface AuthUser {
  name: string;
  email: string;
  photo: string;
}

export interface SetData {
  id: string;
  hand: Hand;
  weight: string;
  unit: UnitWeight;
  mode: 'reps' | 'hold';
  reps: string;
  hold: string;
  angle: string;
  cable: string;
  img: string;
  showInfo: boolean;
}

export interface SessionExercise {
  id: string;
  exercise: string;
  anglesOverride?: string[];
  sets: SetData[];
}

export interface SessionBox {
  id: string;
  title: string;
  items: SessionExercise[];
}

export interface Session {
  id: string;
  name: string;
  startISO: string;
  boxes: SessionBox[];
  notes: string;
}

export interface AppState {
  tab: "Home" | "Workouts" | "Exercises" | "Secrets" | "Settings";
  profile: UserProfile;
  user: AuthUser | null;
  didOnboard: boolean;
  prs: Record<string, any>;
  pr_history: Record<string, any>;
  media: Record<string, any>;
  sessions: Session[];
  current: Session | null;
  angles: string[];
  cables: string[];
  measurements: any[];
  charts: { selectedPR: string };
  exerciseNotes: Record<string, string>;
}