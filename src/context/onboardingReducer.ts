import type { OnboardingState, OnboardingAction } from './onboardingTypes';
import { initialState } from './onboardingTypes';

export function onboardingReducer(
  state: OnboardingState,
  action: OnboardingAction
): OnboardingState {
  switch (action.type) {
    case 'SET_PARQ_ANSWER':
      return {
        ...state,
        parqAnswers: {
          ...state.parqAnswers,
          [action.question]: action.answer,
        },
      };

    case 'SET_PROFILE_FIELD':
      return {
        ...state,
        [action.field]: action.value,
      };

    case 'SET_UNIT_SYSTEM':
      return {
        ...state,
        unitSystem: action.unitSystem,
        heightCm: action.unitSystem === 'metric' ? state.heightCm : '',
        heightFeet: action.unitSystem === 'imperial' ? state.heightFeet : '',
        heightInches: action.unitSystem === 'imperial' ? state.heightInches : '',
        weightKg: action.unitSystem === 'metric' ? state.weightKg : '',
        weightLbs: action.unitSystem === 'imperial' ? state.weightLbs : '',
      };

    case 'SET_TRAINING_GOAL':
      return { ...state, trainingGoal: action.goal };

    case 'SET_FITNESS_LEVEL':
      return { ...state, fitnessLevel: action.level };

    case 'ADD_INJURY':
      return { ...state, injuries: [...state.injuries, action.injury] };

    case 'UPDATE_INJURY':
      return {
        ...state,
        injuries: state.injuries.map((inj) =>
          inj.id === action.injury.id ? action.injury : inj
        ),
      };

    case 'DELETE_INJURY':
      return {
        ...state,
        injuries: state.injuries.filter((inj) => inj.id !== action.id),
      };

    case 'SET_WAIVER_ACCEPTED':
      return { ...state, waiverAccepted: action.accepted };

    case 'SET_WAIVER_SIGNATURE':
      return { ...state, waiverSignature: action.signature };

    case 'SET_STEP':
      return { ...state, currentStep: action.step };

    case 'COMPLETE_ONBOARDING':
      return {
        ...state,
        completed: true,
        completedAt: new Date().toISOString(),
      };

    case 'RESET':
      return initialState;

    case 'SET_MEDICAL_CLEARANCE':
      return {
        ...state,
        medicalClearanceConfirmed: action.confirmed,
        medicalClearanceDate: action.confirmed ? new Date().toISOString() : null,
      };

    case 'SET_CONSENT':
      return {
        ...state,
        consents: {
          ...state.consents,
          [action.field]: action.value,
        },
      };

    case 'SET_JURISDICTION':
      return {
        ...state,
        jurisdiction: action.jurisdiction,
        jurisdictionDetectedAt: new Date().toISOString(),
      };

    case 'SET_AI_METADATA':
      return {
        ...state,
        aiMetadata: action.metadata,
      };

    case 'SET_ONBOARDING_VERSION':
      return {
        ...state,
        onboardingVersion: action.version,
      };

    case 'HYDRATE':
      return action.state;

    default:
      return state;
  }
}
