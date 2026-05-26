import { useState } from 'react';
import { api } from '@/lib/api';
import { useRepoStore } from '@/stores/repoStore';

export function useExplain(repoId: string) {
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { setActivePanel } = useRepoStore();

  const explainFile = async (filePath: string) => {
    setIsLoading(true);
    setExplanation(null);
    setActivePanel('explain');
    
    try {
      const result = await api.ai.explainFile(repoId, filePath);
      setExplanation(result.explanation);
    } catch (error) {
      console.error('Failed to explain file', error);
      setExplanation('Failed to get explanation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return { explanation, explainFile, isLoading };
}
