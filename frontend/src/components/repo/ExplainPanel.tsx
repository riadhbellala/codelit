'use client';

import { useEffect } from 'react';
import { useExplain } from '@/hooks/useExplain';

export default function ExplainPanel({ repoId, filePath }: { repoId: string, filePath: string }) {
  const { explanation, explainFile, isLoading } = useExplain(repoId);

  useEffect(() => {
    explainFile(filePath);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filePath]);

  if (isLoading) {
    return <div className="p-6">Analyzing file: {filePath}...</div>;
  }

  return (
    <div className="p-6 max-w-3xl">
      <h2 className="text-xl font-bold mb-2">File Explanation</h2>
      <p className="text-sm text-gray-500 mb-6 font-mono">{filePath}</p>
      
      <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
        {explanation || 'Failed to explain this file.'}
      </div>
    </div>
  );
}
