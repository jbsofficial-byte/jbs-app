'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { User, Building, ArrowRight } from 'lucide-react';
import AppLogo from '@/components/app-logo';

export default function RoleSelectionPage() {
  const router = useRouter();

  const handleRoleSelection = (role: 'student' | 'owner') => {
    router.push(`/auth?role=${role}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <div className="absolute top-8">
        <AppLogo />
      </div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Choose Your Role</h1>
        <p className="text-muted-foreground mt-2">How will you be using the JBS platform today?</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Card
          className="cursor-pointer hover:shadow-lg hover:border-primary transition-all duration-300"
          onClick={() => handleRoleSelection('student')}
        >
          <CardHeader className="items-center text-center">
            <div className="p-4 bg-primary/10 rounded-full inline-block mb-4">
              <User className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-2xl">Student / Job Seeker</CardTitle>
            <CardDescription>I'm looking for jobs, internships, and products.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button variant="outline">
              Select Role <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
        <Card
          className="cursor-pointer hover:shadow-lg hover:border-primary transition-all duration-300"
          onClick={() => handleRoleSelection('owner')}
        >
          <CardHeader className="items-center text-center">
            <div className="p-4 bg-primary/10 rounded-full inline-block mb-4">
              <Building className="h-12 w-12 text-primary" />
            </div>
            <CardTitle className="text-2xl">Business Owner</CardTitle>
            <CardDescription>I want to post jobs, manage applicants, and sell products.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button variant="outline">
              Select Role <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
