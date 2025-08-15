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
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { Upload } from 'lucide-react';

const studentProfileSchema = z.object({
  fullName: z.string().min(2, { message: 'Full name must be at least 2 characters.' }),
  education: z.string().min(3, { message: 'Please enter your educational background.' }),
  skills: z.string().min(2, { message: 'Please list at least one skill.' }),
  experience: z.string().optional(),
  profilePhoto: z.any().optional(),
});

export default function CreateStudentProfile() {
  const router = useRouter();
  const form = useForm<z.infer<typeof studentProfileSchema>>({
    resolver: zodResolver(studentProfileSchema),
    defaultValues: {
      fullName: '',
      education: '',
      skills: '',
      experience: '',
    },
  });

  function onSubmit(values: z.infer<typeof studentProfileSchema>) {
    console.log(values);
    // TODO: Handle form submission (e.g., API call to save data)
    router.push('/student/dashboard');
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Create Your Student Profile</CardTitle>
          <CardDescription>
            Tell us more about yourself to get started. This will help us match you with the right opportunities.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="education"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Education</FormLabel>
                    <FormControl>
                      <Input placeholder="B.Sc. in Computer Science, Example University" {...field} />
                    </FormControl>
                    <FormDescription>
                      Your degree, major, and university.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skills</FormLabel>
                    <FormControl>
                      <Input placeholder="React, Node.js, Python, Project Management" {...field} />
                    </FormControl>
                    <FormDescription>
                      Comma-separated list of your top skills.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Experience (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your past work experience, projects, or internships."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="profilePhoto"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Profile Photo</FormLabel>
                        <FormControl>
                             <div className="flex items-center gap-4">
                                <Button type="button" variant="outline">
                                    <Upload className="mr-2 h-4 w-4" />
                                    Upload Photo
                                </Button>
                                <span className="text-sm text-muted-foreground">No file chosen</span>
                            </div>
                        </FormControl>
                         <FormDescription>
                           A professional headshot is recommended.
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
