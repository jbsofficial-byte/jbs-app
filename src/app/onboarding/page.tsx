'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Briefcase, ShoppingCart, ArrowRight } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();

  const slides = [
    {
      icon: <Briefcase className="h-16 w-16 text-primary" />,
      title: 'Find the right part time job or internship in minutes',
    },
    {
      icon: <ShoppingCart className="h-16 w-16 text-primary" />,
      title: 'Sell your products & hire workers directly — no middlemen',
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <div className="w-full max-w-md mx-auto">
        <Carousel className="w-full">
          <CarouselContent>
            {slides.map((slide, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="shadow-none border-none bg-transparent">
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center aspect-square">
                      <div className="p-4 bg-primary/10 rounded-full inline-block mb-8">
                        {slide.icon}
                      </div>
                      <p className="text-2xl font-semibold text-foreground max-w-xs">
                        {slide.title}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
      <Button size="lg" className="mt-8" onClick={() => router.push('/role')}>
        Get Started <ArrowRight className="ml-2 h-5 w-5" />
      </Button>
    </div>
  );
}
