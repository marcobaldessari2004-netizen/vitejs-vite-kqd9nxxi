export type Exercise = {
  id: string;
  name: string;
  type: 'standard' | 'emom';
  targetSets: number;
  targetReps: string;
  restTimer: number;
  weight?: number;
  // Campi EMOM
  emomInterval?: number;      // es. ogni 60s o 20s
  emomDuration?: number;      // durata in minuti del blocco
  emomRounds?: number;        // numero di blocchi (serie di EMOM)
  restBetweenRounds?: number; // recupero tra i blocchi
};

export type Day = {
  id: string;
  name: string;
  exercises: Exercise[];
};

export type WorkoutPlan = {
  id: string;
  name: string;
  description?: string;
  days: Day[];
  isTemplate?: boolean;
};