import { useContext } from 'react';
import { AuthContext } from './AuthProvider.tsx';

export function useAuth() {
  const auth = useContext(AuthContext);

  if (auth === null) {
    throw new Error('useAuth нужно вызвать внутри AuthProvider');
  }

  return auth;
}
