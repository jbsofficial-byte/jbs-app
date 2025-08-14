'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export function MockupViewer() {
  const mockups = [
    { src: 'https://placehold.co/400x800.png', alt: 'App wireframe', hint: 'app wireframe' },
    { src: 'https://placehold.co/400x800.png', alt: 'Onboarding screen', hint: 'onboarding screen' },
    { src: 'https://placehold.co/400x800.png', alt: 'Dashboard UI', hint: 'dashboard ui' },
    { src: 'https://placehold.co/400x800.png', alt: 'User profile page', hint: 'user profile' },
  ];

  return (
    <Carousel
      opts={{
        align: 'start',
      }}
      className="w-full"
    >
      <CarouselContent>
        {mockups.map((mockup, index) => (
          <CarouselItem key={index} className="sm:basis-1/2 md:basis-1/3">
            <div className="p-1">
              <Card className="overflow-hidden rounded-lg">
                <CardContent className="flex aspect-[9/16] items-center justify-center p-0">
                   <Image
                      src={mockup.src}
                      alt={mockup.alt}
                      width={400}
                      height={800}
                      className="object-cover w-full h-full"
                      data-ai-hint={mockup.hint}
                    />
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden sm:flex" />
      <CarouselNext className="hidden sm:flex" />
    </Carousel>
  );
}
