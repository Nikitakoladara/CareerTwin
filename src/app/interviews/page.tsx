'use client';

import { ComingSoon } from '@/components/coming-soon';
import { Mic } from 'lucide-react';

export default function InterviewsPage() {
  return (
    <ComingSoon
      title="Mock Interviews"
      description="Practice technical and behavioral interviews with AI-powered feedback."
      icon={Mic}
    />
  );
}