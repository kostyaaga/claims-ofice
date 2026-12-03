import type { LoginCredentials, LoginResponse } from '../types/auth.ts';

export async function login(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  if (response.status === 401) {
    throw new Error('Неверная почта или пароль');
  }

  if (!response.ok) {
    throw new Error('Не удалось войти. Проверьте данные и попробуйте еще раз');
  }

  return response.json();
}
