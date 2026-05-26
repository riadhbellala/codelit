'use client';

import { useRepoStore } from '@/stores/repoStore';
import SummaryPanel from './SummaryPanel';
import ExplainPanel from './ExplainPanel';
import ChatPanel from './ChatPanel';

interface MainPanelProps {
  repoId: string;
  selectedFilePath: string | null;
}

export default function MainPanel({ repoId, selectedFilePath }: MainPanelProps) {
  const { activePanel, setActivePanel } = useRepoStore();

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white">
      {/* Tabs */}
      <div className="flex border-b bg-gray-50">
        <button
          className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
            activePanel === 'summary' ? 'border-black text-black' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActivePanel('summary')}
        >
          Summary
        </button>
        <button
          className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
            activePanel === 'explain' ? 'border-black text-black' : 'border-transparent text-gray-500 hover:text-gray-700'
          } ${!selectedFilePath && activePanel !== 'explain' ? 'opacity-50 cursor-not-allowed' : ''}`}
          onClick={() => {
            if (selectedFilePath) setActivePanel('explain');
          }}
          disabled={!selectedFilePath && activePanel !== 'explain'}
        >
          Explain File
        </button>
        <button
          className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
            activePanel === 'chat' ? 'border-black text-black' : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActivePanel('chat')}
        >
          Chat
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto">
        {activePanel === 'summary' && <SummaryPanel repoId={repoId} />}
        {activePanel === 'explain' && selectedFilePath && <ExplainPanel repoId={repoId} filePath={selectedFilePath} />}
        {activePanel === 'explain' && !selectedFilePath && (
          <div className="p-6 text-gray-500">Please select a file from the tree to explain.</div>
        )}
        {activePanel === 'chat' && <ChatPanel repoId={repoId} />}
      </div>
    </div>
  );
}
