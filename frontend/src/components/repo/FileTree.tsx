'use client';

import { useFileTree } from '@/hooks/useFileTree';
import FileTreeNode from './FileTreeNode';
import { useRepoStore } from '@/stores/repoStore';

export default function FileTree({ repoId }: { repoId: string }) {
  const { tree, isLoading } = useFileTree(repoId);
  const { setSelectedFile } = useRepoStore();

  if (isLoading) {
    return <div className="p-4 text-sm text-gray-500">Loading files...</div>;
  }

  if (tree.length === 0) {
    return <div className="p-4 text-sm text-gray-500">No files found.</div>;
  }

  // A stub for actual file fetching - just setting path for now
  const handleFileClick = (path: string) => {
    // We would normally fetch the full file here, but for now we'll just 
    // set a stub object so ExplainPanel knows which file is selected
    setSelectedFile({
      id: '',
      repo_id: repoId,
      path,
      name: path.split('/').pop() || '',
      extension: null,
      content: null,
      ai_explanation: null
    });
  };

  return (
    <div className="py-2">
      {tree.map(node => (
        <FileTreeNode 
          key={node.path} 
          node={node} 
          onFileClick={handleFileClick} 
          depth={0} 
        />
      ))}
    </div>
  );
}
