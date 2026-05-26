'use client';

import { Repository } from '@/types';
import RepoCard from './RepoCard';
import { useRouter } from 'next/navigation';

export default function RepoGrid({ repos }: { repos: Repository[] }) {
  const router = useRouter();

  if (repos.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
        <p className="text-gray-500">No repositories imported yet.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {repos.map(repo => (
        <RepoCard 
          key={repo.id} 
          repo={repo} 
          onClick={() => router.push(`/repos/${repo.id}`)} 
        />
      ))}
    </div>
  );
}
