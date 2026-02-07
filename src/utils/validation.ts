import type { OnboardingState } from '../context/onboardingTypes';
import { allParqAnswered } from './parqLogic';

export function isParqValid(state: OnboardingState): boolean {
  return allParqAnswered(state.parqAnswers);
}

export function isProfileValid(state: OnboardingState): boolean {
  const { name, age, unitSystem } = state;

  if (!name.trim()) return false;

  const ageNum = parseInt(age, 10);
  if (!age || isNaN(ageNum) || ageNum < 13 || ageNum > 120) return false;

  if (unitSystem === 'imperial') {
    const feet = parseInt(state.heightFeet, 10);
    const inches = parseInt(state.heightInches, 10);
    const lbs = parseFloat(state.weightLbs);
    if (!state.heightFeet || isNaN(feet) || feet < 3 || feet > 8) return false;
    if (state.heightInches !== '' && (isNaN(inches) || inches < 0 || inches > 11)) return false;
    if (!state.weightLbs || isNaN(lbs) || lbs < 50 || lbs > 700) return false;
  } else {
    const cm = parseFloat(state.heightCm);
    const kg = parseFloat(state.weightKg);
    if (!state.heightCm || isNaN(cm) || cm < 90 || cm > 250) return false;
    if (!state.weightKg || isNaN(kg) || kg < 25 || kg > 320) return false;
  }

  return true;
}

export function isGoalsValid(state: OnboardingState): boolean {
  return state.trainingGoal !== '' && state.fitnessLevel !== '';
}

export function isWaiverValid(state: OnboardingState): boolean {
  if (!state.waiverAccepted) return false;
  if (!state.consents.termsOfService) return false;
  if (!state.waiverSignature.trim()) return false;
  // Signature must match name (case-insensitive)
  return (
    state.waiverSignature.trim().toLowerCase() ===
    state.name.trim().toLowerCase()
  );
}

export function isPrivacyNoticeValid(state: OnboardingState): boolean {
  return (
    state.consents.privacyNotice &&
    state.consents.healthDataProcessing &&
    state.consents.automatedDecisionMaking
  );
}

export function isMedicalClearanceValid(state: OnboardingState): boolean {
  return state.medicalClearanceConfirmed;
}

export function isAITransparencyValid(state: OnboardingState): boolean {
  return state.consents.aiTransparencyAcknowledged;
}
