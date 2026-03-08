export type ConfidenceLevel = 'easy' | 'unsure' | 'hard';
export type AnalystLevel   = 'Intern' | 'Analyst' | 'Associate' | 'VP';

export interface UserSession {
  name: string;
  xp: number;
  /** Keys like "accounting-1", "valuation-3" */
  masteredQuestions: Record<string, ConfidenceLevel>;
}

const STORAGE_KEY = 'bizpulse-session';

const DEFAULT_SESSION: UserSession = {
  name: '',
  xp: 0,
  masteredQuestions: {},
};

/** Loads persisted session from localStorage. Safe to call on the server (returns default). */
export function initUserSession(): UserSession {
  if (typeof window === 'undefined') return { ...DEFAULT_SESSION };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SESSION };
    return { ...DEFAULT_SESSION, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SESSION };
  }
}

export function saveUserSession(session: UserSession): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function getAnalystLevel(xp: number): AnalystLevel {
  if (xp >= 2000) return 'VP';
  if (xp >= 1000) return 'Associate';
  if (xp >= 300)  return 'Analyst';
  return 'Intern';
}

export function getNextLevelXP(xp: number): { current: number; next: number; label: AnalystLevel } {
  if (xp >= 2000) return { current: xp, next: 2800, label: 'VP' };
  if (xp >= 1000) return { current: xp, next: 2000, label: 'Associate' };
  if (xp >= 300)  return { current: xp, next: 1000, label: 'Analyst' };
  return { current: xp, next: 300, label: 'Intern' };
}

export function getXPForConfidence(conf: ConfidenceLevel): number {
  if (conf === 'easy')  return 100;
  if (conf === 'unsure') return 50;
  return 0;
}

/** Returns mastery % (0–100) for a given topic, based on confidence ratings. */
export function getMasteryForTopic(
  session: UserSession,
  topic: string,
  totalQuestions: number,
): number {
  let score = 0;
  for (let i = 1; i <= totalQuestions; i++) {
    const conf = session.masteredQuestions[`${topic}-${i}`];
    if (conf === 'easy')  score += 1;
    else if (conf === 'unsure') score += 0.5;
  }
  return Math.min(100, Math.round((score / totalQuestions) * 100));
}

export function getQuestionsForReview(session: UserSession): string[] {
  return Object.entries(session.masteredQuestions)
    .filter(([, v]) => v === 'hard')
    .map(([k]) => k);
}
