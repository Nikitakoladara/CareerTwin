'use client';

import { ComingSoon } from '@/components/coming-soon';
import { FolderOpen } from 'lucide-react';

export default function ProjectsPage() {
  return (
    <ComingSoon
      title="Projects"
      description="Manage and track your coding projects with AI-powered insights and feedback."
      icon={FolderOpen}
    />
  );
}