'use client';

import { useRef, useEffect } from 'react';
import { useChat } from '@/hooks/useChat';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';

export default function ChatPanel({ repoId }: { repoId: string }) {
  const { messages, sendMessage, isLoading, isSending } = useChat(repoId);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isSending]);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-3xl mx-auto">
          {isLoading ? (
            <div className="text-center text-gray-500 py-10">Loading chat history...</div>
          ) : messages.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              No messages yet. Ask a question about this codebase!
            </div>
          ) : (
            messages.map(msg => (
              <ChatMessage key={msg.id} message={msg} />
            ))
          )}
          
          {isSending && (
            <div className="flex justify-start mb-4">
              <div className="bg-gray-100 text-gray-500 rounded-lg rounded-bl-none p-4 text-sm">
                AI is thinking...
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      <ChatInput onSend={sendMessage} isLoading={isSending || isLoading} />
    </div>
  );
}
