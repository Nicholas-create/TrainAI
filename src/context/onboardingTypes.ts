export type ParqAnswer = 'yes' | 'no' | 'unsure' | '';

export type UnitSystem = 'metric' | 'imperial';

export type FitnessLevel = '' | 'beginner' | 'intermediate' | 'advanced';

export type TrainingGoal =
  | ''
  | 'general-fitness'
  | 'strength'
  | 'flexibility'
  | 'balance'
  | 'pain-management'
  | 'weight-loss'
  | 'sport-performance';

export type InjuryStatus = 'active' | 'recovering' | 'chronic';

export interface Injury {
  id: string;
  name: string;
  bodyLocation: string;
  severity: number; // 1-10
  status: InjuryStatus;
}

export interface ParqAnswers {
  q1: ParqAnswer; // Heart condition
  q2: ParqAnswer; // Chest pain during activity
  q3: ParqAnswer; // Chest pain at rest
  q4: ParqAnswer; // Dizziness / loss of balance
  q5: ParqAnswer; // Bone / joint problems
  q6: ParqAnswer; // Blood pressure / heart medication
  q7: ParqAnswer; // Any other reason
}

export interface OnboardingState {
  // PAR-Q
  parqAnswers: ParqAnswers;

  // Profile
  name: string;
  age: string;
  unitSystem: UnitSystem;
  heightCm: string;
  heightFeet: string;
  heightInches: string;
  weightKg: string;
  weightLbs: string;
  medications: string;

  // Goals
  trainingGoal: TrainingGoal;
  fitnessLevel: FitnessLevel;
  injuries: Injury[];

  // Waiver
  waiverAccepted: boolean;
  waiverSignature: string;

  // Tracking
  currentStep: number;
  completed: boolean;
}

export const initialState: OnboardingState = {
  parqAnswers: { q1: '', q2: '', q3: '', q4: '', q5: '', q6: '', q7: '' },
  name: '',
  age: '',
  unitSystem: 'imperial',
  heightCm: '',
  heightFeet: '',
  heightInches: '',
  weightKg: '',
  weightLbs: '',
  medications: '',
  trainingGoal: '',
  fitnessLevel: '',
  injuries: [],
  waiverAccepted: false,
  waiverSignature: '',
  currentStep: 0,
  completed: false,
};

// Actions
export type OnboardingAction =
  | { type: 'SET_PARQ_ANSWER'; question: keyof ParqAnswers; answer: ParqAnswer }
  | { type: 'SET_PROFILE_FIELD'; field: string; value: string }
  | { type: 'SET_UNIT_SYSTEM'; unitSystem: UnitSystem }
  | { type: 'SET_TRAINING_GOAL'; goal: TrainingGoal }
  | { type: 'SET_FITNESS_LEVEL'; level: FitnessLevel }
  | { type: 'ADD_INJURY'; injury: Injury }
  | { type: 'UPDATE_INJURY'; injury: Injury }
  | { type: 'DELETE_INJURY'; id: string }
  | { type: 'SET_WAIVER_ACCEPTED'; accepted: boolean }
  | { type: 'SET_WAIVER_SIGNATURE'; signature: string }
  | { type: 'SET_STEP'; step: number }
  | { type: 'COMPLETE_ONBOARDING' }
  | { type: 'RESET' };
