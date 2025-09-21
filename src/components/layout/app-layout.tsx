'use client';

import { TopBar } from './top-bar';
import { LeftSidebar } from './left-sidebar';
import { RightSidebar } from './right-sidebar';
import { useSidebarStore } from '@/store/sidebar';
import { memo, useEffect } from 'react';
import { currentUser } from '@clerk/nextjs/server';
import { useUser } from '@clerk/nextjs';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout = memo(({ children }: AppLayoutProps) => {
  const { leftSidebarOpen, rightSidebarOpen } = useSidebarStore();

      const { user } = useUser();
    useEffect(() => {
        
    }, [user]);

if(!user)
{
return (
<>  {children}</>
);
}
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-black">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <div 
          className={`
            transition-all duration-500 ease-in-out overflow-hidden bg-black/60 backdrop-blur-xl
            ${leftSidebarOpen ? 'w-80 opacity-100' : 'w-16 opacity-95'}
          `}
          style={{
            transform: leftSidebarOpen ? 'translateX(0)' : 'translateX(0)',
            willChange: 'width, opacity, transform'
          }}
        >
          <LeftSidebar />
        </div>
        
        <main className="flex-1 overflow-hidden relative bg-black">
          <div className="h-full w-full glass-panel border-l border-r border-white/10">
            {children}
          </div>
        </main>
        
        <div
          className={`
            transition-all duration-500 ease-in-out overflow-hidden
            ${rightSidebarOpen ? 'opacity-100' : 'opacity-95'}
          `}
          style={{
            willChange: 'width, opacity, transform'
          }}
        >
          <RightSidebar />
        </div>
      </div>
    </div>
  );
});

AppLayout.displayName = 'AppLayout';