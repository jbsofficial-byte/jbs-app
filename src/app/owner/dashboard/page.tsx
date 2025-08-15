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
    BarChart3,
    MoreVertical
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const JobListItem = ({ title, location, applicants, status }: { title: string; location: string; applicants: number; status: 'active' | 'expired' | 'draft' }) => (
    <Card>
        <CardContent className="p-4 flex items-center justify-between">
            <div className="grid gap-1">
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-muted-foreground">{location}</p>
                <p className="text-sm text-muted-foreground">{applicants} Applicants</p>
            </div>
            <div className="flex items-center gap-4">
                 <Badge variant={status === 'active' ? 'default' : 'secondary'}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
                <Button variant="outline" size="sm">View Applicants</Button>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem>Edit Job</DropdownMenuItem>
                        <DropdownMenuItem>Share Job</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-500">Delete Job</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </CardContent>
    </Card>
)

export default function OwnerDashboard() {
  const [activeTab, setActiveTab] = React.useState('jobs');

  const renderContent = () => {
    switch (activeTab) {
      case 'jobs':
        return (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Post and Manage Jobs</CardTitle>
                <CardDescription>
                  Think of this as your digital "Help Wanted" sign.
                </CardDescription>
              </div>
              <Button>
                <PlusCircle className="w-4 h-4 mr-2" />
                Post New Job
              </Button>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="all">
                    <TabsList>
                        <TabsTrigger value="all">All Jobs</TabsTrigger>
                        <TabsTrigger value="active">Active</TabsTrigger>
                        <TabsTrigger value="expired">Expired</TabsTrigger>
                        <TabsTrigger value="draft">Drafts</TabsTrigger>
                    </TabsList>
                    <TabsContent value="all" className="space-y-4 pt-4">
                        <JobListItem title="Cashier for Retail Shop" location="Mumbai, Maharashtra" applicants={15} status="active" />
                        <JobListItem title="Part-time Barista" location="Delhi, India" applicants={8} status="active" />
                        <JobListItem title="Marketing Intern" location="Remote" applicants={32} status="expired" />
                    </TabsContent>
                     <TabsContent value="active" className="space-y-4 pt-4">
                        <JobListItem title="Cashier for Retail Shop" location="Mumbai, Maharashtra" applicants={15} status="active" />
                        <JobListItem title="Part-time Barista" location="Delhi, India" applicants={8} status="active" />
                    </TabsContent>
                    <TabsContent value="expired" className="space-y-4 pt-4">
                        <JobListItem title="Marketing Intern" location="Remote" applicants={32} status="expired" />
                    </TabsContent>
                    <TabsContent value="draft" className="pt-4">
                       <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                            <Briefcase className="h-12 w-12" />
                            <p className="font-semibold">You have no draft jobs.</p>
                            <p>Start creating a new job, and you can save it as a draft to finish later.</p>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
          </Card>
        );
      case 'applicants':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Manage Applicants</CardTitle>
              <CardDescription>
                See who applied for your jobs and choose the best candidates.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                  <Users className="h-12 w-12" />
                  <p className="font-semibold">No applicants to show.</p>
                  <p>Once you post a job and students start applying, you'll see them listed here.</p>
                  <Button onClick={() => setActiveTab('jobs')}>
                        Post a Job to Get Started
                    </Button>
              </div>
            </CardContent>
          </Card>
        );
      case 'products':
        return (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Sell Your Products</CardTitle>
                <CardDescription>
                  This is your online shop. Add products and start selling to students.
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
                  <p className="font-semibold">You haven't added any products yet.</p>
                  <p>Click the button to add your first product and set up your online store.</p>
                   <Button>
                        <PlusCircle className="w-4 h-4 mr-2" />
                        Add Your First Product
                    </Button>
              </div>
            </CardContent>
          </Card>
        );
        case 'order-management':
            return (
              <Card>
                <CardHeader>
                  <CardTitle>Track and Manage Orders</CardTitle>
                  <CardDescription>
                    Monitor what customers have bought from you and manage fulfillment.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                      <Package className="h-12 w-12" />
                      <p className="font-semibold">No orders yet.</p>
                      <p>When a customer places an order, it will appear here for you to manage.</p>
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
                    This is your control center. Track sales, views, and performance.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-8 text-center text-muted-foreground bg-muted rounded-lg flex flex-col items-center gap-4">
                      <BarChart3 className="h-12 w-12" />
                      <p className="font-semibold">Your analytics dashboard is being prepared.</p>
                      <p>Once you start getting activity on your jobs and products, you'll see your performance metrics here.</p>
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
        case 'jobs': return 'Post Jobs';
        case 'internships': return 'Internship Management';
        case 'products': return 'Sell Products';
        case 'buy-products': return 'Buy Products';
        case 'my-orders': return 'My Orders';
        case 'order-management': return 'Track Orders';
        case 'analytics': return 'Analytics';
        case 'ai-assistant': return 'AI Assistant';
        case 'messages': return 'Messages';
        case 'notifications': return 'Notifications';
        case 'applicants': return 'Manage Applicants';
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
                Product Managing
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('buy-products')} isActive={activeTab === 'buy-products'}>
                    <ShoppingCart />
                    Buy Products
                </SidebarMenuButton>
              </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('order-management')} isActive={activeTab === 'order-management'}>
                <Package />
                Order Management
              </SidebarMenuButton>
            </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('my-orders')} isActive={activeTab === 'my-orders'}>
                    <Package />
                    My Orders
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
