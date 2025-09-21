'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Target,
  BookOpen,
  Code,
  Mic,
  Users,
  Zap,
  Command,
  Hash
} from 'lucide-react';

const quickActions = [
  { label: 'Analyze JD', icon: Target },
  { label: 'Deep Dive', icon: BookOpen },
  { label: 'Flashcards', icon: Target },
  { label: 'Quiz', icon: Target },
  { label: 'Lecture', icon: BookOpen },
  { label: 'Code Lab', icon: Code },
  { label: 'Interview', icon: Mic },
  { label: 'Portfolio', icon: Users }
];

const actionButtons = [
  { label: 'Analyze Job Description', icon: Target },
  { label: 'Start Code Lab', icon: Code },
  { label: 'Mock Interview', icon: Mic },
  { label: 'Add to Portfolio', icon: Users }
];

export function AIAssistantView() {
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header with Quick Actions */}
        <div className="space-y-4">
          <div className="text-sm mono-accent-2">Quick Actions:</div>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="glass-button text-xs h-8"
                disabled
              >
                <action.icon className="h-3 w-3 mr-1" />
                {action.label}
              </Button>
            ))}
          </div>
        </div>

        {/* AI Assistant Content */}
        <Card className="glass-card">
          <CardContent className="p-6">
            <div className="space-y-4 mono-accent-1">
              <div className="flex items-center gap-2">
                <Hash className="h-5 w-5" />
                <h1 className="text-xl font-bold">Welcome to CareerTwin AI!</h1>
              </div>
              
              <p className="text-base">
                I'm your <strong>Claude-level AI career coach</strong> designed to accelerate your professional growth. Here's what I can do:
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Hash className="h-4 w-4" />
                  <Hash className="h-4 w-4" />
                  <span className="font-semibold">🚀 Core Features</span>
                </div>
                
                <div className="space-y-2 ml-6">
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>Job Analysis</strong>: Paste any job description for instant skill gap analysis</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>Learning Paths</strong>: Personalized roadmaps with hands-on labs</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>Mock Interviews</strong>: AI-powered practice with real-time feedback</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>Portfolio Builder</strong>: Showcase your projects with guided creation</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>Code Labs</strong>: Interactive coding challenges in a full IDE</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  <Hash className="h-4 w-4" />
                  <Hash className="h-4 w-4" />
                  <Zap className="h-4 w-4" />
                  <span className="font-semibold">Quick Actions (Try These!)</span>
                </div>
                
                <div className="space-y-2 ml-6">
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>Analyze JD</strong> → Paste a job posting to get started</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>Deep Dive</strong> → Explore topics with comprehensive guides</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>Code Lab</strong> → Start building with hands-on practice</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>Interview Prep</strong> → Practice for your target role</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-4">
                  <Hash className="h-4 w-4" />
                  <Hash className="h-4 w-4" />
                  <Zap className="h-4 w-4" />
                  <span className="font-semibold">Power User Tips</span>
                </div>
                
                <div className="space-y-2 ml-6">
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>⌘K</strong> → Open command palette for quick actions</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>⌘L</strong> → Launch hands-on coding lab</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>⌘J</strong> → Analyze job descriptions instantly</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">-</span>
                    <span className="text-sm"><strong>⌘I</strong> → Start mock interview session</span>
                  </div>
                </div>

                <div className="mt-6 p-4 glass-panel rounded-lg">
                  <p className="text-sm mono-accent-2 italic">
                    *Ready to accelerate your career? Try one of the quick actions below or ask me anything!*
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {actionButtons.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="flex items-center gap-2 h-12 glass-button text-xs"
              disabled
            >
              <action.icon className="h-4 w-4" />
              <span>{action.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}