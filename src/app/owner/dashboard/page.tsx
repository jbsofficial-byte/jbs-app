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
    MoreVertical,
    FileText,
    Bookmark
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const JobListItem = ({ title, location, applicants, status }: { title: string; location: string; applicants: number; status: 'active' | 'expired' | 'draft' }) => (
    <Card>
        <CardContent className="p-4 flex items-center justify-between">
            <div className="grid gap-1">
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-muted-foreground">{location}</p>
                <p className="text-sm text-muted-foreground">{applicants} Applicants</p>
            </div>
            <div className="flex items-center gap-2">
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
);

const postJobSchema = z.object({
    title: z.string().min(1, "Job title is required."),
    location: z.string().min(1, "Location is required."),
    salary: z.string().min(1, "Salary is required."),
    jobType: z.enum(["full-time", "part-time", "remote"]),
    description: z.string().min(10, "Description must be at least 10 characters."),
    requirements: z.string().min(10, "Requirements must be at least 10 characters."),
});

function PostJobDialog({ onJobPosted }: { onJobPosted: () => void }) {
    const [isOpen, setIsOpen] = React.useState(false);
    const { toast } = useToast();
    const form = useForm<z.infer<typeof postJobSchema>>({
        resolver: zodResolver(postJobSchema),
        defaultValues: {
            title: "",
            location: "",
            salary: "",
            description: "",
            requirements: "",
        },
    });

    const onSubmit = (values: z.infer<typeof postJobSchema>) => {
        console.log(values);
        // Here you would typically send the data to your backend/API
        toast({
            title: "Success!",
            description: "Your job has been posted successfully.",
        });
        onJobPosted();
        form.reset();
        setIsOpen(false);
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Post New Job
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle>Post a New Job</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to publish a new job listing.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Job Title</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g. Retail Sales Associate" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                           <FormField
                                control={form.control}
                                name="location"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Location</FormLabel>
                                        <FormControl>
                                            <Input placeholder="e.g. Mumbai, Maharashtra" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="salary"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Salary / Stipend</FormLabel>
                                        <FormControl>
                                            <Input placeholder="e.g. ₹15,000 / month" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="jobType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Job Type</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a job type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="full-time">Full-time</SelectItem>
                                            <SelectItem value="part-time">Part-time</SelectItem>
                                            <SelectItem value="remote">Remote</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Job Description</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Describe the main responsibilities of the job." className="resize-none" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="requirements"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Requirements</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="List the skills, experience, and qualifications required." className="resize-none" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button type="button" variant="secondary">Cancel</Button>
                            </DialogClose>
                            <Button type="submit">Post Job</Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}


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
                  Think of this as your digital "Help Wanted" sign. Post jobs and see who applies.
                </CardDescription>
              </div>
              <PostJobDialog onJobPosted={() => console.log("Job posted!")} />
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
                       <div className="p-8 text-center text-muted-foreground bg-muted/50 rounded-lg flex flex-col items-center gap-4 border border-dashed">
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
              <div className="p-8 text-center text-muted-foreground bg-muted/50 rounded-lg flex flex-col items-center gap-4 border border-dashed">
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
              <div className="p-8 text-center text-muted-foreground bg-muted/50 rounded-lg flex flex-col items-center gap-4 border border-dashed">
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
                  <div className="p-8 text-center text-muted-foreground bg-muted/50 rounded-lg flex flex-col items-center gap-4 border border-dashed">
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
                  <div className="p-8 text-center text-muted-foreground bg-muted/50 rounded-lg flex flex-col items-center gap-4 border border-dashed">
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
                    <CardTitle className="capitalize">{activeTab.replace(/-/g, ' ')}</CardTitle>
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
    const titleMap: { [key: string]: string } = {
        'jobs': 'Jobs',
        'internships': 'Internship Management',
        'products': 'Product Managing',
        'buy-products': 'Buy Products',
        'my-orders': 'My Orders',
        'order-management': 'Order Management',
        'analytics': 'Analytics',
        'ai-assistant': 'AI Assistant',
        'messages': 'Messages',
        'notifications': 'Notifications',
        'applicants': 'Applicants',
        'profile': 'Business Profile',
        'settings': 'Settings'
    };
    return titleMap[activeTab] || 'Dashboard';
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
              <SidebarMenuButton onClick={() => setActiveTab('jobs')} isActive={activeTab === 'jobs'} tooltip="Jobs">
                <Briefcase />
                Jobs
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('internships')} isActive={activeTab === 'internships'} tooltip="Internships">
                <GraduationCap />
                Internships
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('applicants')} isActive={activeTab === 'applicants'} tooltip="Applicants">
                <Users />
                Applicants
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('products')} isActive={activeTab === 'products'} tooltip="Product Managing">
                <ShoppingCart />
                Product Managing
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('buy-products')} isActive={activeTab === 'buy-products'} tooltip="Buy Products">
                    <ShoppingCart />
                    Buy Products
                </SidebarMenuButton>
              </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('order-management')} isActive={activeTab === 'order-management'} tooltip="Order Management">
                <Package />
                Order Management
              </SidebarMenuButton>
            </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('my-orders')} isActive={activeTab === 'my-orders'} tooltip="My Orders">
                    <FileText />
                    My Orders
                </SidebarMenuButton>
              </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('analytics')} isActive={activeTab === 'analytics'} tooltip="Analytics">
                <BarChart3 />
                Analytics
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('ai-assistant')} isActive={activeTab === 'ai-assistant'} tooltip="AI Assistant">
                  <Sparkles />
                  AI Assistant
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('messages')} isActive={activeTab === 'messages'} tooltip="Messages">
                  <MessageSquare />
                  Messages
                </SidebarMenuButton>
              </SidebarMenuItem>
               <SidebarMenuItem>
                <SidebarMenuButton onClick={() => setActiveTab('notifications')} isActive={activeTab === 'notifications'} tooltip="Notifications">
                  <Bell />
                  Notifications
                </SidebarMenuButton>
              </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('profile')} isActive={activeTab === 'profile'}>
                <User />
                Business Profile
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={() => setActiveTab('settings')} isActive={activeTab === 'settings'}>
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
        <header className="sticky top-0 z-10 flex items-center h-16 px-4 border-b bg-background/80 backdrop-blur-sm sm:px-6">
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
