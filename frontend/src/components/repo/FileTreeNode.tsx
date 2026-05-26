'use client';

import { useState } from 'react';
import { FileTreeNode as NodeType } from '@/types';

interface FileTreeNodeProps {
  node: NodeType;
  onFileClick: (path: string) => void;
  depth: number;
}

export default function FileTreeNode({ node, onFileClick, depth }: FileTreeNodeProps) {
  const [isOpen, setIsOpen] = useState(false);

  const isFolder = node.type === 'folder';

  const handleClick = () => {
    if (isFolder) {
      setIsOpen(!isOpen);
    } else {
      onFileClick(node.path);
    }
  };

  return (
    <div>
      <div 
        className={`flex items-center py-1 px-2 cursor-pointer hover:bg-gray-100 text-sm ${!isFolder ? 'text-gray-700' : 'font-medium'}`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
        onClick={handleClick}
      >
        <span className="mr-2 text-gray-400 text-xs w-3 text-center inline-block">
          {isFolder ? (isOpen ? '▾' : '▸') : '📄'}
        </span>
        <span className="truncate">{node.name}</span>
      </div>
      
      {isFolder && isOpen && node.children && (
        <div>
          {node.children.map(child => (
            <FileTreeNode 
              key={child.path} 
              node={child} 
              onFileClick={onFileClick} 
              depth={depth + 1} 
            />
          ))}
        </div>
      )}
    </div>
  );
}
