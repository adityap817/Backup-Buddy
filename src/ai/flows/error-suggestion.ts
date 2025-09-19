'use server';

/**
 * @fileOverview An AI agent that provides suggestions for fixing database connection errors.
 *
 * - suggestErrorFix - A function that suggests how to fix a database connection error.
 * - SuggestErrorFixInput - The input type for the suggestErrorFix function.
 * - SuggestErrorFixOutput - The return type for the suggestErrorFix function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestErrorFixInputSchema = z.object({
  databaseType: z.string().describe('The type of the database (e.g., MySQL, PostgreSQL, MongoDB, SQLite).'),
  errorMessage: z.string().describe('The error message received when trying to connect to the database.'),
  connectionParameters: z.string().describe('The connection parameters used to connect to the database (e.g., host, port, username, password, database name).'),
});
export type SuggestErrorFixInput = z.infer<typeof SuggestErrorFixInputSchema>;

const SuggestErrorFixOutputSchema = z.object({
  suggestions: z.string().describe('AI-generated suggestions on how to fix the database connection problem.'),
});
export type SuggestErrorFixOutput = z.infer<typeof SuggestErrorFixOutputSchema>;

export async function suggestErrorFix(input: SuggestErrorFixInput): Promise<SuggestErrorFixOutput> {
  return suggestErrorFixFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestErrorFixPrompt',
  input: {schema: SuggestErrorFixInputSchema},
  output: {schema: SuggestErrorFixOutputSchema},
  prompt: `You are an expert database administrator specializing in diagnosing database connection issues.

  Based on the database type, error message, and connection parameters, provide suggestions on how to fix the connection problem.

  Database Type: {{{databaseType}}}
  Error Message: {{{errorMessage}}}
  Connection Parameters: {{{connectionParameters}}}

  Suggestions:`,
});

const suggestErrorFixFlow = ai.defineFlow(
  {
    name: 'suggestErrorFixFlow',
    inputSchema: SuggestErrorFixInputSchema,
    outputSchema: SuggestErrorFixOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
