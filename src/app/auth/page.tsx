'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLogo from '@/components/app-logo';
import { User, Building } from 'lucide-react';
import React, { useState } from 'react';

function GoogleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width="24px"
      height="24px"
      {...props}
    >
      <path
        fill="#FFC107"
        d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
      />
      <path
        fill="#FF3D00"
        d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
      />
      <path
        fill="#4CAF50"
        d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
      />
      <path
        fill="#1976D2"
        d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C39.902,35.61,44,30.456,44,24C44,22.659,43.862,21.35,43.611,20.083z"
      />
    </svg>
  );
}

export default function AuthPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = searchParams.get('role');
  const [activeTab, setActiveTab] = useState('signup');

  const handleAuthAction = () => {
    if (role === 'student') {
      router.push('/student/profile/create');
    } else {
      router.push('/owner/profile/create');
    }
  };
  
  const roleInfo = {
    student: {
      icon: <User className="h-6 w-6 text-primary" />,
      title: 'Student Account',
      description: "Access job listings, internships, and exclusive products.",
    },
    owner: {
      icon: <Building className="h-6 w-6 text-primary" />,
      title: 'Business Account',
      description: 'Post jobs, manage applicants, and sell your products.',
    },
  };

  const selectedRole = role === 'student' || role === 'owner' ? roleInfo[role] : null;


  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <div className="absolute top-8">
        <AppLogo />
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full max-w-md">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Login</TabsTrigger>
          <TabsTrigger value="signup">Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Card>
            <CardHeader className="text-center">
              {selectedRole && (
                <div className="flex flex-col items-center gap-2 mb-2">
                   {selectedRole.icon}
                   <CardTitle>{selectedRole.title}</CardTitle>
                   <CardDescription>{selectedRole.description}</CardDescription>
                </div>
              )}
               <CardTitle>Welcome Back</CardTitle>
              <CardDescription>
                Sign in to continue to your dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="m@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" />
              </div>
              <Button onClick={handleAuthAction} className="w-full">
                Login
              </Button>
               <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <GoogleIcon className="mr-2" />
                Login with Google
              </Button>
               <div className="mt-4 text-center text-sm">
                Don&apos;t have an account?{' '}
                 <button className="underline" onClick={() => setActiveTab('signup')}>
                    Sign up
                  </button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="signup">
          <Card>
            <CardHeader className="text-center">
              {selectedRole && (
                <div className="flex flex-col items-center gap-2 mb-2">
                   {selectedRole.icon}
                   <CardTitle>{selectedRole.title}</CardTitle>
                   <CardDescription>{selectedRole.description}</CardDescription>
                </div>
              )}
              <CardTitle>Create an Account</CardTitle>
              <CardDescription>
                Join the platform to get started.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email-signup">Email</Label>
                <Input id="email-signup" type="email" placeholder="m@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-signup">Password</Label>
                <Input id="password-signup" type="password" />
              </div>
              <Button onClick={handleAuthAction} className="w-full">
                Create Account
              </Button>
              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or sign up with
                  </span>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                 <GoogleIcon className="mr-2" />
                Sign Up with Google
              </Button>
               <div className="mt-4 text-center text-sm">
                Already have an account?{' '}
                <button className="underline" onClick={() => setActiveTab('login')}>
                    Log in
                  </button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
