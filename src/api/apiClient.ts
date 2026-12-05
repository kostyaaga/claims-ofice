export async function authorizedFetch(
  path: string,
  token: string,
  options: RequestInit = {},
): Promise<Response> {
  const headers = new Headers(options.headers);
  headers.set('Authorization', `Bearer ${token}`);
  return fetch(`${import.meta.env.VITE_API_URL}${path}`, { ...options, headers });
}
