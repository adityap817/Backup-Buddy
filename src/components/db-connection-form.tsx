'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { testConnectionAction } from '@/app/actions';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { databaseOptions, sampleLogs } from '@/lib/placeholder-data';

const formSchema = z.object({
  databaseType: z.string().min(1, 'Please select a database type.'),
  host: z.string().min(1, 'Host is required.'),
  port: z.coerce.number().min(1, 'Port is required.'),
  username: z.string().min(1, 'Username is required.'),
  password: z.string().optional(),
  databaseName: z.string().min(1, 'Database name is required.'),
});

export function DbConnectionForm() {
  const { toast } = useToast();
  const [isTesting, setIsTesting] = useState(false);
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      databaseType: 'PostgreSQL',
      host: 'localhost',
      port: 5432,
      username: 'admin',
      password: '',
      databaseName: 'production_db',
    },
  });

  async function handleTestConnection(values: z.infer<typeof formSchema>) {
    setIsTesting(true);
    setAiSuggestion(null);

    const result = await testConnectionAction({
      databaseType: values.databaseType,
      connectionParameters: JSON.stringify(values),
    });

    setIsTesting(false);

    if (result.success) {
      toast({
        title: 'Success!',
        description: result.message,
      });
    } else {
      if (result.suggestions) {
        setAiSuggestion(result.suggestions);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.message,
        });
      }
    }
  }

  function handleBackup(values: z.infer<typeof formSchema>) {
    setIsBackingUp(true);
    toast({
      title: 'Backup In Progress',
      description: `Starting backup for "${values.databaseName}"...`,
    });
    setTimeout(() => {
      setIsBackingUp(false);
      toast({
        title: 'Backup Complete',
        description: `Backup for "${values.databaseName}" has been successfully created.`,
      });
    }, 3000);
  }

  return (
    <>
      <Form {...form}>
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="databaseType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Database Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a database type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {databaseOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="databaseName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Database Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., production_db" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="host"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Host</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., localhost or IP address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="port"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Port</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 5432" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Username</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., admin" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={form.handleSubmit(handleTestConnection)}
              disabled={isTesting || isBackingUp}
            >
              {isTesting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Test Connection
            </Button>
            <Button
              type="button"
              onClick={form.handleSubmit(handleBackup)}
              disabled={isTesting || isBackingUp}
            >
              {isBackingUp && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Start Backup
            </Button>
          </div>
        </form>
      </Form>
      <AlertDialog open={!!aiSuggestion} onOpenChange={() => setAiSuggestion(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Connection Error</AlertDialogTitle>
            <AlertDialogDescription>
              We couldn't connect to the database. Here are some AI-powered suggestions to help you fix the problem:
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="max-h-60 overflow-y-auto rounded-md border bg-secondary p-4 text-sm">
            {aiSuggestion}
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setAiSuggestion(null)}>
              Got it
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
