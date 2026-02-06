import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { OnboardingState, OnboardingAction } from './onboardingTypes';
import { initialState } from './onboardingTypes';
import { onboardingReducer } from './onboardingReducer';
import { loadState, saveState } from '../utils/storage';

interface OnboardingContextValue {
  state: OnboardingState;
  dispatch: React.Dispatch<OnboardingAction>;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

function getInitialState(): OnboardingState {
  const saved = loadState();
  return saved ?? initialState;
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(onboardingReducer, null, getInitialState);

  // Auto-save on every state change
  useEffect(() => {
    saveState(state);
  }, [state]);

  return (
    <OnboardingContext.Provider value={{ state, dispatch }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding(): OnboardingContextValue {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
}
