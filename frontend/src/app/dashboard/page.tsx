'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useRepoStore } from '@/stores/repoStore';
import { Repository } from '@/types';
import Image from 'next/image';

export default function DashboardPage() {
  const router = useRouter();
  const { user, setUser, isLoading: isUserLoading, setLoading } = useRepoStore();
  
  const [repos, setRepos] = useState<Repository[]>([]);
  const [isLoadingRepos, setIsLoadingRepos] = useState(false);
  const [importUrl, setImportUrl] = useState('');
  const [isImporting, setIsImporting] = useState(false);

  const loadRepos = useCallback(async () => {
    try {
      const data = await api.repos.list();
      setRepos(data);
    } catch (error) {
      console.error('Failed to load repos', error);
    }
  }, []);

  useEffect(() => {
    async function loadUser() {
      setLoading(true);
      try {
        const userData = await api.auth.getMe();
        setUser(userData);
      } catch (error) {
        console.error(error);
        router.push('/');
      } finally {
        setLoading(false);
      }
    }

    if (!user) {
      loadUser();
    }
  }, [user, setUser, setLoading, router]);

  useEffect(() => {
    if (user) {
      setIsLoadingRepos(true);
      loadRepos().finally(() => setIsLoadingRepos(false));
    }
  }, [user, loadRepos]);

  useEffect(() => {
    const hasPending = repos.some(r => r.status === 'pending' || r.status === 'processing');
    if (hasPending) {
      const interval = setInterval(loadRepos, 3000);
      return () => clearInterval(interval);
    }
  }, [repos, loadRepos]);

  const handleLogout = async () => {
    try {
      await api.auth.logout();
      setUser(null);
      router.push('/');
    } catch (error) {
      console.error(error);
    }
  };

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!importUrl) return;
    
    setIsImporting(true);
    try {
      await api.repos.import(importUrl);
      setImportUrl('');
      await loadRepos();
    } catch (error) {
      console.error('Import failed', error);
      alert('Failed to import repository. Please check the URL.');
    } finally {
      setIsImporting(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const badges: Record<string, JSX.Element> = {
      pending: <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded">Pending</span>,
      processing: <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">Processing...</span>,
      ready: <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Ready</span>,
      failed: <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">Failed</span>,
    };
    return badges[status] || <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">{status}</span>;
  };

  if (isUserLoading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8 border-b pb-4">
        <div className="flex items-center gap-4">
          {user.avatar_url && (
            <Image src={user.avatar_url} alt="Avatar" width={48} height={48} className="rounded-full" />
          )}
          <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        </div>
        <button
          onClick={handleLogout}
          className="bg-red-50 text-red-600 px-4 py-2 rounded hover:bg-red-100 transition-colors"
        >
          Logout
        </button>
      </div>

      <div className="mb-12 bg-white p-6 rounded-lg border shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Import Repository</h2>
        <form onSubmit={handleImport} className="flex gap-4">
          <input
            type="url"
            value={importUrl}
            onChange={(e) => setImportUrl(e.target.value)}
            placeholder="https://github.com/owner/repo"
            className="flex-1 border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
          <button
            type="submit"
            disabled={isImporting}
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            {isImporting ? 'Importing...' : 'Import Repository'}
          </button>
        </form>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Your Repositories</h2>
        {isLoadingRepos ? (
          <div>Loading repositories...</div>
        ) : repos.length === 0 ? (
          <div className="text-gray-500">No repositories imported yet.</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {repos.map(repo => (
              <div 
                key={repo.id} 
                onClick={() => repo.status === 'ready' && router.push(`/repos/${repo.id}`)}
                className={`p-6 rounded-lg border shadow-sm transition-all ${
                  repo.status === 'ready' ? 'cursor-pointer hover:border-black hover:shadow-md' : 'opacity-80'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg truncate" title={repo.full_name}>{repo.name}</h3>
                  {getStatusBadge(repo.status)}
                </div>
                {repo.description && (
                  <p className="text-gray-600 text-sm line-clamp-2">{repo.description}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
