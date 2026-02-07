import type { OnboardingState } from '../context/onboardingTypes';
import { encryptData, decryptData } from './encryption';
import { APP_CONFIG } from '../constants/appConfig';

const STORAGE_KEY = APP_CONFIG.storageKey;
const STORAGE_VERSION_KEY = 'trainai_storage_version';

// --- Sync (plaintext) storage - kept for fallback and migration ---

export function loadState(): OnboardingState | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    return JSON.parse(saved) as OnboardingState;
  } catch {
    return null;
  }
}

export function saveState(state: OnboardingState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable - silently fail
  }
}

export function clearState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_VERSION_KEY);
  } catch {
    // Silently fail
  }
}

// --- Async (encrypted) storage ---

export async function loadStateAsync(): Promise<OnboardingState | null> {
  try {
    const version = localStorage.getItem(STORAGE_VERSION_KEY);
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;

    if (version === String(APP_CONFIG.storageVersion)) {
      // Encrypted format (v2+)
      const decrypted = await decryptData(saved);
      return JSON.parse(decrypted) as OnboardingState;
    }

    // Legacy plaintext format - parse and will be re-saved as encrypted
    return JSON.parse(saved) as OnboardingState;
  } catch {
    // If decryption fails, try plaintext parse as fallback
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return null;
      return JSON.parse(saved) as OnboardingState;
    } catch {
      return null;
    }
  }
}

export async function saveStateAsync(state: OnboardingState): Promise<void> {
  try {
    const encrypted = await encryptData(JSON.stringify(state));
    localStorage.setItem(STORAGE_KEY, encrypted);
    localStorage.setItem(STORAGE_VERSION_KEY, String(APP_CONFIG.storageVersion));
  } catch {
    // Fallback to plaintext if encryption not available
    saveState(state);
  }
}
