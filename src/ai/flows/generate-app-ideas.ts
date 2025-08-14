'use server';

/**
 * @fileOverview Generates app ideas based on trending topics.
 *
 * - generateAppIdeas - A function that generates app ideas.
 * - GenerateAppIdeasInput - The input type for the generateAppIdeas function.
 * - GenerateAppIdeasOutput - The return type for the generateAppIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAppIdeasInputSchema = z.object({
  trendingTopic: z.string().describe('The trending topic to generate app ideas for.'),
});
export type GenerateAppIdeasInput = z.infer<typeof GenerateAppIdeasInputSchema>;

const GenerateAppIdeasOutputSchema = z.object({
  appIdeas: z.array(z.string()).describe('A list of app ideas based on the trending topic.'),
});
export type GenerateAppIdeasOutput = z.infer<typeof GenerateAppIdeasOutputSchema>;

export async function generateAppIdeas(input: GenerateAppIdeasInput): Promise<GenerateAppIdeasOutput> {
  return generateAppIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAppIdeasPrompt',
  input: {schema: GenerateAppIdeasInputSchema},
  output: {schema: GenerateAppIdeasOutputSchema},
  prompt: `You are an AI assistant that generates app ideas based on trending topics.

  Generate 5 unique and innovative app ideas based on the following trending topic:

  Trending Topic: {{{trendingTopic}}}

  Format each app idea as a concise sentence.
  Return a JSON object with an array of strings, where each string is an app idea.
  `,
});

const generateAppIdeasFlow = ai.defineFlow(
  {
    name: 'generateAppIdeasFlow',
    inputSchema: GenerateAppIdeasInputSchema,
    outputSchema: GenerateAppIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
