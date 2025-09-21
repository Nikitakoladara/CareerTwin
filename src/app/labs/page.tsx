'use client';

import { ComingSoon } from '@/components/coming-soon';
import { Code } from 'lucide-react';

export default function LabsPage() {
  return (
    <ComingSoon
      title="Code Labs"
      description="Interactive coding exercises and challenges to sharpen your skills."
      icon={Code}
    />
  );
}