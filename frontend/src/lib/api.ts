const BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const fetchApi = async <T>(url: string, options: RequestInit = {}): Promise<T> => {
  const res = await fetch(BASE + url, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options
  });
  if (!res.ok) {
    throw new Error(await res.text());
  }
  return res.json();
}

import { User, Repository, RepoFile, ChatMessage } from '@/types';

export const api = {
  auth: {
    getMe: () => fetchApi<User>('/api/v1/auth/me'),
    logout: () => fetchApi<{message: string}>('/api/v1/auth/logout', { method: 'POST' }),
    loginUrl: () => BASE + '/api/v1/auth/github'
  },

  repos: {
    list: () => fetchApi<Repository[]>('/api/v1/repos/'),
    get: (id: string) => fetchApi<Repository>(`/api/v1/repos/${id}`),
    import: (github_url: string) => fetchApi<Repository>('/api/v1/repos/', {
        method: 'POST',
        body: JSON.stringify({ github_url })
      }),
    delete: (id: string) => fetchApi<{message: string}>(`/api/v1/repos/${id}`, { method: 'DELETE' })
  },

  files: {
    getTree: (repoId: string) => fetchApi<RepoFile[]>(`/api/v1/files/${repoId}/files`),
    getContent: (repoId: string, path: string) => fetchApi<RepoFile>(`/api/v1/files/${repoId}/files/${encodeURIComponent(path)}`)
  },

  ai: {
    getSummary: (repoId: string) => fetchApi<{repo_name: string, summary: string}>(`/api/v1/ai/${repoId}/summary`),
    explainFile: (repoId: string, file_path: string) => fetchApi<{file_path: string, explanation: string}>(`/api/v1/ai/${repoId}/explain`, {
        method: 'POST',
        body: JSON.stringify({ file_path })
      })
  },

  chat: {
    getMessages: (repoId: string) => fetchApi<ChatMessage[]>(`/api/v1/chat/${repoId}/messages`),
    sendMessage: (repoId: string, content: string) => fetchApi<{user_message: ChatMessage, assistant_message: ChatMessage}>(`/api/v1/chat/${repoId}/messages`, {
        method: 'POST',
        body: JSON.stringify({ content })
      })
  }
};
