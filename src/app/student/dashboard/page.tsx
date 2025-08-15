'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import AppLogo from '@/components/app-logo';
import { Briefcase, ShoppingCart, FileText, Search, User, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import React from 'react';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = React.useState('jobs');

  const renderContent = () => {
    switch (activeTab) {
      case 'jobs':
        return (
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
              <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                  <Briefcase className="h-12 w-12" />
                  <p>No job listings found. Check back later for new opportunities!</p>
              </div>
            </CardContent>
          </Card>
        );
      case 'internships':
        return (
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
              <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                <Search className="h-12 w-12" />
                <p>No internships available right now. New positions are added frequently!</p>
              </div>
            </CardContent>
          </Card>
        );
      case 'products':
        return (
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
              <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                <ShoppingCart className="h-12 w-12" />
                <p>The marketplace is currently empty. Explore products from our business partners soon!</p>
              </div>
            </CardContent>
          </Card>
        );
      case 'applications':
        return (
          <Card>
            <CardHeader>
              <CardTitle>My Applications</CardTitle>
              <CardDescription>
                Track the status of your job and internship applications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                <FileText className="h-12 w-12" />
                <p>You haven't applied to any jobs yet. Start your search to see your applications here.</p>
              </div>
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };

  return (
     <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
             <AppLogo />
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('jobs')} isActive={activeTab === 'jobs'}>
                  <Briefcase />
                  Jobs
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('internships')} isActive={activeTab === 'internships'}>
                  <Search />
                  Internships
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('products')} isActive={activeTab === 'products'}>
                  <ShoppingCart />
                  Products
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('applications')} isActive={activeTab === 'applications'}>
                  <FileText />
                  My Applications
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
             <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton>
                        <User />
                        My Profile
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton>
                        <Settings />
                        Settings
                    </SidebarMenuButton>
                </SidebarMenuItem>
                 <SidebarMenuItem>
                    <SidebarMenuButton>
                        <LogOut />
                        Logout
                    </SidebarMenuButton>
                </SidebarMenuItem>
             </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
            <header className="sticky top-0 z-10 flex items-center h-16 px-4 border-b bg-background sm:px-6">
                 <SidebarTrigger className="sm:hidden" />
                 <h1 className="text-2xl font-semibold capitalize ml-4">{activeTab}</h1>
            </header>
            <main className="flex-1 p-4 sm:p-6">
                {renderContent()}
            </main>
        </SidebarInset>
     </SidebarProvider>
  );
}
