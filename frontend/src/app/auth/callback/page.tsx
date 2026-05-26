'use client';

import { useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

function CallbackContent() {
  const router = useRouter();

  useEffect(() => {
    let mounted = true;

    async function handleCallback() {
      try {
        await api.auth.getMe();
        if (mounted) router.push('/dashboard');
      } catch (error) {
        console.error(error);
        if (mounted) router.push('/?error=auth_failed');
      }
    }
    handleCallback();

    return () => {
      mounted = false;
    };
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-xl">Authenticating...</div>
    </div>
  );
}

export default function CallbackPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><div className="text-xl">Loading...</div></div>}>
      <CallbackContent />
    </Suspense>
  );
}
