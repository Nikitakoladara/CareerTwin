'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useSidebarStore } from '@/store/sidebar';
import { Search, Command, User, Settings, CheckCircle, Sparkles, Keyboard, PanelLeft, PanelRight } from 'lucide-react';

export function TopBar() {
  const { leftSidebarOpen, rightSidebarOpen, toggleLeftSidebar, toggleRightSidebar } = useSidebarStore();

  return (
    <header className="flex h-14 items-center justify-between border-b border-white/10 glass-panel px-6 relative z-10">
      {/* Left section - CareerTwin AI Branding */}
      <div className="flex items-center gap-4">
        <Button
          onClick={toggleLeftSidebar}
          size="sm"
          variant="ghost"
          className="glass-button hover:glass-button p-2 transition-all duration-300 hover:scale-105"
          title={leftSidebarOpen ? 'Collapse Left Sidebar' : 'Expand Left Sidebar'}
        >
          <PanelLeft className={`h-4 w-4 transition-transform duration-300 ${leftSidebarOpen ? 'rotate-0' : 'rotate-180'}`} />
        </Button>
        
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 glass-button rounded-lg flex items-center justify-center mono-accent-1 font-bold text-sm">
            CT
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold mono-accent-1">CareerTwin AI</h1>
              <CheckCircle className="h-4 w-4 text-green-500" />
            </div>
            <div className="text-xs mono-accent-3">Advanced Career Intelligence</div>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-2 text-xs mono-accent-3">
          <CheckCircle className="h-3 w-3 text-green-500" />
          <span>Ready to help</span>
        </div>
      </div>

      {/* Center section - Status and Actions */}
      <div className="hidden lg:flex items-center gap-3">
        <Button size="sm" className="glass-button mono-accent-1 hover:mono-accent-1 text-xs h-7 px-3">
          <Sparkles className="h-3 w-3 mr-1" />
          AI Enhanced
        </Button>
        <Button size="sm" variant="outline" className="glass-button mono-accent-1 text-xs h-7 px-3">
          <Keyboard className="h-3 w-3 mr-1" />
          Quick Actions
        </Button>
      </div>

      {/* Right section - Model and Plan Info */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2">
          <Badge variant="outline" className="text-xs glass-button mono-accent-1">
            GPT-4
          </Badge>
          <Badge variant="secondary" className="text-xs glass-panel mono-accent-2">
            Free Plan
          </Badge>
          <Button size="sm" className="glass-button mono-accent-1 hover:mono-accent-1 text-xs h-7 px-3">
            Upgrade
          </Button>
        </div>

        <div className="hidden md:block text-right">
          <div className="text-sm font-medium mono-accent-1">Career Context</div>
        </div>

        <Button
          onClick={toggleRightSidebar}
          size="sm"
          variant="ghost"
          className="glass-button hover:glass-button p-2 transition-all duration-300 hover:scale-105"
          title={rightSidebarOpen ? 'Collapse Right Sidebar' : 'Expand Right Sidebar'}
        >
          <PanelRight className={`h-4 w-4 transition-transform duration-300 ${rightSidebarOpen ? 'rotate-0' : 'rotate-180'}`} />
        </Button>

        {/* Profile menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full glass-button hover:glass-button">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/avatar.png" alt="User" />
                <AvatarFallback className="bg-transparent text-mono-accent-1">
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 glass-card border-white/15">
            <DropdownMenuItem className="mono-accent-1 hover:glass-button cursor-pointer">
              <User className="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="mono-accent-1 hover:glass-button cursor-pointer">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator className="border-white/10" />
            <DropdownMenuItem className="mono-accent-1 hover:glass-button cursor-pointer">
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}