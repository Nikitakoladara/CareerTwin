export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  metadata?: {
    attachments?: string[];
    intent?: string;
    citations?: Citation[];
    sources?: Source[];
    reasoning?: string;
    suggestions?: string[];
  };
  status?: 'sending' | 'streaming' | 'complete' | 'error';
  partialContent?: string;
}

export interface Citation {
  id: string;
  text: string;
  sourceId: string;
}

export interface Source {
  id: string;
  title: string;
  url: string;
  description?: string;
}

export interface Thread {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ThinkingState {
  phase: 'planning' | 'retrieving' | 'calling-tools' | 'waiting' | 'streaming' | null;
  message?: string;
}

export interface ToolAction {
  id: string;
  name: string;
  status: 'queued' | 'running' | 'done' | 'error';
  description?: string;
  result?: any;
}