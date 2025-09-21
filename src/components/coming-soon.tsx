'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Lock, Bell } from 'lucide-react';

interface ComingSoonProps {
  title: string;
  description: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export function ComingSoon({ title, description, icon: Icon }: ComingSoonProps) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-center mb-4">
            {Icon && <Icon className="h-12 w-12 text-muted-foreground" />}
          </div>
          <CardTitle className="flex items-center justify-center gap-2">
            <Lock className="h-5 w-5 text-muted-foreground" />
            {title}
          </CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <Badge variant="secondary" className="mb-4">
            Coming Soon
          </Badge>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              This feature is currently in development. Get notified when it launches!
            </p>
            <Button variant="outline" size="sm" disabled className="w-full">
              <Bell className="mr-2 h-4 w-4" />
              Notify Me
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}