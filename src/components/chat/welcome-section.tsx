'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Download, 
  ExternalLink, 
  FileText, 
  Lightbulb, 
  Target, 
  Briefcase,
  Play,
  Crown
} from 'lucide-react';

const learningMaterials = [
  {
    id: 1,
    title: 'Deep Dive',
    description: 'Analyze your current skills',
    icon: FileText,
    color: 'bg-blue-600', // Specific blue color for Deep Dive
    type: 'Analysis'
  },
  {
    id: 2,
    title: 'Key Takeaways', 
    description: 'Create personalized career',
    icon: Lightbulb,
    color: 'bg-purple-600', // Purple color for Key Takeaways
    type: 'Insights'
  },
  {
    id: 3,
    title: 'Quiz',
    description: 'Practice with AI-powered n',
    icon: Target,
    color: 'bg-orange-600', // Orange color for Quiz
    type: 'Practice'
  },
  {
    id: 4,
    title: 'Portfolio Builder',
    description: 'Build showcasing skills',
    icon: Briefcase,
    color: 'bg-teal-600', // Teal color for Portfolio Builder
    type: 'Build'
  }
];

const actionButtons = [
  { label: 'Analyze Job Posting', icon: FileText, isPro: false },
  { label: 'Start Code Lab', icon: Play, isPro: true },
  { label: 'Mock Interview', icon: Target, isPro: true },
  { label: 'Skill Assessment', icon: Target, isPro: false }
];

export function WelcomeSection() {
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Welcome Message */}
        <div className="text-left space-y-2">
          <h2 className="text-base mono-accent-1">👋 Welcome to CareerTwin! I'm your AI career development partner. I can help you with:</h2>
        </div>

        {/* Generated Learning Materials */}
        <Card className="glass-card">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg mono-accent-1">Generated Learning Materials</CardTitle>
              <Badge variant="secondary" className="glass-button mono-accent-2">4 artifacts</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {learningMaterials.map((material) => (
                <Card key={material.id} className="glass-card group hover:glass-button transition-all border-white/15">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-8 h-8 ${material.color} rounded-lg flex items-center justify-center text-white`}>
                        <material.icon className="w-4 h-4" />
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost" className="h-6 w-6 p-0 glass-button">
                          <Download className="h-3 w-3" />
                        </Button>
                        <Button size="sm" variant="ghost" className="h-6 w-6 p-0 glass-button">
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <h3 className="font-medium text-sm mb-1 mono-accent-1">{material.title}</h3>
                    <p className="text-xs mono-accent-3 mb-3">{material.description}</p>
                    <Badge variant="outline" className="text-xs glass-button">
                      {material.type}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="flex justify-center mt-4">
              <Button variant="ghost" size="sm" disabled className="glass-button">
                Dislike
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Upgrade Banner */}
        <Card className="glass-card border-orange-500/20 bg-orange-500/5">
          <CardContent className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm">😊</span>
              </div>
              <div>
                <div className="text-sm mono-accent-2">Unlock detailed analysis, comprehensive career planning, and priority support</div>
              </div>
            </div>
            <Button size="sm" className="glass-button mono-accent-1 hover:mono-accent-1">
              Upgrade to Pro →
            </Button>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {actionButtons.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="flex items-center gap-2 h-12 glass-button text-xs"
              disabled
            >
              <action.icon className="h-4 w-4" />
              <span>{action.label}</span>
              {action.isPro && (
                <Badge variant="secondary" className="text-xs bg-orange-500 text-white">
                  Pro
                </Badge>
              )}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}