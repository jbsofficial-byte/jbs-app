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
              <CardTitle>Find Your Next Job</CardTitle>
              <CardDescription>
                Browse and apply for jobs that match your skills. It's like a newspaper's job section, but on your phone.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Input placeholder="Search by keyword (e.g. 'Marketing')" className="md:col-span-1" />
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
                <Button><Search className="mr-2 h-4 w-4" />Find Jobs</Button>
              </div>
              <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                  <Briefcase className="h-12 w-12" />
                  <p className="font-semibold">No job listings found yet.</p>
                  <p className="max-w-md mx-auto">New opportunities are added daily by business owners. Check back soon or try adjusting your search filters!</p>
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
                Find internships to gain valuable experience and learn new skills.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Input placeholder="Search internships (e.g. 'Web Development')" className="md:col-span-2" />
                     <Select>
                        <SelectTrigger><SelectValue placeholder="Filter by Stipend" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="0-8k">₹0-8K</SelectItem>
                            <SelectItem value="8k-12k">₹8K-12K</SelectItem>
                            <SelectItem value="12k+">₹12K+</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button><Search className="mr-2 h-4 w-4" />Find Internships</Button>
                </div>
                <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                    <GraduationCap className="h-12 w-12" />
                    <p className="font-semibold">No internships available right now.</p>
                    <p className="max-w-md mx-auto">New positions are added frequently. Broaden your search or check back tomorrow for new listings!</p>
                </div>
            </CardContent>
            </Card>
        );
    case 'products':
        return (
            <Card>
            <CardHeader>
                <CardTitle>Student Marketplace</CardTitle>
                <CardDescription>
                Like Amazon for students. Discover products sold by businesses on the platform.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <Input placeholder="Search products (e.g. 'Laptop')" className="md:col-span-2" />
                    <Select>
                        <SelectTrigger><SelectValue placeholder="Filter by Category" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="electronics">Electronics</SelectItem>
                            <SelectItem value="books">Books</SelectItem>
                            <SelectItem value="stationery">Stationery</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button><Search className="mr-2 h-4 w-4" />Find Products</Button>
                </div>
                <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                <ShoppingCart className="h-12 w-12" />
                <p className="font-semibold">The marketplace is currently empty.</p>
                <p className="max-w-md mx-auto">Our business partners are busy adding items like electronics, books, and study materials. Explore products soon!</p>
                </div>
            </CardContent>
            </Card>
        );
    case 'my-applications':
        return (
            <Card>
            <CardHeader>
                <CardTitle>My Applications</CardTitle>
                <CardDescription>
                Track the status of your job and internship applications here.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                <FileText className="h-12 w-12" />
                <p className="font-semibold">You haven't applied to any jobs yet.</p>
                <p>Start your search in the 'Jobs' or 'Internships' section. Once you apply, you can track the status here.</p>
                <Button onClick={() => setActiveTab('jobs')}>
                    Find Jobs Now
                </Button>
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
        case 'jobs': return 'Find Jobs';
        case 'internships': return 'Find Internships';
        case 'products': return 'Buy Products';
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
                  <Search />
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
