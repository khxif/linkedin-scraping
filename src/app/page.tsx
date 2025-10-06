'use client';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { getReport } from '@/fetchers/queries';
import { useGenerateReportMutation } from '@/hooks/mutations';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery } from '@tanstack/react-query';
import 'highlight.js/styles/github.css'; // Optional syntax highlighting style
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Markdown from 'react-markdown';
import { z } from 'zod';

const formSchema = z.object({
  username: z.string().min(2).max(50),
});

export default function Home() {
  const [eventId, setEventId] = useState<string>('');

  const { data: reportData, isLoading } = useQuery({
    queryKey: ['report', eventId],
    queryFn: () => getReport(eventId),
    enabled: !!eventId,
    refetchInterval: eventId ? 2000 : false,
  });
  console.log(reportData?.output[0]?.content);

  const { mutateAsync, isPending } = useGenerateReportMutation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const data = await mutateAsync(values.username);
      console.log(data.data.eventId);
      setEventId(data.data.eventId);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="w-full p-4">
      <div className="max-w-4xl mx-auto py-10">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="username"
              disabled={isPending}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Linkedin</FormLabel>
                  <FormControl>
                    <Input placeholder="shadcn" {...field} />
                  </FormControl>
                  <FormDescription>Enter your Linkedin Username</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button disabled={isPending} className="w-full" type="submit">
              Submit
            </Button>
          </form>
        </Form>
      </div>

      {isLoading && <>Loading...</>}
      {!isLoading && reportData && (
        <div className="prose prose-lg max-w-full mx-auto break-words px-4 md:px-10">
          <Markdown
            components={{
              pre: ({ node, ...props }) => (
                <pre {...props} className="whitespace-pre-wrap break-words rounded p-4" />
              ),
              code: ({ node, ...props }) => (
                <code {...props} className="whitespace-pre-wrap break-words" />
              ),
            }}
          >
            {reportData?.output[0]?.content}
          </Markdown>
        </div>
      )}
    </div>
  );
}

