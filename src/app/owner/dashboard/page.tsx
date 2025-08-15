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
import { Briefcase, Users, ShoppingCart, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OwnerDashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 border-b bg-background sm:px-6">
        <AppLogo />
        <Button variant="outline" size="sm">My Business Profile</Button>
      </header>
       <main className="flex-1 p-4 sm:p-6">
        <Tabs defaultValue="jobs" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="jobs">
              <Briefcase className="w-4 h-4 mr-2" /> My Job Postings
            </TabsTrigger>
            <TabsTrigger value="applicants">
              <Users className="w-4 h-4 mr-2" /> Applicants
            </TabsTrigger>
            <TabsTrigger value="products">
              <ShoppingCart className="w-4 h-4 mr-2" /> My Products
            </TabsTrigger>
          </TabsList>

          <TabsContent value="jobs">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>Your Job Postings</CardTitle>
                    <CardDescription>
                    Manage your active and past job listings.
                    </CardDescription>
                </div>
                <Button>
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Post New Job
                </Button>
              </CardHeader>
              <CardContent>
                <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg">
                    <p>Your posted jobs will appear here.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applicants">
             <Card>
              <CardHeader>
                <CardTitle>Job Applicants</CardTitle>
                <CardDescription>
                  Review and manage applications for your job postings.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg">
                    <p>Applicants for your jobs will be listed here.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="products">
             <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                 <div>
                    <CardTitle>Your Products</CardTitle>
                    <CardDescription>
                        Manage your product inventory and sales.
                    </CardDescription>
                 </div>
                 <Button>
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Add New Product
                </Button>
              </CardHeader>
              <CardContent>
                <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg">
                    <p>Your products for sale will appear here.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </main>
    </div>
  );
}
