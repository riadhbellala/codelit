'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

export default function CallbackPage() {
  const router = useRouter();

  useEffect(() => {
    async function handleCallback() {
      try {
        await api.auth.getMe();
        router.push('/dashboard');
      } catch (error) {
        console.error(error);
        router.push('/?error=auth_failed');
      }
    }
    handleCallback();
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-xl">Authenticating...</div>
    </div>
  );
}
