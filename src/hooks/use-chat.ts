'use client';

import { useState, useCallback } from 'react';
import { useChatStore } from '@/store/chat';
import { mockStream, mockSources, mockCitations, mockSuggestions, mockThinkingPhases, mockToolActions } from '@/lib/mocks';

export function useChat() {
  const {
    sendMessage,
    appendAssistant,
    updateMessage,
    setThinkingState,
    addToolAction,
    updateToolAction,
    clearToolActions,
    activeThreadId,
    getActiveMessages,
  } = useChatStore();

  const [isStreaming, setIsStreaming] = useState(false);

  const handleSendMessage = useCallback(async (
    content: string,
    intent?: string,
    attachments?: string[]
  ) => {
    if (isStreaming || !content.trim()) return;

    setIsStreaming(true);
    clearToolActions();

    // Send user message
    sendMessage(content, intent, attachments);

    try {
      // Simulate thinking phases
      const phases = mockThinkingPhases();
      
      for (const phase of phases) {
        setThinkingState(phase);
        await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
      }

      // Add tool action
      const toolAction = mockToolActions();
      addToolAction(toolAction);
      
      // Update tool status
      await new Promise(resolve => setTimeout(resolve, 500));
      updateToolAction(toolAction.id, { status: 'running' });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      updateToolAction(toolAction.id, { status: 'done', result: 'Analysis complete' });

      // Clear thinking state and start streaming response
      setThinkingState(null);

      // Determine response based on content
      let responseText = '';
      let sources = mockSources();
      
      if (content.toLowerCase().includes('frontend') || content.toLowerCase().includes('developer')) {
        const { DEMO_RESPONSE } = await import('@/lib/mocks');
        responseText = DEMO_RESPONSE;
      } else {
        responseText = `# Great Question!

I understand you're asking about ${content.toLowerCase()}. Let me help you with that.

## Key Points

Based on my analysis, here are the most important aspects to consider:

1. **Assessment**: First, I'll evaluate your current situation and goals
2. **Planning**: We'll create a structured approach to address your needs
3. **Resources**: I'll recommend the best tools and materials for your journey
4. **Implementation**: We'll break down the steps into manageable actions

## Next Steps

To move forward effectively:

- Define specific, measurable objectives
- Identify any skill gaps that need addressing
- Create a timeline with realistic milestones
- Gather the necessary resources and support

\`\`\`javascript
// Example: Goal tracking structure
const goal = {
  title: "${content}",
  status: "in-progress",
  progress: 0,
  milestones: [],
  resources: []
};
\`\`\`

This approach ensures you have a clear path forward with concrete steps to achieve your objectives.`;
      }

      // Add citations to the response
      const citations = mockCitations(sources);
      let responseWithCitations = responseText;
      
      // Add citation markers
      citations.forEach((citation, index) => {
        if (index < 4) { // Add max 4 citations
          const sentences = responseWithCitations.split('.');
          if (sentences[index + 1]) {
            sentences[index + 1] = sentences[index + 1] + citation.text;
            responseWithCitations = sentences.join('.');
          }
        }
      });

      // Create assistant message
      const assistantMessageId = crypto.randomUUID();
      let streamedContent = '';

      // Stream the response
      for await (const token of mockStream(responseWithCitations)) {
        streamedContent += token;
        
        if (streamedContent.length === token.length) {
          // First token - create message
          appendAssistant(streamedContent, assistantMessageId);
        } else {
          // Update existing message
          if (activeThreadId) {
            updateMessage(activeThreadId, assistantMessageId, {
              content: streamedContent,
              status: 'streaming'
            });
          }
        }
      }

      // Finalize message with metadata
      if (activeThreadId) {
        updateMessage(activeThreadId, assistantMessageId, {
          status: 'complete',
          metadata: {
            sources,
            citations,
            suggestions: mockSuggestions(intent === 'action' ? 'action' : 'casual'),
            reasoning: 'Based on career development best practices and current industry trends, I\'ve provided a structured approach that balances theoretical knowledge with practical application.'
          }
        });
      }

    } catch (error) {
      console.error('Chat error:', error);
      setThinkingState(null);
    } finally {
      setIsStreaming(false);
    }
  }, [
    isStreaming,
    sendMessage,
    appendAssistant,
    updateMessage,
    setThinkingState,
    addToolAction,
    updateToolAction,
    clearToolActions,
    activeThreadId
  ]);

  return {
    messages: getActiveMessages(),
    sendMessage: handleSendMessage,
    isStreaming,
  };
}