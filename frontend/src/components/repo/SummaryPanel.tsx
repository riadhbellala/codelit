'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function SummaryPanel({ repoId }: { repoId: string }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadSummary() {
      try {
        const result = await api.ai.getSummary(repoId);
        if (mounted) {
          setSummary(result.summary);
        }
      } catch (error) {
        console.error('Failed to load summary', error);
        if (mounted) {
          setSummary('Failed to load repository summary.');
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    loadSummary();

    return () => {
      mounted = false;
    };
  }, [repoId]);

  if (isLoading) {
    return <div className="p-6">Generating AI summary...</div>;
  }

  return (
    <div className="p-6 max-w-3xl">
      <h2 className="text-xl font-bold mb-4">Repository Summary</h2>
      <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
        {summary || 'No summary available.'}
      </div>
    </div>
  );
}
