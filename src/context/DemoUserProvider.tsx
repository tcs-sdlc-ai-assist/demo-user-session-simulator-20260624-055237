import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { DemoUser, MaskedDemoUser } from '../data/demoUsers';
import { maskPII } from '../utils/PIIMasker';
import * as SessionManager from '../utils/SessionManager';
import demoUsers from '../data/demoUsers';

// Types for session and context
export interface DemoUserSession {
  user: MaskedDemoUser;
  sessionData: Record<string, unknown>;
}

interface DemoUserContextType {
  session: DemoUserSession | null;
  demoUsers: MaskedDemoUser[];
  selectUser: (userId: string) => Promise<void>;
  logout: () => void;
  isSimulated: boolean;
  error: string | null;
  clearError: () => void;
}

const DemoUserContext = createContext<DemoUserContextType | undefined>(undefined);

/**
 * DemoUserProvider - Context provider for managing demo user state, session, and switching logic.
 */
export const DemoUserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<DemoUserSession | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Mask all demo users for UI and session
  const maskedDemoUsers: MaskedDemoUser[] = React.useMemo(
    () => demoUsers.slice(0, 10).map(maskPII),
    []
  );

  // On mount, try to restore session from SessionManager (localStorage/sessionStorage)
  useEffect(() => {
    try {
      const restored = SessionManager.restoreSession();
      if (restored && restored.user) {
        setSession(restored);
      }
    } catch (e) {
      setSession(null);
      setError('Failed to restore session.');
      // Optionally log error to a masked log utility
    }
  }, []);

  /**
   * Selects a demo user, initializes a new session, and persists it.
   * @param userId The ID of the demo user to select.
   */
  const selectUser = useCallback(async (userId: string) => {
    try {
      // Find the masked user by id
      const user = maskedDemoUsers.find(u => u.id === userId);
      if (!user) {
        setError('Demo user not found.');
        return;
      }
      // Simulate session data (mocked)
      const sessionData = SessionManager.initSessionData(user);
      const newSession: DemoUserSession = { user, sessionData };
      setSession(newSession);
      SessionManager.persistSession(newSession);
      setError(null);
    } catch (e) {
      setError('Failed to initialize session.');
    }
  }, [maskedDemoUsers]);

  /**
   * Logs out the current user, clears session and session storage.
   */
  const logout = useCallback(() => {
    setSession(null);
    SessionManager.clearSession();
    setError(null);
  }, []);

  /**
   * Clears any error messages.
   */
  const clearError = useCallback(() => setError(null), []);

  // Provide a flag for simulated authentication
  const isSimulated = true;

  return (
    <DemoUserContext.Provider
      value={{
        session,
        demoUsers: maskedDemoUsers,
        selectUser,
        logout,
        isSimulated,
        error,
        clearError,
      }}
    >
      {children}
    </DemoUserContext.Provider>
  );
};

/**
 * useDemoUserContext - Hook to access the DemoUser context.
 * Throws if used outside of provider.
 */
export const useDemoUserContext = (): DemoUserContextType => {
  const ctx = useContext(DemoUserContext);
  if (!ctx) {
    throw new Error('useDemoUserContext must be used within a DemoUserProvider');
  }
  return ctx;
};