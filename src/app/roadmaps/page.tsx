'use client';

import { ComingSoon } from '@/components/coming-soon';
import { MapPin } from 'lucide-react';

export default function RoadmapsPage() {
  return (
    <ComingSoon
      title="Career Roadmaps"
      description="Visual career progression paths with milestones and skill requirements."
      icon={MapPin}
    />
  );
}