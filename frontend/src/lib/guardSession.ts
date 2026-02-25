/**
 * Guard session management using localStorage.
 */

const GUARD_SESSION_KEY = 'ppt_guard_session';

export interface GuardSession {
  guardId: string;
  displayName: string;
  loginTime: number;
}

export function saveGuardSession(session: GuardSession): void {
  localStorage.setItem(GUARD_SESSION_KEY, JSON.stringify(session));
}

export function getGuardSession(): GuardSession | null {
  try {
    const raw = localStorage.getItem(GUARD_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as GuardSession;
  } catch {
    return null;
  }
}

export function clearGuardSession(): void {
  localStorage.removeItem(GUARD_SESSION_KEY);
}
