'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Target,
  Zap,
  Calendar,
  CheckCircle,
  Code,
  GraduationCap,
  Briefcase,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';

const currentGoal = {
  title: 'Land Frontend Developer role in 8 weeks',
  progress: 25, // Week 2 of 8
  description: 'Master React and build portfolio projects',
  weeksRemaining: 6
};

const thisWeekStats = [
  { label: 'Skills', value: '12', icon: GraduationCap, color: 'text-blue-500' },
  { label: 'Projects', value: '3', icon: Code, color: 'text-green-500' },
  { label: 'Interviews', value: '5', icon: Briefcase, color: 'text-orange-500' },
  { label: 'Day Streak', value: '7', icon: Calendar, color: 'text-purple-500' },
];

const recentArtifacts = [
  {
    title: 'React Hooks Cheatsheet',
    type: 'document',
    timestamp: '2 hours ago',
    status: 'completed',
  },
  {
    title: 'JavaScript Quiz Results',
    type: 'results', 
    timestamp: '1 day ago',
    status: 'completed',
  }
];

function Clock({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export function RightRail() {
  return (
    <aside className="w-80 bg-background border-l border-border p-4 space-y-6">
      {/* Current Goal */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Target className="h-4 w-4" />
            Current Goal
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div>
              <div className="font-medium text-sm mb-1">{currentGoal.title}</div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>Progress</span>
                <span>Week {8 - currentGoal.weeksRemaining} of 8</span>
              </div>
              <Progress value={currentGoal.progress} className="h-2" />
              <div className="text-xs text-muted-foreground">
                ⏰ {currentGoal.weeksRemaining} weeks remaining
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Credits */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Zap className="h-4 w-4" />
            AI Credits
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">85 remaining</span>
              <span className="text-sm font-medium">85/100</span>
            </div>
            <Progress value={85} className="h-2" />
            <div className="text-xs text-muted-foreground">
              Resets in 5 days
            </div>
          </div>
        </CardContent>
      </Card>

      {/* This Week */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Calendar className="h-4 w-4" />
            This Week
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {thisWeekStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
                <div className="font-semibold text-lg">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Artifacts */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Code className="h-4 w-4" />
            Recent Artifacts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentArtifacts.map((artifact, index) => (
              <div key={index} className="flex items-start gap-3 group cursor-pointer hover:bg-muted/50 -mx-2 px-2 py-1.5 rounded">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm mb-1">{artifact.title}</div>
                  <div className="text-xs text-muted-foreground">{artifact.type} • {artifact.timestamp}</div>
                </div>
              </div>
            ))}
            <Button variant="ghost" size="sm" className="w-full mt-3 text-xs flex items-center gap-2">
              <span>+</span>
              Add
            </Button>
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}