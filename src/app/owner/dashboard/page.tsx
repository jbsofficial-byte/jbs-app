'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import AppLogo from '@/components/app-logo';
import { 
    Briefcase, 
    Users, 
    ShoppingCart, 
    PlusCircle, 
    User, 
    Settings, 
    LogOut,
    GraduationCap,
    Package,
    Sparkles,
    MessageSquare,
    Bell,
    BarChart3
} from 'lucide-react';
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
        case 'order-management':
            return (
              <Card>
                <CardHeader>
                  <CardTitle>Order Management</CardTitle>
                  <CardDescription>
                    Manage customer orders and fulfillment.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                      <Package className="h-12 w-12" />
                      <p>New customer orders will appear here.</p>
                  </div>
                </CardContent>
              </Card>
            );
        case 'analytics':
             return (
              <Card>
                <CardHeader>
                  <CardTitle>Business Analytics</CardTitle>
                  <CardDescription>
                    Track sales, views, and performance.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                      <BarChart3 className="h-12 w-12" />
                      <p>Your business analytics dashboard is being prepared.</p>
                  </div>
                </CardContent>
              </Card>
            );
      default:
        return (
            <Card>
                <CardHeader>
                    <CardTitle className="capitalize">{activeTab.replace('-', ' ')}</CardTitle>
                    <CardDescription>This feature is coming soon. Stay tuned!</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg">
                        <p>Content for {activeTab} will be available here.</p>
                    </div>
                </CardContent>
            </Card>
        );
    }
  };

  const getPageTitle = () => {
    switch (activeTab) {
        case 'jobs': return 'My Jobs';
        case 'internships': return 'Internship Management';
        case 'products': return 'My Products';
        case 'buy-products': return 'Buy Products';
        case 'my-orders': return 'My Orders';
        case 'order-management': return 'Order Management';
        case 'analytics': return 'Analytics';
        case 'ai-assistant': return 'AI Assistant';
        case 'messages': return 'Messages';
        case 'notifications': return 'Notifications';
        case 'applicants': return 'Applicants';
        default: return 'Dashboard';
    }
  }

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
              <SidebarMenuButton onClick={() => setActiveTab('internships')} isActive={activeTab === 'internships'}>
                <GraduationCap />
                Internships
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('products')} isActive={activeTab === 'products'}>
                <ShoppingCart />
                My Products
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('order-management')} isActive={activeTab === 'order-management'}>
                <Package />
                Order Management
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('analytics')} isActive={activeTab === 'analytics'}>
                <BarChart3 />
                Analytics
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('ai-assistant')} isActive={activeTab === 'ai-assistant'}>
                  <Sparkles />
                  AI Assistant
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('messages')} isActive={activeTab === 'messages'}>
                  <MessageSquare />
                  Messages
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('notifications')} isActive={activeTab === 'notifications'}>
                  <Bell />
                  Notifications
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
            <h1 className="text-2xl font-semibold capitalize ml-4">{getPageTitle()}</h1>
        </header>
        <main className="flex-1 p-4 sm:p-6">
            {renderContent()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
