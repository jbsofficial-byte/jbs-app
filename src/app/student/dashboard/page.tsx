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
    ShoppingCart, 
    FileText, 
    Search, 
    User, 
    Settings, 
    LogOut,
    GraduationCap,
    Package,
    Bookmark,
    Sparkles,
    MessageSquare,
    Bell
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Input placeholder="Search by keyword..." className="md:col-span-1" />
                <Select>
                    <SelectTrigger><SelectValue placeholder="Filter by Salary" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="0-15k">₹0-15K</SelectItem>
                        <SelectItem value="15k-20k">₹15K-20K</SelectItem>
                        <SelectItem value="20k+">₹20K+</SelectItem>
                    </SelectContent>
                </Select>
                 <Select>
                    <SelectTrigger><SelectValue placeholder="Filter by Job Type" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="full-time">Full-time</SelectItem>
                        <SelectItem value="part-time">Part-time</SelectItem>
                        <SelectItem value="remote">Remote</SelectItem>
                    </SelectContent>
                </Select>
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
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Input placeholder="Search internships..." className="md:col-span-2" />
                     <Select>
                        <SelectTrigger><SelectValue placeholder="Filter by Stipend" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="0-8k">₹0-8K</SelectItem>
                            <SelectItem value="8k-12k">₹8K-12K</SelectItem>
                            <SelectItem value="12k+">₹12K+</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button>Search</Button>
                </div>
                <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                    <GraduationCap className="h-12 w-12" />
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
                 <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Input placeholder="Search products..." className="md:col-span-2" />
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Filter by Category" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="electronics">Electronics</SelectItem>
                            <SelectItem value="books">Books</SelectItem>
                            <SelectItem value="stationery">Stationery</SelectItem>
                        </SelectContent>
                    </Select>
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
        case 'jobs': return 'Jobs';
        case 'internships': return 'Internships';
        case 'products': return 'Products';
        case 'my-orders': return 'My Orders';
        case 'saved-items': return 'Saved Items';
        case 'ai-assistant': return 'AI Assistant';
        case 'messages': return 'Messages';
        case 'notifications': return 'Notifications';
        case 'my-applications': return 'My Applications';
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
                  Jobs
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
                  Products
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('my-orders')} isActive={activeTab === 'my-orders'}>
                  <Package />
                  My Orders
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('my-applications')} isActive={activeTab === 'my-applications'}>
                  <FileText />
                  My Applications
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('saved-items')} isActive={activeTab === 'saved-items'}>
                  <Bookmark />
                  Saved Items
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
                 <h1 className="text-2xl font-semibold capitalize ml-4">{getPageTitle()}</h1>
            </header>
            <main className="flex-1 p-4 sm:p-6">
                {renderContent()}
            </main>
        </SidebarInset>
     </SidebarProvider>
  );
}
