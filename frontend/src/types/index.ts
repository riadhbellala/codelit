export interface User {
  id: string;
  github_id: string;
  email: string | null;
  name: string;
  avatar_url: string | null;
}

export interface Repository {
  id: string;
  user_id: string;
  github_repo_id: string;
  name: string;
  full_name: string;
  description: string | null;
  default_branch: string;
  is_private: boolean;
  status: string;
  summary: string | null;
  processed_at: string | null;
  created_at: string;
}

export interface RepoFile {
  id: string;
  repo_id: string;
  path: string;
  name: string;
  extension: string | null;
  content: string | null;
  ai_explanation: string | null;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  repo_id: string;
  user_id: string;
  role: string;
  content: string;
  created_at: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}
