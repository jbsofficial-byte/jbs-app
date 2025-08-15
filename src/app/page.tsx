'use client';

import { useEffect, useState } from 'react';
import AppLogo from '@/components/app-logo';
import { useRouter } from 'next/navigation';

export default function SplashPage() {
  const router = useRouter();
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Show the splash screen content after a short delay to allow for rendering
    setShow(true);
    
    const timer = setTimeout(() => {
      router.push('/onboarding');
    }, 2000); // 2 seconds

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen bg-background transition-opacity duration-500 ${show ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="flex flex-col items-center justify-center text-center">
        <AppLogo />
        <p className="mt-4 text-lg text-muted-foreground">
          Find jobs. Post jobs. Sell products. All in one.
        </p>
      </div>
    </div>
  );
}
