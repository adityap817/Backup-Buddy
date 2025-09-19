import { DatabaseZap } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="bg-primary rounded-lg p-2 flex items-center justify-center">
        <DatabaseZap className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold tracking-tight text-foreground">
        Backup Buddy
      </span>
    </div>
  );
}
