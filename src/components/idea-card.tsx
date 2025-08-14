'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Lightbulb } from 'lucide-react';
import { MockupViewer } from './mockup-viewer';

interface IdeaCardProps {
  idea: string;
}

export default function IdeaCard({ idea }: IdeaCardProps) {
  const handleExport = () => {
    const data = {
      idea: idea,
      generatedAt: new Date().toISOString(),
    };
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
    const link = document.createElement('a');
    link.href = jsonString;
    const filename = idea.toLowerCase().replace(/[^\w\s]/gi, '').replace(/\s+/g, '-').substring(0, 50) || 'app-idea';
    link.download = `${filename}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card className="w-full overflow-hidden transition-all hover:shadow-xl animate-in fade-in-50 slide-in-from-bottom-5 duration-500">
      <CardHeader className="flex flex-row items-start gap-4">
        <div className="p-3 bg-primary/10 rounded-full">
          <Lightbulb className="h-6 w-6 text-primary" />
        </div>
        <div>
          <CardTitle className="text-lg font-semibold leading-snug">{idea}</CardTitle>
          <CardDescription className="mt-1">A potential app concept powered by AI</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <h3 className="text-sm font-medium text-muted-foreground mb-3 px-1">Sample Mockups</h3>
        <MockupViewer />
      </CardContent>
      <CardFooter className="bg-muted/50 p-3 justify-end">
        <Button onClick={handleExport} variant="outline" size="sm">
          <Download className="mr-2 h-4 w-4" />
          Export Idea
        </Button>
      </CardFooter>
    </Card>
  );
}
