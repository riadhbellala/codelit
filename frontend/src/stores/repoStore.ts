import { create } from 'zustand';
import { User, Repository, RepoFile } from '@/types';

interface RepoState {
  user: User | null;
  repos: Repository[];
  currentRepo: Repository | null;
  selectedFile: RepoFile | null;
  activePanel: 'summary' | 'explain' | 'chat';
  isLoading: boolean;
  
  setUser: (user: User | null) => void;
  setRepos: (repos: Repository[]) => void;
  setCurrentRepo: (repo: Repository | null) => void;
  setSelectedFile: (file: RepoFile | null) => void;
  setActivePanel: (panel: 'summary' | 'explain' | 'chat') => void;
  setLoading: (loading: boolean) => void;
}

export const useRepoStore = create<RepoState>((set) => ({
  user: null,
  repos: [],
  currentRepo: null,
  selectedFile: null,
  activePanel: 'summary',
  isLoading: false,

  setUser: (user) => set({ user }),
  setRepos: (repos) => set({ repos }),
  setCurrentRepo: (repo) => set({ currentRepo: repo }),
  setSelectedFile: (file) => set({ selectedFile: file }),
  setActivePanel: (panel) => set({ activePanel: panel }),
  setLoading: (loading) => set({ isLoading: loading }),
}));
