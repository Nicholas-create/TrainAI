import type { OnboardingState } from '../context/onboardingTypes';
import { hasYesOnQ1Through6 } from './parqLogic';

export type FlowStep =
  | '/welcome'
  | '/privacy-notice'
  | '/parq'
  | '/medical-clearance'
  | '/profile'
  | '/goals'
  | '/ai-transparency'
  | '/waiver'
  | '/first-win';

const BASE_STEPS: FlowStep[] = [
  '/welcome',
  '/privacy-notice',
  '/parq',
  '/profile',
  '/goals',
  '/ai-transparency',
  '/waiver',
  '/first-win',
];

export function getFlowSteps(state: OnboardingState): FlowStep[] {
  const needsMedicalClearance = hasYesOnQ1Through6(state.parqAnswers);

  if (needsMedicalClearance) {
    const idx = BASE_STEPS.indexOf('/profile');
    const steps = [...BASE_STEPS];
    steps.splice(idx, 0, '/medical-clearance');
    return steps;
  }

  return BASE_STEPS;
}

export function getStepInfo(
  state: OnboardingState,
  currentPath: string,
): { current: number; total: number } {
  const steps = getFlowSteps(state);
  // Exclude /welcome from numbering (it's pre-flow)
  const numberedSteps = steps.filter((s): s is FlowStep => s !== '/welcome');
  const idx = numberedSteps.indexOf(currentPath as typeof numberedSteps[number]);
  return {
    current: idx >= 0 ? idx + 1 : 1,
    total: numberedSteps.length,
  };
}

export function getNextPath(
  state: OnboardingState,
  currentPath: string,
): string | null {
  const steps = getFlowSteps(state);
  const idx = steps.indexOf(currentPath as FlowStep);
  if (idx < 0 || idx >= steps.length - 1) return null;
  return steps[idx + 1];
}

export function getPrevPath(
  state: OnboardingState,
  currentPath: string,
): string | null {
  const steps = getFlowSteps(state);
  const idx = steps.indexOf(currentPath as FlowStep);
  if (idx <= 0) return null;
  return steps[idx - 1];
}
