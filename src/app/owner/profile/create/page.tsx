'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { Upload } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const ownerProfileSchema = z.object({
  businessName: z.string().min(2, { message: 'Business name must be at least 2 characters.' }),
  businessType: z.string({ required_error: 'Please select a business type.' }),
  location: z.string().min(3, { message: 'Please enter a location.' }),
  contact: z.string().min(5, { message: 'Please enter a valid contact email or phone.' }),
  logo: z.any().optional(),
});

export default function CreateOwnerProfile() {
  const router = useRouter();
  const form = useForm<z.infer<typeof ownerProfileSchema>>({
    resolver: zodResolver(ownerProfileSchema),
    defaultValues: {
      businessName: '',
      location: '',
      contact: '',
    },
  });

  function onSubmit(values: z.infer<typeof ownerProfileSchema>) {
    console.log(values);
    // TODO: Handle form submission (e.g., API call to save data)
    router.push('/owner/dashboard');
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Set Up Your Business Profile</CardTitle>
          <CardDescription>
            Provide details about your business to attract the best talent and customers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="businessName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Business Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Innovatech Solutions" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                  control={form.control}
                  name="businessType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a business type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="tech-startup">Tech Startup</SelectItem>
                          <SelectItem value="retail-shop">Retail Shop</SelectItem>
                          <SelectItem value="service-provider">Service Provider</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input placeholder="City, State" {...field} />
                    </FormControl>
                     <FormDescription>
                      Where is your business located?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="contact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Info</FormLabel>
                    <FormControl>
                        <Input placeholder="contact@example.com or phone number" {...field} />
                    </FormControl>
                     <FormDescription>
                      How can applicants and customers reach you?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="logo"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Business Logo/Photo</FormLabel>
                        <FormControl>
                            <div className="flex items-center gap-4">
                                <Button type="button" variant="outline">
                                    <Upload className="mr-2 h-4 w-4" />
                                    Upload Logo
                                </Button>
                                <span className="text-sm text-muted-foreground">No file chosen</span>
                            </div>
                        </FormControl>
                         <FormDescription>
                           Upload your company logo or a relevant photo.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
                />
              <Button type="submit" className="w-full">Complete Profile</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
