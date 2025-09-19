import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { sampleBackups } from '@/lib/placeholder-data';
import {
  Database,
  Download,
  History,
  HardDrive,
  CheckCircle2,
  XCircle,
  Loader,
} from 'lucide-react';
import { format } from 'date-fns';

const statusIcons = {
  Completed: <CheckCircle2 className="text-green-500" />,
  Failed: <XCircle className="text-red-500" />,
  'In Progress': <Loader className="animate-spin text-blue-500" />,
};

const dbIcons = {
  PostgreSQL: <Database className="text-blue-500" />,
  MongoDB: <Database className="text-green-500" />,
  MySQL: <Database className="text-orange-500" />,
  SQLite: <Database className="text-sky-500" />,
};

export function BackupsList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Backups</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[250px]">File Name</TableHead>
                <TableHead>Database</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleBackups.map((backup) => (
                <TableRow key={backup.id}>
                  <TableCell className="font-medium flex items-center gap-2">
                    <HardDrive className="h-4 w-4 text-muted-foreground" />
                    {backup.fileName}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {dbIcons[backup.databaseType]}
                      {backup.databaseType}
                    </div>
                  </TableCell>
                  <TableCell>{format(backup.date, 'MMM d, yyyy, h:mm a')}</TableCell>
                  <TableCell>{backup.size}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        backup.status === 'Completed'
                          ? 'default'
                          : backup.status === 'Failed'
                          ? 'destructive'
                          : 'secondary'
                      }
                      className={
                        backup.status === 'Completed'
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : ''
                      }
                    >
                      <div className="flex items-center gap-1">
                        {statusIcons[backup.status]}
                        {backup.status}
                      </div>
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" aria-label="Restore">
                      <History className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Download">
                      <Download className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
