'use client';

import { ComingSoon } from '@/components/coming-soon';
import { GraduationCap } from 'lucide-react';

export default function LearningPathsPage() {
  return (
    <ComingSoon
      title="Learning Paths"
      description="Personalized learning journeys tailored to your career goals and skill level."
      icon={GraduationCap}
    />
  );
}