'use client';

import { ComingSoon } from '@/components/coming-soon';
import { Shield } from 'lucide-react';

export default function AdminPage() {
  return (
    <ComingSoon
      title="Admin Panel"
      description="Administrative tools and system management features."
      icon={Shield}
    />
  );
}