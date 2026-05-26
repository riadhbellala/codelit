'use client';

import Link from 'next/link';
import { useRepoStore } from '@/stores/repoStore';
import { api } from '@/lib/api';
import { IconCode } from '@tabler/icons-react';

export default function Navbar() {
  const { user } = useRepoStore();

  return (
    <nav className="fixed top-0 left-0 w-full h-[56px] bg-[rgba(10,10,15,0.8)] backdrop-blur-[12px] border-b border-[#2A2A38] z-[100] px-4 flex items-center justify-between">
      <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2">
        <IconCode size={16} color="#7C6EF8" />
        <span className="text-[14px] font-medium text-[#FFFFFF]">Codelit</span>
      </Link>
      
      <div>
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-sm text-[#8B8B9E]">{user.name}</span>
            <button 
              onClick={() => api.auth.logout().then(() => window.location.href = '/')}
              className="text-sm text-red-500 hover:text-red-400"
            >
              Logout
            </button>
          </div>
        ) : (
          <button 
            onClick={() => window.location.href = api.auth.loginUrl()}
            className="bg-transparent border border-[#2A2A38] text-[#8B8B9E] px-4 py-2 rounded-[8px] text-[13px] hover:text-[#FFFFFF] hover:border-[#8B8B9E] transition-colors"
          >
            Login with GitHub
          </button>
        )}
      </div>
    </nav>
  );
}
