import { getAccessToken } from '../auth/authToken.ts';

export async function authorizedFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const token = getAccessToken();

  if (!token) {
    throw new Error('Войдите в аккаунт.');
  }
  const headers = new Headers(options.headers);
  headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(`${import.meta.env.VITE_API_URL}${path}`, { ...options, headers });

  if (response.status === 401 && getAccessToken() === token) {
    window.dispatchEvent(new Event('auth:unauthorized'));
  }

  return response;
}
