import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function IdeaCardSkeleton() {
  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-start gap-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2 flex-1 pt-1">
          <Skeleton className="h-5 w-4/5" />
          <Skeleton className="h-4 w-2/5" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-4 w-1/4" />
        <div className="flex -ml-2 -mr-2 sm:ml-0 sm:mr-0">
          <div className="p-1 w-1/2 sm:w-1/3"><Skeleton className="h-48 w-full rounded-lg" /></div>
          <div className="p-1 w-1/2 sm:w-1/3"><Skeleton className="h-48 w-full rounded-lg" /></div>
          <div className="p-1 hidden sm:block sm:w-1/3"><Skeleton className="h-48 w-full rounded-lg" /></div>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/50 p-3 justify-end">
        <Skeleton className="h-8 w-28 rounded-md" />
      </CardFooter>
    </Card>
  );
}
