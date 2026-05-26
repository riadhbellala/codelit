import Link from 'next/link';
import { Repository } from '@/types';
import StatusBadge from '../dashboard/StatusBadge';

export default function RepoHeader({ repo }: { repo: Repository }) {
  return (
    <div className="border-b bg-white px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link 
          href="/dashboard"
          className="text-gray-500 hover:text-black mr-2 text-sm font-medium"
        >
          &larr; Back
        </Link>
        <h1 className="text-xl font-bold">{repo.full_name}</h1>
        <StatusBadge status={repo.status} />
      </div>
    </div>
  );
}
