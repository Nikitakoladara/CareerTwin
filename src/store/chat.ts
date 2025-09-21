import { create } from 'zustand';
import { Thread, Message, ThinkingState, ToolAction } from '@/types/chat';

interface ChatStore {
  threads: Thread[];
  activeThreadId: string | null;
  messagesByThread: Record<string, Message[]>;
  thinkingState: ThinkingState | null;
  toolActions: ToolAction[];
  
  // Actions
  createThread: (title?: string) => string;
  setActiveThread: (threadId: string) => void;
  sendMessage: (content: string, intent?: string, attachments?: string[]) => void;
  appendAssistant: (content: string, messageId?: string) => void;
  updateMessage: (threadId: string, messageId: string, updates: Partial<Message>) => void;
  setThinkingState: (state: ThinkingState | null) => void;
  addToolAction: (action: ToolAction) => void;
  updateToolAction: (actionId: string, updates: Partial<ToolAction>) => void;
  clearToolActions: () => void;
  deleteThread: (threadId: string) => void;
  getActiveThread: () => Thread | null;
  getActiveMessages: () => Message[];
}

export const useChatStore = create<ChatStore>((set, get) => ({
  threads: [],
  activeThreadId: null,
  messagesByThread: {},
  thinkingState: null,
  toolActions: [],

  createThread: (title = 'New Conversation') => {
    const id = crypto.randomUUID();
    const newThread: Thread = {
      id,
      title,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    set((state) => ({
      threads: [newThread, ...state.threads],
      activeThreadId: id,
      messagesByThread: {
        ...state.messagesByThread,
        [id]: [],
      },
    }));

    return id;
  },

  setActiveThread: (threadId: string) => {
    set({ activeThreadId: threadId });
  },

  sendMessage: (content: string, intent?: string, attachments?: string[]) => {
    const { activeThreadId, messagesByThread, threads } = get();
    
    if (!activeThreadId) {
      // Create new thread if none exists
      const newThreadId = get().createThread();
      get().sendMessage(content, intent, attachments);
      return;
    }

    const messageId = crypto.randomUUID();
    const userMessage: Message = {
      id: messageId,
      role: 'user',
      content,
      timestamp: new Date(),
      metadata: {
        intent,
        attachments: attachments || [],
      },
      status: 'complete',
    };

    const currentMessages = messagesByThread[activeThreadId] || [];
    const updatedMessages = [...currentMessages, userMessage];

    set((state) => ({
      messagesByThread: {
        ...state.messagesByThread,
        [activeThreadId]: updatedMessages,
      },
      threads: state.threads.map((thread) =>
        thread.id === activeThreadId
          ? { ...thread, updatedAt: new Date(), messages: updatedMessages }
          : thread
      ),
    }));
  },

  appendAssistant: (content: string, messageId?: string) => {
    const { activeThreadId, messagesByThread } = get();
    
    if (!activeThreadId) return;

    const id = messageId || crypto.randomUUID();
    const assistantMessage: Message = {
      id,
      role: 'assistant',
      content,
      timestamp: new Date(),
      status: 'complete',
    };

    const currentMessages = messagesByThread[activeThreadId] || [];
    const existingIndex = currentMessages.findIndex(m => m.id === id);
    
    let updatedMessages: Message[];
    if (existingIndex >= 0) {
      // Update existing message
      updatedMessages = currentMessages.map((msg, index) =>
        index === existingIndex ? { ...msg, content, status: 'complete' } : msg
      );
    } else {
      // Add new message
      updatedMessages = [...currentMessages, assistantMessage];
    }

    set((state) => ({
      messagesByThread: {
        ...state.messagesByThread,
        [activeThreadId]: updatedMessages,
      },
      threads: state.threads.map((thread) =>
        thread.id === activeThreadId
          ? { ...thread, updatedAt: new Date(), messages: updatedMessages }
          : thread
      ),
    }));
  },

  updateMessage: (threadId: string, messageId: string, updates: Partial<Message>) => {
    const { messagesByThread } = get();
    const messages = messagesByThread[threadId] || [];
    
    const updatedMessages = messages.map((msg) =>
      msg.id === messageId ? { ...msg, ...updates } : msg
    );

    set((state) => ({
      messagesByThread: {
        ...state.messagesByThread,
        [threadId]: updatedMessages,
      },
      threads: state.threads.map((thread) =>
        thread.id === threadId
          ? { ...thread, messages: updatedMessages, updatedAt: new Date() }
          : thread
      ),
    }));
  },

  setThinkingState: (state: ThinkingState | null) => {
    set({ thinkingState: state });
  },

  addToolAction: (action: ToolAction) => {
    set((state) => ({
      toolActions: [...state.toolActions, action],
    }));
  },

  updateToolAction: (actionId: string, updates: Partial<ToolAction>) => {
    set((state) => ({
      toolActions: state.toolActions.map((action) =>
        action.id === actionId ? { ...action, ...updates } : action
      ),
    }));
  },

  clearToolActions: () => {
    set({ toolActions: [] });
  },

  deleteThread: (threadId: string) => {
    set((state) => {
      const { [threadId]: deleted, ...restMessages } = state.messagesByThread;
      return {
        threads: state.threads.filter((t) => t.id !== threadId),
        messagesByThread: restMessages,
        activeThreadId: state.activeThreadId === threadId ? null : state.activeThreadId,
      };
    });
  },

  getActiveThread: () => {
    const { threads, activeThreadId } = get();
    return threads.find((t) => t.id === activeThreadId) || null;
  },

  getActiveMessages: () => {
    const { messagesByThread, activeThreadId } = get();
    return activeThreadId ? messagesByThread[activeThreadId] || [] : [];
  },
}));