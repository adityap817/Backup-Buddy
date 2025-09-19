import { sampleLogs } from '@/lib/placeholder-data';
import {
  CheckCircle2,
  XCircle,
  Info,
  AlertTriangle,
  FileClock,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ScrollArea } from '@/components/ui/scroll-area';

const logIcons = {
  success: <CheckCircle2 className="h-4 w-4 text-green-500" />,
  error: <XCircle className="h-4 w-4 text-red-500" />,
  info: <Info className="h-4 w-4 text-blue-500" />,
  warning: <AlertTriangle className="h-4 w-4 text-yellow-500" />,
};

export function ActivityLog() {
  return (
    <ScrollArea className="h-96">
      <div className="space-y-6 pr-4">
        {sampleLogs.map((log) => (
          <div key={log.id} className="flex items-start gap-4">
            <div className="mt-1">{logIcons[log.type]}</div>
            <div className="flex-1">
              <p className="text-sm text-foreground">{log.message}</p>
              <p className="text-xs text-muted-foreground">
                {formatDistanceToNow(log.timestamp, { addSuffix: true })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
