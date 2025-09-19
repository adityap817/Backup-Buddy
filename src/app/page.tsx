import { DbConnectionForm } from '@/components/db-connection-form';
import { BackupsList } from '@/components/backups-list';
import { ActivityLog } from '@/components/activity-log';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Info } from 'lucide-react';
import { promises as fs } from 'fs';
import path from 'path';
import ReactMarkdown from 'react-markdown';
import { Badge } from '@/components/ui/badge';

async function getReadmeContent() {
  const readmePath = path.join(process.cwd(), 'README.md');
  const readmeContent = await fs.readFile(readmePath, 'utf-8');
  return readmeContent;
}

export default async function Home() {
  const readmeContent = await getReadmeContent();

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Logo />
          <Badge variant="secondary" className="hidden sm:flex">© 2025 Aditya Patil. All Rights Reserved.

</Badge>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">
              <Info className="mr-2 h-4 w-4" /> About this App
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-xl">
            <SheetHeader>
              <SheetTitle>About Backup Buddy</SheetTitle>
              <SheetDescription>
                Everything you need to know about the project.
              </SheetDescription>
            </SheetHeader>
            <ScrollArea className="h-[calc(100%-4rem)]">
              <div className="prose prose-sm dark:prose-invert p-4 max-w-none">
                <ReactMarkdown>{readmeContent}</ReactMarkdown>
              </div>
            </ScrollArea>
          </SheetContent>
        </Sheet>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Database Connection</CardTitle>
            </CardHeader>
            <CardContent>
              <DbConnectionForm />
            </CardContent>
          </Card>
          <Card className="lg:row-start-1 lg:col-start-3">
            <CardHeader>
              <CardTitle>Activity Log</CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityLog />
            </CardContent>
          </Card>
        </div>
        <div>
          <BackupsList />
        </div>
      </main>
    </div>
  );
}
