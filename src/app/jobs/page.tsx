'use client';

import { ComingSoon } from '@/components/coming-soon';
import { Briefcase } from 'lucide-react';

export default function JobsPage() {
  return (
    <ComingSoon
      title="Job Board"
      description="Discover opportunities tailored to your skills and career goals."
      icon={Briefcase}
    />
  );
}