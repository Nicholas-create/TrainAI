import type { Jurisdiction } from '../context/onboardingTypes';

const UK_TIMEZONES = ['Europe/London', 'Europe/Belfast', 'Europe/Guernsey', 'Europe/Isle_of_Man', 'Europe/Jersey'];

const US_TIMEZONE_PREFIXES = ['America/', 'US/', 'Pacific/Honolulu'];

export function detectJurisdiction(): Jurisdiction {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

    if (UK_TIMEZONES.includes(tz)) {
      return 'UK';
    }

    if (tz.startsWith('Europe/')) {
      return 'EU';
    }

    if (US_TIMEZONE_PREFIXES.some((prefix) => tz.startsWith(prefix))) {
      return 'US';
    }

    return 'OTHER';
  } catch {
    return 'OTHER';
  }
}
