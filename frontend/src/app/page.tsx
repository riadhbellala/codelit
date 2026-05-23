'use client';

import { api } from '@/lib/api';

export default function Home() {
  const handleLogin = () => {
    window.location.href = api.auth.loginUrl();
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-50">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-4">Codelit</h1>
        <p className="text-xl text-slate-600 mb-8">Understand any codebase, instantly</p>
        <button
          onClick={handleLogin}
          className="bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-slate-800 transition-colors"
        >
          Login with GitHub
        </button>
      </div>
    </main>
  );
}
