// src/ai/flows/motivational-quotes.ts
'use server';

/**
 * @fileOverview A flow for generating motivational quotes based on the user's context.
 *
 * - getMotivationalQuote - A function that generates a motivational quote.
 * - MotivationalQuoteInput - The input type for the getMotivationalQuote function.
 * - MotivationalQuoteOutput - The return type for the getMotivationalQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MotivationalQuoteInputSchema = z.object({
  context: z
    .string()
    .describe(
      'The context of the user, including their progress, upcoming milestones, and current mood.'
    ),
});
export type MotivationalQuoteInput = z.infer<typeof MotivationalQuoteInputSchema>;

const MotivationalQuoteOutputSchema = z.object({
  quote: z.string().describe('A motivational quote relevant to the user.'),
});
export type MotivationalQuoteOutput = z.infer<typeof MotivationalQuoteOutputSchema>;

export async function getMotivationalQuote(
  input: MotivationalQuoteInput
): Promise<MotivationalQuoteOutput> {
  return motivationalQuoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'motivationalQuotePrompt',
  input: {schema: MotivationalQuoteInputSchema},
  output: {schema: MotivationalQuoteOutputSchema},
  prompt: `You are a motivational quote generator. You will be provided with the user's context, and you will generate a motivational quote that is relevant to the user.\n\nContext: {{{context}}}\n\nQuote: `,
});

const motivationalQuoteFlow = ai.defineFlow(
  {
    name: 'motivationalQuoteFlow',
    inputSchema: MotivationalQuoteInputSchema,
    outputSchema: MotivationalQuoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
