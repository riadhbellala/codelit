'use client';

import { useState, KeyboardEvent } from 'react';

interface ChatInputProps {
  onSend: (content: string) => void;
  isLoading: boolean;
}

export default function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [content, setContent] = useState('');

  const handleSend = () => {
    if (content.trim() && !isLoading) {
      onSend(content);
      setContent('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t p-4 bg-white">
      <div className="relative max-w-3xl mx-auto">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about this repository..."
          className="w-full resize-none border rounded-lg pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-black min-h-[50px] max-h-[150px]"
          rows={1}
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={!content.trim() || isLoading}
          className="absolute right-2 bottom-2 p-2 bg-black text-white rounded-md disabled:opacity-50"
        >
          {/* Send Icon (simple text for stub) */}
          Send
        </button>
      </div>
      <div className="text-center mt-2 text-xs text-gray-400">
        Press Enter to send, Shift+Enter for new line
      </div>
    </div>
  );
}
