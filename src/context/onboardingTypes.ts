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

export type Jurisdiction = 'UK' | 'EU' | 'US' | 'OTHER';

export type LegalBasis =
  | 'consent' // Article 9(2)(a) - explicit consent
  | 'health-professional'; // Article 9(2)(h) - future evaluation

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

export interface GranularConsents {
  privacyNotice: boolean;
  healthDataProcessing: boolean;
  automatedDecisionMaking: boolean;
  anonymizedDataForAI: boolean; // optional
  termsOfService: boolean;
  aiTransparencyAcknowledged: boolean;
}

export interface AIMetadata {
  modelVersion: string;
  consentDate: string | null;
}

export interface OnboardingState {
  // PAR-Q
  parqAnswers: ParqAnswers;

  // Medical Clearance
  medicalClearanceConfirmed: boolean;
  medicalClearanceDate: string | null;

  // Consents
  consents: GranularConsents;

  // Jurisdiction
  jurisdiction: Jurisdiction;
  jurisdictionDetectedAt: string | null;

  // AI Metadata
  aiMetadata: AIMetadata;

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
  completedAt: string | null;
  onboardingVersion: string;
}

export const initialState: OnboardingState = {
  parqAnswers: { q1: '', q2: '', q3: '', q4: '', q5: '', q6: '', q7: '' },
  medicalClearanceConfirmed: false,
  medicalClearanceDate: null,
  consents: {
    privacyNotice: false,
    healthDataProcessing: false,
    automatedDecisionMaking: false,
    anonymizedDataForAI: false,
    termsOfService: false,
    aiTransparencyAcknowledged: false,
  },
  jurisdiction: 'OTHER',
  jurisdictionDetectedAt: null,
  aiMetadata: {
    modelVersion: '',
    consentDate: null,
  },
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
  completedAt: null,
  onboardingVersion: '1.0.0',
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
  | { type: 'RESET' }
  | { type: 'SET_MEDICAL_CLEARANCE'; confirmed: boolean }
  | { type: 'SET_CONSENT'; field: keyof GranularConsents; value: boolean }
  | { type: 'SET_JURISDICTION'; jurisdiction: Jurisdiction }
  | { type: 'SET_AI_METADATA'; metadata: AIMetadata }
  | { type: 'SET_ONBOARDING_VERSION'; version: string }
  | { type: 'HYDRATE'; state: OnboardingState };
