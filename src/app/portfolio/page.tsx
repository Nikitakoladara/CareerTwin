'use client';

import { ComingSoon } from '@/components/coming-soon';
import { Briefcase } from 'lucide-react';

export default function PortfolioPage() {
  return (
    <ComingSoon
      title="Portfolio"
      description="Build and optimize your professional portfolio with AI-powered recommendations."
      icon={Briefcase}
    />
  );
}