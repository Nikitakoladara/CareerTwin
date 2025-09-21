'use client';

import { ComingSoon } from '@/components/coming-soon';
import { Code } from 'lucide-react';

export default function ArtifactsPage() {
  return (
    <ComingSoon
      title="Artifacts"
      description="Generate and manage code snippets, templates, and reusable components."
      icon={Code}
    />
  );
}