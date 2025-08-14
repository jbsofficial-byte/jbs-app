'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { getAppIdeas } from './actions';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import AppLogo from '@/components/app-logo';
import IdeaCard from '@/components/idea-card';
import { IdeaCardSkeleton } from '@/components/idea-card-skeleton';
import { Wand2, Zap } from 'lucide-react';

const formSchema = z.object({
  trendingTopic: z.string().min(3, {
    message: 'Topic must be at least 3 characters long.',
  }),
});

export default function Home() {
  const [appIdeas, setAppIdeas] = useState<string[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      trendingTopic: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setAppIdeas(null);

    try {
      const result = await getAppIdeas({ trendingTopic: values.trendingTopic });
      if (result.appIdeas && result.appIdeas.length > 0) {
        setAppIdeas(result.appIdeas);
      } else {
        setError('No ideas generated. Try a different topic.');
      }
    } catch (err) {
      console.error(err);
      setError('An unexpected error occurred. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-3xl">
        <header className="text-center mb-8 md:mb-12">
          <div className="inline-block mb-4">
            <AppLogo />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">AppStart</h1>
          <p className="mt-3 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto">
            Fuel your next project. Generate innovative app ideas from any trending topic.
          </p>
        </header>

        <div className="w-full bg-card p-6 rounded-xl shadow-lg border">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="trendingTopic"
                render={({ field }) => (
                  <FormItem>
                    <div className="relative">
                      <Wand2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input
                        placeholder="e.g., Sustainable Living, AI in Education, Remote Work Tools..."
                        className="pl-10 h-12 text-base"
                        {...field}
                        aria-label="Trending Topic"
                      />
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full h-12 text-lg" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Zap className="mr-2 h-5 w-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-5 w-5" />
                    Generate Ideas
                  </>
                )}
              </Button>
            </form>
          </Form>
        </div>

        <div className="mt-8 md:mt-12">
          {isLoading && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-center text-primary">Conjuring up some magic...</h2>
              {[...Array(3)].map((_, i) => (
                <IdeaCardSkeleton key={i} />
              ))}
            </div>
          )}
          {error && (
            <div className="text-center p-4 bg-destructive/10 text-destructive rounded-lg">
              <p>{error}</p>
            </div>
          )}
          {appIdeas && (
            <div className="space-y-6">
               <h2 className="text-2xl font-bold text-center text-primary">Your Next Big Idea Awaits</h2>
              {appIdeas.map((idea, index) => (
                <IdeaCard key={index} idea={idea} />
              ))}
            </div>
          )}
           {!isLoading && !error && !appIdeas && (
             <div className="text-center py-10 px-4 border-2 border-dashed rounded-lg">
                <Wand2 className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-medium text-foreground">Your future app ideas will appear here</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Just enter a topic above and let our AI work its magic!
                </p>
             </div>
           )}
        </div>
        
        <footer className="text-center mt-12 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AppStart. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
