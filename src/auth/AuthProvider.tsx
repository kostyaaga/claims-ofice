import { createContext, type ReactNode, useCallback, useEffect, useState } from 'react';

import type { LoginResponse, User } from '../types/auth.ts';
import { getAccessToken, removeAccessToken, setAccessToken } from './authToken.ts';
import { getCurrentUser } from '../api/authApi.ts';

type AuthContextValue = {
  user: User | null;
  isRestoringSession: boolean;
  login: (result: LoginResponse) => void;
  logout: () => void;
  restoreError: string | null;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isRestoringSession, setIsRestoringSession] = useState(true);
  const [restoreError, setRestoreError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function restoreSession() {
      try {
        const token = getAccessToken();

        if (!token) return;

        const user = await getCurrentUser();

        if (cancelled) return;

        if (user === null) {
          removeAccessToken();
          return;
        }

        setUser(user);
      } catch {
        if (!cancelled) {
          setRestoreError('Не удалось проверить сессию. Попробуйте обновить страницу.');
        }
      } finally {
        if (!cancelled) {
          setIsRestoringSession(false);
        }
      }
    }

    void restoreSession();

    return () => {
      cancelled = true;
    };
  }, []);

  function login(result: LoginResponse) {
    setAccessToken(result.access_token);
    setUser(result.user);
  }

  const logout = useCallback(() => {
    removeAccessToken();
    setUser(null);
  }, []);

  useEffect(() => {
    window.addEventListener('auth:unauthorized', logout);

    return () => {
      window.removeEventListener('auth:unauthorized', logout);
    };
  }, [logout]);

  return (
    <AuthContext.Provider value={{ user, isRestoringSession, login, logout, restoreError }}>
      {children}
    </AuthContext.Provider>
  );
};
