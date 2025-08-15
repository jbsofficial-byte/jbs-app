'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import AppLogo from '@/components/app-logo';
import { Briefcase, Users, ShoppingCart, PlusCircle, User, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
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

export default function OwnerDashboard() {
  const [activeTab, setActiveTab] = React.useState('jobs');

  const renderContent = () => {
    switch (activeTab) {
      case 'jobs':
        return (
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
              <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                  <Briefcase className="h-12 w-12" />
                  <p>You haven't posted any jobs yet.</p>
                   <Button>
                        <PlusCircle className="w-4 h-4 mr-2" />
                        Post a Job
                    </Button>
              </div>
            </CardContent>
          </Card>
        );
      case 'applicants':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Job Applicants</CardTitle>
              <CardDescription>
                Review and manage applications for your job postings.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                  <Users className="h-12 w-12" />
                  <p>Applicants for your jobs will be listed here once you post a job.</p>
              </div>
            </CardContent>
          </Card>
        );
      case 'products':
        return (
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
              <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                  <ShoppingCart className="h-12 w-12" />
                  <p>You haven't added any products yet.</p>
                   <Button>
                        <PlusCircle className="w-4 h-4 mr-2" />
                        Add a Product
                    </Button>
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
                My Job Postings
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('applicants')} isActive={activeTab === 'applicants'}>
                <Users />
                Applicants
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('products')} isActive={activeTab === 'products'}>
                <ShoppingCart />
                My Products
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <User />
                Business Profile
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
            <h1 className="text-2xl font-semibold capitalize ml-4">{activeTab === 'jobs' ? 'My Job Postings' : activeTab === 'products' ? 'My Products' : 'Applicants'}</h1>
        </header>
        <main className="flex-1 p-4 sm:p-6">
            {renderContent()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
