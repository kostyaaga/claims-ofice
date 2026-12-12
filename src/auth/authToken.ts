const cookieName = 'accessToken';

export function setAccessToken(token: string): void {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';

  document.cookie = `${cookieName}=${encodeURIComponent(token)}; Path=/; SameSite=Lax${secure}`;
}

export function getAccessToken(): string | null {
  const prefix = `${cookieName}=`;

  const entry = document.cookie
    .split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(prefix));

  if (!entry) return null;

  try {
    return decodeURIComponent(entry.slice(prefix.length)) || null;
  } catch {
    return null;
  }
}

export function removeAccessToken(): void {
  document.cookie = `${cookieName}=; Path=/; Max-Age=0`;
}
