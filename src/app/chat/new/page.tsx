'use client';

import { ChatInterface } from '@/components/chat/chat-interface';
import { useChatStore } from '@/store/chat';
import { useEffect } from 'react';

export default function NewChatPage() {
  const { createThread } = useChatStore();

  useEffect(() => {
    createThread('New Conversation');
  }, [createThread]);

  return <ChatInterface showHeader={true} />;
}