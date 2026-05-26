import { Repository } from '@/types';
import StatusBadge from './StatusBadge';

interface RepoCardProps {
  repo: Repository;
  onClick: () => void;
}

export default function RepoCard({ repo, onClick }: RepoCardProps) {
  const isClickable = repo.status === 'ready';

  return (
    <div 
      onClick={isClickable ? onClick : undefined}
      className={`border rounded-lg p-4 transition-all ${
        isClickable ? 'cursor-pointer hover:border-black hover:shadow-md' : 'opacity-70'
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg truncate" title={repo.full_name}>
          {repo.name}
        </h3>
        <StatusBadge status={repo.status} />
      </div>
      
      {repo.description && (
        <p className="text-sm text-gray-600 line-clamp-2 mt-2">
          {repo.description}
        </p>
      )}
      
      <div className="mt-4 text-xs text-gray-400">
        Imported: {new Date(repo.created_at).toLocaleDateString()}
      </div>
    </div>
  );
}
