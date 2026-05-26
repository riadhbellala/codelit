'use client';

import { useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { useRepoStore } from '@/stores/repoStore';

import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import ImportRepoForm from '@/components/dashboard/ImportRepoForm';
import RepoGrid from '@/components/dashboard/RepoGrid';

export default function DashboardPage() {
  const router = useRouter();
  const { user, setUser, repos, setRepos, isLoading, setLoading } = useRepoStore();

  const loadRepos = useCallback(async () => {
    try {
      const data = await api.repos.list();
      setRepos(data);
    } catch (error) {
      console.error('Failed to load repos', error);
    }
  }, [setRepos]);

  useEffect(() => {
    let mounted = true;

    async function init() {
      setLoading(true);
      try {
        const userData = await api.auth.getMe();
        if (mounted) setUser(userData);
      } catch (error) {
        console.error(error);
        if (mounted) router.push('/');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    if (!user) init();
    else {
      loadRepos();
    }

    return () => {
      mounted = false;
    };
  }, [user, setUser, setLoading, router, loadRepos]);

  useEffect(() => {
    const hasPending = repos.some(r => r.status === 'pending' || r.status === 'processing');
    if (hasPending) {
      const interval = setInterval(loadRepos, 3000);
      return () => clearInterval(interval);
    }
  }, [repos, loadRepos]);

  if (isLoading) {
    return <div className="flex min-h-screen items-center justify-center">Loading dashboard...</div>;
  }

  if (!user) return null;

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-8 bg-white">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Repositories</h1>
            <ImportRepoForm onSuccess={loadRepos} />
            <RepoGrid repos={repos} />
          </div>
        </main>
      </div>
    </div>
  );
}
