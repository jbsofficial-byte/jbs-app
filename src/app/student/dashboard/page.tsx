'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLogo from '@/components/app-logo';
import { Briefcase, ShoppingCart, FileText, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function StudentDashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 border-b bg-background sm:px-6">
        <AppLogo />
        <Button variant="outline" size="sm">My Profile</Button>
      </header>
      <main className="flex-1 p-4 sm:p-6">
        <Tabs defaultValue="jobs" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="jobs">
              <Briefcase className="w-4 h-4 mr-2" /> Jobs
            </TabsTrigger>
            <TabsTrigger value="internships">
              <Search className="w-4 h-4 mr-2" /> Internships
            </TabsTrigger>
            <TabsTrigger value="products">
              <ShoppingCart className="w-4 h-4 mr-2" /> Products
            </TabsTrigger>
            <TabsTrigger value="applications">
              <FileText className="w-4 h-4 mr-2" /> My Applications
            </TabsTrigger>
          </TabsList>

          <TabsContent value="jobs">
            <Card>
              <CardHeader>
                <CardTitle>Job Listings</CardTitle>
                <CardDescription>
                  Browse and apply for jobs that match your skills.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                    <Input placeholder="Search jobs..." className="flex-1" />
                    <Button>Search</Button>
                </div>
                <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg">
                    <p>Job listings will appear here.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="internships">
             <Card>
              <CardHeader>
                <CardTitle>Internship Opportunities</CardTitle>
                <CardDescription>
                  Find internships to gain valuable experience.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                    <Input placeholder="Search internships..." className="flex-1" />
                    <Button>Search</Button>
                </div>
                <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg">
                    <p>Internship listings will appear here.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products">
             <Card>
              <CardHeader>
                <CardTitle>Marketplace</CardTitle>
                <CardDescription>
                  Discover products sold by businesses on the platform.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="flex items-center gap-2">
                    <Input placeholder="Search products..." className="flex-1" />
                    <Button>Search</Button>
                </div>
                <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg">
                    <p>Products will appear here.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applications">
             <Card>
              <CardHeader>
                <CardTitle>My Applications</CardTitle>
                <CardDescription>
                  Track the status of your job and internship applications.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg">
                    <p>Your application history will appear here.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
