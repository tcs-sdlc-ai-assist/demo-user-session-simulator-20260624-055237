import { DemoUserSession } from '../context/DemoUserProvider';
import { MaskedDemoUser } from '../data/demoUsers';

// Key for session storage (per browser session)
const SESSION_KEY = 'demoUserSession';

/**
 * Initializes mock session data for a user.
 * @param user The masked demo user.
 * @returns Session data object.
 */
export function initSessionData(user: MaskedDemoUser): Record<string, unknown> {
  // Simulate user-specific session data (all non-PII)
  return {
    welcomeMessage: `Welcome, ${user.displayName}!`,
    lastLogin: new Date().toISOString(),
    // Add more mock fields as needed, but never unmasked PII
  };
}

/**
 * Persists the session to sessionStorage.
 * @param session The session to persist.
 */
export function persistSession(session: DemoUserSession): void {
  try {
    // Only store masked user data and sessionData
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (e) {
    // Optionally log error to a masked log utility
    // Do not throw to avoid breaking UI
  }
}

/**
 * Restores the session from sessionStorage.
 * @returns The restored session or null.
 */
export function restoreSession(): DemoUserSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session: DemoUserSession = JSON.parse(raw);
    // Defensive: ensure user is masked
    if (
      session &&
      session.user &&
      typeof session.user.maskedUsername === 'string' &&
      typeof session.user.maskedEmail === 'string'
    ) {
      return session;
    }
    return null;
  } catch (e) {
    // Optionally log error to a masked log utility
    return null;
  }
}

/**
 * Clears the session from sessionStorage.
 */
export function clearSession(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch (e) {
    // Optionally log error to a masked log utility
  }
}