'use client';

import { ComingSoon } from '@/components/coming-soon';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <ComingSoon
      title="Settings"
      description="Customize your experience and manage your account preferences."
      icon={Settings}
    />
  );
}