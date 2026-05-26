import { useState, useEffect, useCallback } from 'react';
import { api } from '@/lib/api';
import { ChatMessage } from '@/types';

export function useChat(repoId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function loadMessages() {
      setIsLoading(true);
      try {
        const data = await api.chat.getMessages(repoId);
        if (mounted) {
          setMessages(data);
        }
      } catch (error) {
        console.error('Failed to load messages', error);
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    if (repoId) {
      loadMessages();
    }

    return () => {
      mounted = false;
    };
  }, [repoId]);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isSending) return;

    setIsSending(true);
    try {
      const response = await api.chat.sendMessage(repoId, content);
      setMessages(prev => [...prev, response.user_message, response.assistant_message]);
    } catch (error) {
      console.error('Failed to send message', error);
    } finally {
      setIsSending(false);
    }
  }, [repoId, isSending]);

  return { messages, sendMessage, isLoading, isSending };
}
