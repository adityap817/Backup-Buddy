'use server';

import { suggestErrorFix, SuggestErrorFixInput } from '@/ai/flows/error-suggestion';
import { z } from 'zod';

const actionInputSchema = z.object({
  databaseType: z.string(),
  connectionParameters: z.string(),
});

type ActionResponse = {
  success: boolean;
  message: string;
  suggestions?: string | null;
};

// This is a simulated action. In a real application, you would attempt
// to connect to the database here. We'll randomly simulate success or failure.
export async function testConnectionAction(input: z.infer<typeof actionInputSchema>): Promise<ActionResponse> {
  const validation = actionInputSchema.safeParse(input);
  if (!validation.success) {
    return { success: false, message: 'Invalid input.' };
  }

  const { databaseType, connectionParameters } = validation.data;

  const shouldFail = Math.random() > 0.5;

  if (shouldFail) {
    const errorMessage = 'Simulated error: Authentication failed for user.';
    
    try {
      const aiInput: SuggestErrorFixInput = {
        databaseType,
        errorMessage,
        connectionParameters,
      };
      const result = await suggestErrorFix(aiInput);

      return {
        success: false,
        message: errorMessage,
        suggestions: result.suggestions,
      };
    } catch (error) {
      console.error("AI suggestion failed:", error);
      return {
        success: false,
        message: errorMessage,
        suggestions: 'Could not retrieve AI suggestions. Please check your connection parameters and try again.',
      };
    }
  }

  return { success: true, message: 'Connection successful!' };
}
