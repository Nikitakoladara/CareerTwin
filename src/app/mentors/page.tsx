'use client';

import { ComingSoon } from '@/components/coming-soon';
import { Users } from 'lucide-react';

export default function MentorsPage() {
  return (
    <ComingSoon
      title="Mentors"
      description="Connect with industry professionals for guidance and career advice."
      icon={Users}
    />
  );
}