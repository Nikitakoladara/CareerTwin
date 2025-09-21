'use client';

import { memo, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useSidebarStore } from '@/store/sidebar';
import { 
  Target, 
  Zap, 
  Clock, 
  FileText, 
  Plus,
  TrendingUp,
  Calendar,
  Users,
  Code,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

// Memoized components for performance
const CurrentGoalCard = memo(() => (
  <Card className="glass-card">
    <CardHeader className="pb-3">
      <div className="flex items-center gap-2">
        <Target className="h-4 w-4 mono-accent-1" />
        <CardTitle className="text-sm mono-accent-1">Current Goal</CardTitle>
      </div>
    </CardHeader>
    <CardContent>
      <div className="space-y-3">
        <h3 className="text-sm font-medium mono-accent-1">
          Land Frontend Developer role in 8 weeks
        </h3>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="mono-accent-2">Progress</span>
            <span className="mono-accent-2">Week 2 of 8</span>
          </div>
          <Progress value={25} className="h-2" />
          <div className="flex items-center gap-1 text-xs mono-accent-3">
            <Clock className="h-3 w-3" />
            <span>6 weeks remaining</span>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
));
CurrentGoalCard.displayName = 'CurrentGoalCard';

const AICreditsCard = memo(() => (
  <Card className="glass-card">
    <CardHeader className="pb-3">
      <div className="flex items-center gap-2">
        <Zap className="h-4 w-4 mono-accent-1" />
        <CardTitle className="text-sm mono-accent-1">AI Credits</CardTitle>
      </div>
    </CardHeader>
    <CardContent>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm mono-accent-2">85 remaining</span>
          <span className="text-xs mono-accent-3">85/100</span>
        </div>
        <Progress value={85} className="h-2" />
      </div>
    </CardContent>
  </Card>
));
AICreditsCard.displayName = 'AICreditsCard';

const ThisWeekCard = memo(() => (
  <Card className="glass-card">
    <CardHeader className="pb-3">
      <div className="flex items-center gap-2">
        <TrendingUp className="h-4 w-4 mono-accent-1" />
        <CardTitle className="text-sm mono-accent-1">This Week</CardTitle>
      </div>
    </CardHeader>
    <CardContent>
      <div className="grid grid-cols-2 gap-3">
        <div className="glass-panel rounded-lg p-3 text-center">
          <div className="text-lg font-bold mono-accent-1">12</div>
          <div className="text-xs mono-accent-3">Skills</div>
        </div>
        <div className="glass-panel rounded-lg p-3 text-center">
          <div className="text-lg font-bold mono-accent-1">3</div>
          <div className="text-xs mono-accent-3">Projects</div>
        </div>
        <div className="glass-panel rounded-lg p-3 text-center">
          <div className="text-lg font-bold mono-accent-1">5</div>
          <div className="text-xs mono-accent-3">Interviews</div>
        </div>
        <div className="glass-panel rounded-lg p-3 text-center">
          <div className="text-lg font-bold mono-accent-1">7</div>
          <div className="text-xs mono-accent-3">Day Streak</div>
        </div>
      </div>
    </CardContent>
  </Card>
));
ThisWeekCard.displayName = 'ThisWeekCard';

const RecentArtifactsCard = memo(() => (
  <Card className="glass-card">
    <CardHeader className="pb-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 mono-accent-1" />
          <CardTitle className="text-sm mono-accent-1">Recent Artifacts</CardTitle>
        </div>
        <Button size="sm" variant="ghost" className="h-6 w-6 p-0 glass-button">
          <Plus className="h-3 w-3" />
        </Button>
      </div>
    </CardHeader>
    <CardContent>
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium mono-accent-1 truncate">
              React Hooks Cheatsheet
            </div>
            <div className="text-xs mono-accent-3">
              document • 2 hours ago
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium mono-accent-1 truncate">
              JavaScript Quiz Results
            </div>
            <div className="text-xs mono-accent-3">
              results • 4 hours ago
            </div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
));
RecentArtifactsCard.displayName = 'RecentArtifactsCard';

const CollapsedView = memo(() => (
  <div className="p-2 space-y-4">
    <div className="flex flex-col items-center gap-2" title="Current Goal">
      <Target className="h-5 w-5 mono-accent-1" />
      <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-transparent rounded"></div>
    </div>
    <div className="flex flex-col items-center gap-2" title="AI Credits">
      <Zap className="h-5 w-5 mono-accent-1" />
      <div className="text-xs mono-accent-1 font-bold">85</div>
    </div>
    <div className="flex flex-col items-center gap-2" title="This Week">
      <TrendingUp className="h-5 w-5 mono-accent-1" />
      <div className="text-xs mono-accent-1 font-bold">27</div>
    </div>
    <div className="flex flex-col items-center gap-2" title="Recent Artifacts">
      <FileText className="h-5 w-5 mono-accent-1" />
      <div className="w-2 h-2 rounded-full bg-green-500"></div>
    </div>
  </div>
));
CollapsedView.displayName = 'CollapsedView';

export const RightSidebar = memo(() => {
  const { rightSidebarOpen, toggleRightSidebar } = useSidebarStore();

  // Memoize the content to prevent unnecessary re-renders
  const sidebarContent = useMemo(() => {
    if (!rightSidebarOpen) {
      return <CollapsedView />;
    }

    return (
      <div className="p-4 space-y-6">
        <CurrentGoalCard />
        <AICreditsCard />
        <ThisWeekCard />
        <RecentArtifactsCard />
      </div>
    );
  }, [rightSidebarOpen]);

  return (
    <div 
      className={`
        sidebar-transition border-l border-white/10 glass-panel overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10
        ${rightSidebarOpen ? 'w-80' : 'w-16'}
      `}
      style={{
        willChange: 'width, opacity, transform'
      }}
    >
      {/* Toggle Button */}
      <div className="sticky top-0 z-10 bg-inherit border-b border-white/10 p-2">
        <Button
          onClick={toggleRightSidebar}
          size="sm"
          variant="ghost"
          className="w-full glass-button hover:glass-button flex items-center justify-center transition-all duration-300 hover:scale-105"
          title={rightSidebarOpen ? 'Collapse Right Sidebar' : 'Expand Right Sidebar'}
        >
          {rightSidebarOpen ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>
      
      {sidebarContent}
    </div>
  );
});

RightSidebar.displayName = 'RightSidebar';