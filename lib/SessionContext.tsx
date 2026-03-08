'use client';

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  UserSession,
  ConfidenceLevel,
  initUserSession,
  saveUserSession,
  getXPForConfidence,
} from './userSession';

interface SessionContextType {
  session: UserSession;
  setName: (name: string) => void;
  recordAnswer: (questionKey: string, confidence: ConfidenceLevel) => void;
  resetSession: () => void;
}

const SessionContext = createContext<SessionContextType>({
  session: { name: '', xp: 0, masteredQuestions: {} },
  setName: () => {},
  recordAnswer: () => {},
  resetSession: () => {},
});

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<UserSession>({ name: '', xp: 0, masteredQuestions: {} });

  // Hydrate from localStorage on mount
  useEffect(() => {
    setSession(initUserSession());
  }, []);

  // Persist whenever session changes
  useEffect(() => {
    saveUserSession(session);
  }, [session]);

  const setName = useCallback((name: string) => {
    setSession((prev) => ({ ...prev, name }));
  }, []);

  const recordAnswer = useCallback((questionKey: string, confidence: ConfidenceLevel) => {
    setSession((prev) => {
      const xpGain = getXPForConfidence(confidence);
      return {
        ...prev,
        xp: prev.xp + xpGain,
        masteredQuestions: { ...prev.masteredQuestions, [questionKey]: confidence },
      };
    });
  }, []);

  const resetSession = useCallback(() => {
    setSession({ name: '', xp: 0, masteredQuestions: {} });
  }, []);

  return (
    <SessionContext.Provider value={{ session, setName, recordAnswer, resetSession }}>
      {children}
    </SessionContext.Provider>
  );
}

export const useSession = () => useContext(SessionContext);
