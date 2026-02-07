import { createContext, useContext, useReducer, useEffect, useState, type ReactNode } from 'react';
import type { OnboardingState, OnboardingAction } from './onboardingTypes';
import { initialState } from './onboardingTypes';
import { onboardingReducer } from './onboardingReducer';
import { loadState, saveState, loadStateAsync, saveStateAsync } from '../utils/storage';
import { APP_CONFIG } from '../constants/appConfig';

interface OnboardingContextValue {
  state: OnboardingState;
  dispatch: React.Dispatch<OnboardingAction>;
  isLoading: boolean;
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

/**
 * Migrate old saved states that lack new fields introduced in legal compliance update.
 */
function migrateState(saved: Record<string, unknown>): OnboardingState {
  const migrated = { ...initialState } as OnboardingState;

  // Copy over all existing fields that match
  for (const key of Object.keys(initialState)) {
    if (key in saved && saved[key] !== undefined) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (migrated as any)[key] = saved[key];
    }
  }

  // Ensure consents object has all fields (merge with defaults)
  if (saved.consents && typeof saved.consents === 'object') {
    migrated.consents = {
      ...initialState.consents,
      ...(saved.consents as Partial<OnboardingState['consents']>),
    };
  }

  // Ensure aiMetadata has all fields
  if (saved.aiMetadata && typeof saved.aiMetadata === 'object') {
    migrated.aiMetadata = {
      ...initialState.aiMetadata,
      ...(saved.aiMetadata as Partial<OnboardingState['aiMetadata']>),
    };
  }

  return migrated;
}

function getInitialState(): OnboardingState {
  const saved = loadState();
  if (!saved) return initialState;
  return migrateState(saved as unknown as Record<string, unknown>);
}

export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(onboardingReducer, null, getInitialState);
  const [isLoading, setIsLoading] = useState(true);

  // Try async (encrypted) load on mount
  useEffect(() => {
    let cancelled = false;

    loadStateAsync().then((saved) => {
      if (cancelled) return;
      if (saved) {
        const migrated = migrateState(saved as unknown as Record<string, unknown>);

        // Check if AI model version changed — flag for re-consent
        if (
          migrated.aiMetadata.modelVersion &&
          migrated.aiMetadata.modelVersion !== APP_CONFIG.aiModelVersion
        ) {
          migrated.consents.aiTransparencyAcknowledged = false;
          migrated.aiMetadata.consentDate = null;
        }

        dispatch({ type: 'HYDRATE', state: migrated });
      }
      setIsLoading(false);
    }).catch(() => {
      if (!cancelled) setIsLoading(false);
    });

    return () => { cancelled = true; };
  }, []);

  // Auto-save on every state change (async encrypted)
  useEffect(() => {
    saveStateAsync(state).catch(() => {
      // Fallback to sync save if async fails
      saveState(state);
    });
  }, [state]);

  return (
    <OnboardingContext.Provider value={{ state, dispatch, isLoading }}>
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
