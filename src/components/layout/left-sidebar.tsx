'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { memo, useMemo, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  MessageCircle,
  FolderOpen,
  GraduationCap,
  Briefcase,
  Mic,
  Code,
  MapPin,
  Users,
  Upload,
  Settings,
  Shield,
  Plus,
  Crown,
  Star,
  Clock,
} from 'lucide-react';
import { useChatStore } from '@/store/chat';
import { useSidebarStore } from '@/store/sidebar';

// Memoized navigation data for performance
const navigationItems = [
  { name: 'Chat', href: '/chat', icon: MessageCircle, shortcut: '⌘J' },
  { name: 'Projects', href: '/projects', icon: FolderOpen, badge: '3' },
  { name: 'Learning Paths', href: '/learning-paths', icon: GraduationCap, badge: 'New' },
  { name: 'Portfolio', href: '/portfolio', icon: Briefcase, isPro: true },
  { name: 'Mock Interviews', href: '/interviews', icon: Mic, shortcut: '⌘I' },
];

const aiToolsItems = [
  { name: 'Artifacts', href: '/artifacts', icon: Code },
  { name: 'Labs', href: '/labs', icon: Code },
  { name: 'Jobs', href: '/jobs', icon: Briefcase },
  { name: 'Roadmaps', href: '/roadmaps', icon: MapPin },
  { name: 'Mentors', href: '/mentors', icon: Users },
  { name: 'Ingest', href: '/ingest', icon: Upload },
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Admin', href: '/admin', icon: Shield },
];

const recentActivity = [
  'Frontend Roadmap Review',
  'React Interview Prep', 
  'Portfolio Site Planning',
  'JavaScript Deep Dive'
];

// Memoized components for performance
const ProfileCard = memo(({ collapsed }: { collapsed: boolean }) => {
  if (collapsed) {
    return (
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 glass-panel rounded-full flex items-center justify-center text-white font-bold text-sm">
          DP
        </div>
      </div>
    );
  }

  return (
    <Card className="glass-card">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 glass-panel rounded-full flex items-center justify-center text-white font-bold text-sm">
            DP
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm mono-accent-1">Darshil Parmar</div>
            <div className="text-xs mono-accent-3">Free</div>
          </div>
          <div className="text-xs mono-accent-3">85/100 credits</div>
        </div>
        <div className="mt-3">
          <div className="text-xs mono-accent-3 mb-1">Monthly Credits</div>
          <Progress value={85} className="h-1" />
          <div className="text-xs mono-accent-3 mt-1">85/100</div>
        </div>
      </CardHeader>
    </Card>
  );
});
ProfileCard.displayName = 'ProfileCard';

const NavigationMenu = memo(({ collapsed, pathname }: { collapsed: boolean; pathname: string }) => {
  const menuItems = useMemo(() => 
    navigationItems.map((item) => {
      const isActive = pathname.startsWith(item.href);
      return (
        <Link 
          key={item.name}
          href={item.href} 
          className={`
            flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200
            ${isActive 
              ? 'glass-button bg-white/20 text-white' 
              : 'text-white/70 hover:text-white hover:glass-button'
            }
          `}
          title={collapsed ? item.name : undefined}
        >
          <item.icon className="h-4 w-4 flex-shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-1">{item.name}</span>
              {item.shortcut && <span className="text-xs opacity-60">{item.shortcut}</span>}
              {item.badge && item.badge === 'New' && (
                <Badge variant="secondary" className="text-xs">{item.badge}</Badge>
              )}
              {item.badge && item.badge !== 'New' && (
                <span className="text-xs opacity-60">{item.badge}</span>
              )}
              {item.isPro && <Star className="h-3 w-3 text-amber-500" />}
            </>
          )}
        </Link>
      );
    }), [collapsed, pathname]);

  return (
    <div className="space-y-1">
      {!collapsed && <div className="text-xs font-medium text-white/60 px-3 mb-2">Main</div>}
      {menuItems}
    </div>
  );
});
NavigationMenu.displayName = 'NavigationMenu';

const AIToolsMenu = memo(({ collapsed, pathname }: { collapsed: boolean; pathname: string }) => {
  const toolItems = useMemo(() => 
    aiToolsItems.slice(0, collapsed ? 6 : aiToolsItems.length).map((item) => {
      const isActive = pathname.startsWith(item.href);
      return (
        <Link 
          key={item.name}
          href={item.href}
          className={`
            flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200
            ${isActive 
              ? 'glass-button bg-white/20 text-white' 
              : 'text-white/70 hover:text-white hover:glass-button'
            }
          `}
          title={collapsed ? item.name : undefined}
        >
          <item.icon className="h-4 w-4 flex-shrink-0" />
          {!collapsed && <span className="flex-1">{item.name}</span>}
        </Link>
      );
    }), [collapsed, pathname]);

  return (
    <div className="space-y-1">
      {!collapsed && <div className="text-xs font-medium text-white/60 px-3 mb-2">AI Tools</div>}
      {toolItems}
    </div>
  );
});
AIToolsMenu.displayName = 'AIToolsMenu';

export const LeftSidebar = memo(() => {
  const pathname = usePathname();
  const { createThread } = useChatStore();
  const { leftSidebarOpen } = useSidebarStore();

  const handleNewConversation = useCallback(() => {
    createThread();
  }, [createThread]);

  return (
    <div className="h-full glass-sidebar flex flex-col sidebar-transition">
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <ProfileCard collapsed={!leftSidebarOpen} />
        
        {leftSidebarOpen ? (
          <Button 
            onClick={handleNewConversation}
            className="w-full justify-start mt-3 glass-button hover:glass-button transition-all duration-300 hover:scale-105"
            variant="outline"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Conversation
          </Button>
        ) : (
          <Button 
            onClick={handleNewConversation}
            size="sm"
            className="w-8 h-8 p-0 glass-button hover:glass-button mt-3 mx-auto block transition-all duration-300 hover:scale-110"
            variant="outline"
            title="New Conversation"
          >
            <Plus className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <NavigationMenu collapsed={!leftSidebarOpen} pathname={pathname} />
        <AIToolsMenu collapsed={!leftSidebarOpen} pathname={pathname} />
        
        {leftSidebarOpen && (
          <div className="space-y-3">
            <div className="text-xs font-medium text-white/60 px-3">Recent Activity</div>
            <div className="space-y-1">
              {recentActivity.map((activity, index) => (
                <div
                  key={activity}
                  className="flex items-center gap-2 px-3 py-2 text-xs text-white/60 hover:text-white cursor-pointer rounded-lg hover:glass-button transition-all duration-200"
                >
                  <Clock className="h-3 w-3 flex-shrink-0" />
                  <span className="flex-1 truncate">{activity}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      {leftSidebarOpen && (
        <div className="p-4 border-t border-white/10">
          <Card className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border-amber-500/20">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Crown className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm mb-1 text-white">Upgrade to Pro</div>
                  <div className="text-xs text-white/60 mb-3">
                    Unlock advanced features and unlimited access
                  </div>
                  <Button size="sm" className="w-full bg-amber-600 hover:bg-amber-700 text-white">
                    Upgrade Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
});

LeftSidebar.displayName = 'LeftSidebar';