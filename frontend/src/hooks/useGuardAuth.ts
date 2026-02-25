import { useState, useEffect, useCallback } from 'react';
import { useActor } from './useActor';
import { hashPassword } from '../lib/crypto';
import { saveGuardSession, getGuardSession, clearGuardSession, type GuardSession } from '../lib/guardSession';

export interface GuardAuthState {
  session: GuardSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (guardId: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export function useGuardAuth(): GuardAuthState {
  const { actor } = useActor();
  const [session, setSession] = useState<GuardSession | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load session from localStorage on mount
  useEffect(() => {
    const stored = getGuardSession();
    if (stored) {
      setSession(stored);
    }
  }, []);

  const login = useCallback(async (guardId: string, password: string): Promise<boolean> => {
    if (!actor) {
      setError('System not ready. Please try again.');
      return false;
    }
    setIsLoading(true);
    setError(null);
    try {
      const passwordHash = await hashPassword(password);
      const isValid = await actor.authenticateGuard(guardId, passwordHash);
      if (isValid) {
        const newSession: GuardSession = {
          guardId,
          displayName: guardId,
          loginTime: Date.now(),
        };
        saveGuardSession(newSession);
        setSession(newSession);
        return true;
      } else {
        setError('Invalid Guard ID or password. Please try again.');
        return false;
      }
    } catch (err) {
      setError('Authentication failed. Please try again.');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [actor]);

  const logout = useCallback(() => {
    clearGuardSession();
    setSession(null);
    setError(null);
  }, []);

  return {
    session,
    isAuthenticated: session !== null,
    isLoading,
    error,
    login,
    logout,
  };
}
