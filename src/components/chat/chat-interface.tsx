'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ReactAIConversation,
  Loader,
  Actions,
  ReactAIReasoning,
  ReactAISources,
  Suggestion,
  ReactAICodeBlock,
  InlineCitation
} from '@/components';
import { Message as MessageComponent, MessageContent, MessageAvatar } from '@/components/ai-elements/message';
import { WelcomeSection } from './welcome-section';
import { useChat } from '@/hooks/use-chat';
import { useChatStore } from '@/store/chat';
import { 
  Send, 
  Paperclip, 
  Crown, 
  Zap,
  Lock,
  Slash
} from 'lucide-react';
import { Message } from '@/types/chat';

const quickActionChips = [
  'Analyze JD',
  'Deep Dive', 
  'Flashcards',
  'Quiz',
  'Lecture',
  'Code Lab',
  'Interview',
  'Portfolio'
];

const headerContent = `# Welcome to CareerTWIN

Your AI-powered career development companion. I'm here to help you navigate your professional journey with personalized guidance, skill assessments, interview preparation, and career planning.

**What I can help you with:**
- Career transition planning and roadmaps
- Skill gap analysis and learning recommendations  
- Interview preparation and mock sessions
- Resume and portfolio optimization
- Job search strategies and market insights
- Professional development planning

Ask me anything about your career goals, or use the quick actions below to get started!`;

interface ChatInterfaceProps {
  showHeader?: boolean;
  isDemo?: boolean;
}

export function ChatInterface({ showHeader = true, isDemo = false }: ChatInterfaceProps) {
  const { messages, sendMessage, isStreaming } = useChat();
  const { thinkingState, toolActions } = useChatStore();
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, thinkingState]);

  const handleSubmit = async (content?: string) => {
    const messageContent = content || input.trim();
    if (!messageContent || isStreaming) return;

    await sendMessage(messageContent, undefined, attachments);
    setInput('');
    setAttachments([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    if (!isStreaming) {
      handleSubmit(suggestion);
    }
  };

  const renderMessageContent = (message: Message) => {
    const { content, metadata } = message;
    
    // Split content by citation markers
    const parts = content.split(/(\[\d+\])/g);
    
    return parts.map((part: string, index: number) => {
      const citationMatch = part.match(/\[(\d+)\]/);
      if (citationMatch) {
        const citationIndex = parseInt(citationMatch[1]) - 1;
        const citation = metadata?.citations?.[citationIndex];
        
        if (citation) {
          return (
            <InlineCitation key={index}>
              <span>{citation.text}</span>
            </InlineCitation>
          );
        }
      }
      
      return part;
    });
  };

  return (
    <div className="flex flex-col h-full w-full bg-black text-white relative">
      {/* Fixed Header Spacer to prevent overlap */}
      <div className="h-14 flex-shrink-0"></div>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
        <div className="max-w-4xl mx-auto">
          {messages.length === 0 ? (
            <div className="px-6 py-8">
              <div className="text-center py-12">
                <div className="max-w-2xl mx-auto">
                  <div className="w-12 h-12 mx-auto mb-6 glass-panel rounded-xl flex items-center justify-center">
                    <div className="w-6 h-6 glass-button rounded-lg flex items-center justify-center mono-accent-1 font-bold text-sm">
                      CT
                    </div>
                  </div>
                  <h2 className="text-2xl font-medium mono-accent-1 mb-3">How can CareerTWIN help you today?</h2>
                  <p className="mono-accent-3 text-base leading-relaxed">
                    I can help with career planning, interview preparation, skill assessments, and portfolio optimization.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="px-6 py-4">
              {messages.map((message, index) => (
                <div key={message.id} className="mb-8">
                  {/* User Message */}
                  {message.role === 'user' && (
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white text-sm font-medium">U</span>
                      </div>
                      <div className="flex-1 pt-1">
                        <div className="mono-accent-1 text-base leading-relaxed whitespace-pre-wrap">
                          {message.content}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Assistant Message */}
                  {message.role === 'assistant' && (
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full glass-panel flex items-center justify-center flex-shrink-0 mt-1">
                        <div className="w-4 h-4 glass-button rounded flex items-center justify-center mono-accent-1 font-bold text-xs">
                          CT
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        {/* Thinking State */}
                        {thinkingState && index === messages.length - 1 && (
                          <div className="mb-4">
                            <div className="glass-card p-4 rounded-xl border border-white/10">
                              <div className="flex items-center gap-3 mb-3">
                                <div className="w-4 h-4 animate-spin border-2 border-white/30 border-t-white rounded-full"></div>
                                <span className="text-sm font-medium mono-accent-2">Thinking...</span>
                              </div>
                              <div className="space-y-2 text-sm mono-accent-3">
                                <div className="animate-pulse">Analyzing your request</div>
                                <div className="animate-pulse delay-75">Gathering relevant information</div>
                                <div className="animate-pulse delay-150">Formulating comprehensive response</div>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Message Content */}
                        <div className="prose prose-invert max-w-none">
                          <div className="mono-accent-1 text-base leading-relaxed whitespace-pre-wrap">
                            {renderMessageContent(message)}
                          </div>
                        </div>
                        
                        {/* Code Blocks */}
                        {message.content.includes('```') && (
                          <div className="mt-4 space-y-4">
                            {message.content.match(/```(\w+)?\n([\s\S]*?)```/g)?.map((block, blockIndex) => {
                              const match = block.match(/```(\w+)?\n([\s\S]*?)```/);
                              if (match) {
                                return (
                                  <div key={blockIndex} className="glass-card rounded-xl overflow-hidden border border-white/10">
                                    <div className="flex items-center justify-between bg-white/5 px-4 py-2 border-b border-white/10">
                                      <span className="text-xs font-medium mono-accent-2 uppercase">
                                        {match[1] || 'code'}
                                      </span>
                                      <button className="text-xs mono-accent-3 hover:mono-accent-1 transition-colors">
                                        Copy
                                      </button>
                                    </div>
                                    <div className="p-4 bg-black/40">
                                      <pre className="text-sm mono-accent-1 overflow-x-auto">
                                        <code>{match[2].trim()}</code>
                                      </pre>
                                    </div>
                                  </div>
                                );
                              }
                              return null;
                            })}
                          </div>
                        )}
                        
                        {/* Reasoning Panel - Expandable */}
                        {message.metadata?.reasoning && (
                          <div className="mt-4">
                            <details className="group">
                              <summary className="flex items-center gap-2 cursor-pointer hover:bg-white/5 p-2 rounded-lg transition-colors">
                                <div className="w-4 h-4 text-white/60 group-open:rotate-90 transition-transform">
                                  ▶
                                </div>
                                <span className="text-sm font-medium mono-accent-2">View reasoning</span>
                                <span className="text-xs mono-accent-4 ml-auto">Click to expand</span>
                              </summary>
                              <div className="mt-2 ml-6 p-4 glass-card rounded-xl border border-white/10">
                                <div className="text-sm mono-accent-3 leading-relaxed">
                                  {message.metadata.reasoning}
                                </div>
                              </div>
                            </details>
                          </div>
                        )}
                        
                        {/* Sources */}
                        {message.metadata?.sources && message.metadata.sources.length > 0 && (
                          <div className="mt-4">
                            <div className="text-xs font-medium mono-accent-2 mb-2">Sources</div>
                            <div className="flex flex-wrap gap-2">
                              {message.metadata.sources.map((source, sourceIndex) => (
                                <button
                                  key={sourceIndex}
                                  className="glass-button px-3 py-1 rounded-full text-xs mono-accent-3 hover:mono-accent-1 transition-colors"
                                >
                                  {source.title || `Source ${sourceIndex + 1}`}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {/* Suggestions */}
                        {message.status === 'complete' && message.metadata?.suggestions && (
                          <div className="mt-6 pt-4 border-t border-white/10">
                            <div className="text-sm font-medium mono-accent-2 mb-3">Follow up</div>
                            <div className="flex flex-wrap gap-2">
                              {message.metadata.suggestions.map((suggestion, suggestionIndex) => (
                                <button
                                  key={suggestionIndex}
                                  onClick={() => handleSuggestionClick(suggestion)}
                                  disabled={isStreaming}
                                  className="glass-button px-4 py-2 rounded-full text-sm mono-accent-3 hover:mono-accent-1 hover:glass-button transition-all duration-200 disabled:opacity-50"
                                >
                                  {suggestion}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              
              {/* Active Thinking State */}
              {thinkingState && (
                <div className="mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full glass-panel flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-4 h-4 glass-button rounded flex items-center justify-center mono-accent-1 font-bold text-xs">
                        CT
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="glass-card p-4 rounded-xl border border-white/10">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-4 h-4 animate-spin border-2 border-white/30 border-t-white rounded-full"></div>
                          <span className="text-sm font-medium mono-accent-2">Thinking...</span>
                        </div>
                        <div className="space-y-2 text-sm mono-accent-3">
                          <div className="animate-pulse">Analyzing your request</div>
                          <div className="animate-pulse delay-75">Processing information</div>
                          <div className="animate-pulse delay-150">Preparing response</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Tool Actions */}
              {toolActions.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full glass-panel flex items-center justify-center flex-shrink-0 mt-1">
                      <div className="w-4 h-4 glass-button rounded flex items-center justify-center mono-accent-1 font-bold text-xs">
                        CT
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="glass-card p-4 rounded-xl border border-white/10">
                        <div className="text-sm font-medium mono-accent-2 mb-3">Using tools</div>
                        <div className="space-y-2">
                          {toolActions.map(action => (
                            <div key={action.id} className="flex items-center gap-3 text-sm mono-accent-3">
                              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                              <span>{action.name}: {action.status}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Upgrade Banner */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="max-w-4xl mx-auto p-4">
          <div className="flex items-center justify-center gap-3 text-xs mono-accent-4">
            <Crown className="h-4 w-4" />
            <span>Upgrade to Pro for unlimited conversations and advanced features</span>
            <Button size="sm" className="glass-button mono-accent-2 hover:mono-accent-1 text-xs h-6 px-3">
              Upgrade
            </Button>
          </div>
        </div>
      </div>

      {/* Input Area - Fixed at bottom */}
      <div className="border-t border-white/10 bg-black/60 backdrop-blur-xl flex-shrink-0">
        <div className="max-w-4xl mx-auto p-6">
          {/* Quick Action Chips - Only show when no messages */}
          {messages.length === 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {quickActionChips.map((chip) => (
                <Button
                  key={chip}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSubmit(chip)}
                  disabled={isStreaming}
                  className="glass-button mono-accent-1 hover:glass-button transition-all duration-200 hover:scale-105 border-white/20"
                >
                  {chip}
                </Button>
              ))}
            </div>
          )}

          {/* Attachments */}
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {attachments.map((attachment, index) => (
                <div key={index} className="glass-button px-3 py-1 rounded-full text-xs mono-accent-2 flex items-center gap-2">
                  {attachment}
                  <button
                    onClick={() => setAttachments(prev => prev.filter((_, i) => i !== index))}
                    className="hover:text-red-400 transition-colors"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Input Container */}
          <div className="relative">
            <div className="glass-card rounded-2xl border border-white/20 overflow-hidden">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message CareerTWIN..."
                className="min-h-[60px] max-h-[200px] resize-none bg-transparent border-0 focus:ring-0 mono-accent-1 placeholder:mono-accent-3 text-base p-4 pr-16"
                disabled={isStreaming}
                style={{ outline: 'none', boxShadow: 'none' }}
              />
              
              {/* Send Button */}
              <div className="absolute bottom-3 right-3">
                <Button
                  onClick={() => handleSubmit()}
                  disabled={!input.trim() || isStreaming}
                  size="sm"
                  className={`h-8 w-8 p-0 rounded-lg transition-all duration-200 ${
                    input.trim() && !isStreaming 
                      ? 'bg-white text-black hover:bg-white/90' 
                      : 'bg-white/20 text-white/60 cursor-not-allowed'
                  }`}
                  title="Send message (⌘ + Enter)"
                >
                  {isStreaming ? (
                    <div className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
            
            {/* Footer Info */}
            <div className="flex items-center justify-center mt-3 text-xs mono-accent-4">
              <span>CareerTWIN can make mistakes. Consider checking important information.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}