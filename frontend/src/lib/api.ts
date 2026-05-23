const NEXT_PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${NEXT_PUBLIC_API_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
}

import { User, Repository } from '@/types';

export const api = {
  auth: {
    getMe: () => fetchApi<User>('/api/v1/auth/me'),
    logout: () => fetchApi<{message: string}>('/api/v1/auth/logout', { method: 'POST' }),
    loginUrl: () => `${NEXT_PUBLIC_API_URL}/api/v1/auth/github`,
  },
  repos: {
    list: () => fetchApi<Repository[]>('/api/v1/repos'),
    get: (id: string) => fetchApi<Repository>(`/api/v1/repos/${id}`),
    import: (githubUrl: string) => fetchApi<Repository>('/api/v1/repos', {
      method: 'POST',
      body: JSON.stringify({ github_url: githubUrl }),
    }),
    delete: (id: string) => fetchApi<{message: string}>(`/api/v1/repos/${id}`, { method: 'DELETE' }),
  },
};
