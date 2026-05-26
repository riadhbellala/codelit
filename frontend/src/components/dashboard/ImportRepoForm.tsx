'use client';

import { useState } from 'react';
import { api } from '@/lib/api';

export default function ImportRepoForm({ onSuccess }: { onSuccess: () => void }) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setError(null);
    try {
      await api.repos.import(url);
      setUrl('');
      onSuccess();
    } catch (err: unknown) {
      setError((err as Error).message || 'Failed to import repository');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg border shadow-sm mb-8">
      <h2 className="text-xl font-semibold mb-4">Import Repository</h2>
      <form onSubmit={handleSubmit} className="flex gap-4">
        <div className="flex-1">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://github.com/owner/repo"
            className="w-full border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            required
            disabled={loading}
          />
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>
        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors disabled:opacity-50 h-[42px]"
        >
          {loading ? 'Importing...' : 'Import Repository'}
        </button>
      </form>
    </div>
  );
}
