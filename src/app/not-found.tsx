import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Frown } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-center p-4">
      <Frown className="w-24 h-24 text-primary" />
      <h1 className="mt-8 text-4xl md:text-6xl font-bold text-foreground">
        404 - Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-lg text-muted-foreground">
        Oops! The page you're looking for seems to have been misplaced. Let's get you back on track.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Go to Homepage</Link>
      </Button>
    </div>
  );
}
