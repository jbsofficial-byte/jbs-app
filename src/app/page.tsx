'use client';

import { Button } from '@/components/ui/button';
import AppLogo from '@/components/app-logo';
import { useRouter } from 'next/navigation';
import { Briefcase, ShoppingCart, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="p-4 flex justify-between items-center">
        <AppLogo />
        <Button variant="ghost" onClick={() => router.push('/auth')}>
          Login
        </Button>
      </header>
      <main className="flex-1 flex flex-col items-center justify-center text-center p-4">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground tracking-tighter">
          Find jobs. Post jobs. Sell products.
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl">
          All in one platform. Whether you're a student looking for your next opportunity or a business owner ready to grow, we've got you covered.
        </p>
        <Button size="lg" className="mt-8" onClick={() => router.push('/role')}>
          Get Started <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </main>
      <section className="w-full max-w-4xl mx-auto p-4 md:p-8">
         <div className="grid md:grid-cols-2 gap-8">
            <Card className="flex flex-col items-center text-center p-8">
              <CardContent>
                <div className="p-4 bg-primary/10 rounded-full inline-block mb-4">
                   <Briefcase className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">For Job Seekers</h2>
                <p className="mt-2 text-muted-foreground">Find the right part time job or internship in minutes.</p>
              </CardContent>
            </Card>
            <Card className="flex flex-col items-center text-center p-8">
              <CardContent>
                <div className="p-4 bg-primary/10 rounded-full inline-block mb-4">
                  <ShoppingCart className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">For Businesses</h2>
                <p className="mt-2 text-muted-foreground">Sell your products & hire workers directly — no middlemen.</p>
              </CardContent>
            </Card>
         </div>
      </section>
      <footer className="text-center p-6 text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} JBS Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
