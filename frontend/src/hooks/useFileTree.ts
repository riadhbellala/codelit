import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { FileTreeNode, RepoFile } from '@/types';

export function useFileTree(repoId: string) {
  const [tree, setTree] = useState<FileTreeNode[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadTree() {
      setIsLoading(true);
      try {
        const flatFiles = await api.files.getTree(repoId);
        
        if (mounted) {
          const nestedTree = buildFileTree(flatFiles);
          setTree(nestedTree);
        }
      } catch (error) {
        console.error('Failed to load file tree', error);
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    if (repoId) {
      loadTree();
    }

    return () => {
      mounted = false;
    };
  }, [repoId]);

  return { tree, isLoading };
}

function buildFileTree(files: RepoFile[]): FileTreeNode[] {
  const root: FileTreeNode[] = [];

  for (const file of files) {
    const parts = file.path.split('/');
    let currentLevel = root;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isFile = i === parts.length - 1;
      
      let existingNode = currentLevel.find(n => n.name === part);

      if (!existingNode) {
        const fullPath = parts.slice(0, i + 1).join('/');
        existingNode = {
          name: part,
          path: fullPath,
          type: isFile ? 'file' : 'folder',
          ...(isFile && file.extension ? { extension: file.extension } : {}),
          ...(!isFile ? { children: [] } : {})
        };
        currentLevel.push(existingNode);
      }

      if (!isFile && existingNode.children) {
        currentLevel = existingNode.children;
      }
    }
  }

  return sortTree(root);
}

function sortTree(nodes: FileTreeNode[]): FileTreeNode[] {
  nodes.sort((a, b) => {
    if (a.type === 'folder' && b.type === 'file') return -1;
    if (a.type === 'file' && b.type === 'folder') return 1;
    return a.name.localeCompare(b.name);
  });

  for (const node of nodes) {
    if (node.children) {
      node.children = sortTree(node.children);
    }
  }

  return nodes;
}
