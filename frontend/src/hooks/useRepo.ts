import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { useRepoStore } from '@/stores/repoStore';

export function useRepo(repoId: string) {
  const { currentRepo, setCurrentRepo } = useRepoStore();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function loadRepo() {
      setIsLoading(true);
      try {
        const repo = await api.repos.get(repoId);
        if (mounted) {
          setCurrentRepo(repo);
          setError(null);
        }
      } catch (err: unknown) {
        if (mounted) {
          setError((err as Error).message || 'Failed to load repository');
          setCurrentRepo(null);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    if (repoId) {
      loadRepo();
    }

    return () => {
      mounted = false;
    };
  }, [repoId, setCurrentRepo]);

  return { repo: currentRepo, isLoading, error };
}
