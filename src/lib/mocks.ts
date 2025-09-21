import { Source, Citation } from '@/types/chat';

export function mockStream(text: string): AsyncIterable<string> {
  const words = text.split(' ');
  let index = 0;

  return {
    [Symbol.asyncIterator](): AsyncIterator<string> {
      return {
        async next(): Promise<IteratorResult<string>> {
          if (index >= words.length) {
            return { done: true, value: undefined };
          }

          const word = words[index++];
          const token = index === 1 ? word : ` ${word}`;
          
          // Simulate realistic streaming delay
          await new Promise(resolve => setTimeout(resolve, 30 + Math.random() * 50));
          
          return { done: false, value: token };
        }
      };
    }
  };
}

export function mockSources(): Source[] {
  const sources: Source[] = [
    {
      id: '1',
      title: 'Frontend Developer Career Guide 2024',
      url: 'https://example.com/frontend-career-guide',
      description: 'Comprehensive guide to becoming a frontend developer'
    },
    {
      id: '2',
      title: 'React Developer Roadmap',
      url: 'https://example.com/react-roadmap',
      description: 'Step-by-step learning path for React developers'
    },
    {
      id: '3',
      title: 'JavaScript Fundamentals',
      url: 'https://example.com/js-fundamentals',
      description: 'Core JavaScript concepts every developer should know'
    },
    {
      id: '4',
      title: 'TypeScript Best Practices',
      url: 'https://example.com/typescript-practices',
      description: 'Professional TypeScript development guidelines'
    },
    {
      id: '5',
      title: 'Web Development Portfolio Tips',
      url: 'https://example.com/portfolio-tips',
      description: 'How to build an impressive developer portfolio'
    },
    {
      id: '6',
      title: 'Frontend Interview Preparation',
      url: 'https://example.com/interview-prep',
      description: 'Common frontend interview questions and answers'
    }
  ];

  // Return 2-6 random sources
  const count = Math.floor(Math.random() * 5) + 2;
  return sources.slice(0, count);
}

export function mockCitations(sources: Source[]): Citation[] {
  return sources.map((source, index) => ({
    id: source.id,
    text: `[${index + 1}]`,
    sourceId: source.id
  }));
}

export function mockSuggestions(intent: 'casual' | 'action' = 'casual'): string[] {
  const casualSuggestions = [
    'Explain this in more detail',
    'Give me specific steps',
    'What are the pros and cons?',
    'Can you summarize this?'
  ];

  const actionSuggestions = [
    'Create a learning plan',
    'Find practice exercises',
    'Suggest next steps',
    'Show me examples'
  ];

  const suggestions = intent === 'action' ? actionSuggestions : casualSuggestions;
  
  // Return 3-4 random suggestions
  const count = Math.floor(Math.random() * 2) + 3;
  return suggestions.slice(0, count);
}

export function mockThinkingPhases() {
  return [
    { phase: 'planning' as const, message: 'Understanding your question...' },
    { phase: 'retrieving' as const, message: 'Searching knowledge base...' },
    { phase: 'calling-tools' as const, message: 'Analyzing career data...' },
    { phase: 'waiting' as const, message: 'Processing information...' },
    { phase: 'streaming' as const, message: 'Generating response...' }
  ];
}

export function mockToolActions() {
  const tools = [
    { name: 'career_analyzer', description: 'Analyzing career transition paths' },
    { name: 'skill_assessor', description: 'Evaluating current skill level' },
    { name: 'resource_finder', description: 'Finding relevant learning resources' },
    { name: 'roadmap_generator', description: 'Creating personalized learning roadmap' }
  ];

  const selectedTool = tools[Math.floor(Math.random() * tools.length)];
  
  return {
    id: crypto.randomUUID(),
    name: selectedTool.name,
    description: selectedTool.description,
    status: 'queued' as const
  };
}

export const DEMO_RESPONSE = `# Frontend Developer Career Transition

Switching to frontend development is an excellent choice! Here's a comprehensive roadmap to help you make the transition successfully.

## Essential Skills to Learn

**Core Technologies:**
- HTML5 & CSS3 (including Flexbox and Grid)
- JavaScript (ES6+ features)
- Version control with Git
- Responsive design principles

**Frontend Frameworks:**
- React (most popular)
- Vue.js or Angular (alternatives)
- State management (Redux, Zustand)

## Learning Path

### Phase 1: Fundamentals (2-3 months)
1. HTML & CSS mastery
2. JavaScript basics and DOM manipulation
3. Git and GitHub workflow
4. Basic responsive design

### Phase 2: Modern Development (3-4 months)
1. React fundamentals and hooks
2. API integration and async JavaScript
3. CSS frameworks (Tailwind CSS)
4. Build tools (Vite, Webpack)

### Phase 3: Professional Skills (2-3 months)
1. TypeScript
2. Testing (Jest, Testing Library)
3. Performance optimization
4. Accessibility best practices

## Practical Steps

1. **Build Projects**: Create 3-5 portfolio projects showing different skills
2. **Contribute to Open Source**: Find beginner-friendly projects on GitHub
3. **Network**: Join developer communities (Discord, Reddit, local meetups)
4. **Apply Strategically**: Start with junior positions or internships

## Timeline Expectations

Most career changers successfully transition in **6-12 months** with consistent daily practice (2-4 hours). The key is building a strong portfolio that demonstrates your skills to potential employers.

\`\`\`javascript
// Example: Simple React component
function CareerProgress({ currentSkill, targetSkill }) {
  const progress = (currentSkill / targetSkill) * 100;
  
  return (
    <div className="progress-bar">
      <div 
        className="progress-fill" 
        style={{ width: \`\${progress}%\` }}
      />
    </div>
  );
}
\`\`\`

Remember: **Consistency beats intensity**. Daily practice and gradual skill building will get you there faster than sporadic intense study sessions.`;

export const DEMO_SOURCES = [
  {
    id: '1',
    title: 'The Complete Frontend Developer Career Guide',
    url: 'https://example.com/frontend-career-guide',
    description: 'Comprehensive roadmap for becoming a frontend developer'
  },
  {
    id: '2', 
    title: 'React Developer Learning Path 2024',
    url: 'https://example.com/react-learning-path',
    description: 'Step-by-step guide to mastering React'
  },
  {
    id: '3',
    title: 'Frontend Interview Success Stories',
    url: 'https://example.com/interview-stories',
    description: 'Real experiences from career changers'
  },
  {
    id: '4',
    title: 'Building a Developer Portfolio',
    url: 'https://example.com/portfolio-guide',
    description: 'How to showcase your skills effectively'
  }
];