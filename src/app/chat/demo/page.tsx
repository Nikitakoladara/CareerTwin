'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChatInterface } from '@/components/chat/chat-interface';
import { useChatStore } from '@/store/chat';
import { DEMO_RESPONSE, DEMO_SOURCES } from '@/lib/mocks';
import { RotateCcw } from 'lucide-react';

export default function DemoChatPage() {
  const { 
    createThread, 
    sendMessage, 
    appendAssistant, 
    updateMessage, 
    activeThreadId,
    threads,
    deleteThread
  } = useChatStore();

  const resetDemo = () => {
    // Delete current thread if exists
    if (activeThreadId) {
      deleteThread(activeThreadId);
    }
    
    // Create new demo thread
    const threadId = createThread('Demo: Frontend Developer Transition');
    
    // Add demo conversation
    setTimeout(() => {
      sendMessage('How do I switch to frontend dev?');
      
      setTimeout(() => {
        const messageId = crypto.randomUUID();
        appendAssistant(DEMO_RESPONSE, messageId);
        
        if (threadId) {
          updateMessage(threadId, messageId, {
            status: 'complete',
            metadata: {
              sources: DEMO_SOURCES,
              citations: DEMO_SOURCES.map((source, index) => ({
                id: source.id,
                text: `[${index + 1}]`,
                sourceId: source.id
              })),
              suggestions: [
                'Create a learning plan',
                'Find practice exercises', 
                'Suggest next steps',
                'Show me examples'
              ],
              reasoning: 'Based on career development best practices and current industry trends, I\'ve provided a structured approach that balances theoretical knowledge with practical application.'
            }
          });
        }
      }, 1000);
    }, 100);
  };

  useEffect(() => {
    resetDemo();
  }, []);

  return (
    <div className="relative h-full">
      <div className="absolute top-4 right-4 z-10">
        <Button
          onClick={resetDemo}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <RotateCcw className="h-4 w-4" />
          Reset Demo
        </Button>
      </div>
      
      <ChatInterface showHeader={false} isDemo={true} />
    </div>
  );
}