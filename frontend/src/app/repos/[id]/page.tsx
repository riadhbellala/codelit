'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useRepo } from '@/hooks/useRepo';
import { useRepoStore } from '@/stores/repoStore';

import Navbar from '@/components/layout/Navbar';
import RepoHeader from '@/components/repo/RepoHeader';
import FileTree from '@/components/repo/FileTree';
import MainPanel from '@/components/repo/MainPanel';

export default function RepoWorkspacePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { repo, isLoading, error } = useRepo(params.id);
  const { selectedFile } = useRepoStore();

  useEffect(() => {
    if (!isLoading && (error || !repo)) {
      router.push('/dashboard');
    }
  }, [isLoading, error, repo, router]);

  if (isLoading) {
    return <div className="flex min-h-screen items-center justify-center">Loading workspace...</div>;
  }

  if (!repo) return null;

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Navbar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <RepoHeader repo={repo} />
        
        <div className="flex flex-1 overflow-hidden">
          {/* Left Sidebar - File Tree */}
          <div className="w-64 border-r bg-gray-50 flex flex-col overflow-hidden hidden md:flex">
            <div className="p-4 border-b font-semibold text-sm text-gray-700 bg-white shadow-sm z-10">
              Explorer
            </div>
            <div className="flex-1 overflow-y-auto">
              <FileTree repoId={repo.id} />
            </div>
          </div>
          
          {/* Main Content Area */}
          <div className="flex-1 overflow-hidden">
            <MainPanel repoId={repo.id} selectedFilePath={selectedFile?.path || null} />
          </div>
        </div>
      </div>
    </div>
  );
}
