import type {
  User,
  LoginCredentials,
  LoginResponse,
  RegisterCredentials,
  UserSummary,
} from '../types/auth.ts';
import { authorizedFetch } from './apiClient.ts';

export async function getCurrentUser(): Promise<User | null> {
  const response = await authorizedFetch('/api/auth/me');

  if (response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error('Не удалось получить профиль пользователя.');
  }

  return response.json();
}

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

  if (response.status >= 500) {
    throw new Error('Сервис временно недоступен. Попробуйте позже.');
  }

  if (!response.ok) {
    throw new Error('Не удалось войти. Проверьте данные и попробуйте еще раз');
  }

  return response.json();
}

export async function register(credentials: RegisterCredentials): Promise<LoginResponse> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  });

  if (response.status === 409) {
    throw new Error('Эта почта уже зарегистрирована');
  }

  if (!response.ok) {
    throw new Error('Не удалось зарегистрироваться. Попробуйте позже');
  }

  return response.json();
}

export async function getUsers(): Promise<UserSummary[]> {
  const response = await authorizedFetch('/api/users');

  if (!response.ok) {
    throw new Error('Не удалось получить список пользователей');
  }

  return response.json();
}
