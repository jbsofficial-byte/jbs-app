'use server';

import {
  generateAppIdeas,
  type GenerateAppIdeasInput,
  type GenerateAppIdeasOutput,
} from '@/ai/flows/generate-app-ideas';

export async function getAppIdeas(
  input: GenerateAppIdeasInput
): Promise<GenerateAppIdeasOutput> {
  const result = await generateAppIdeas(input);
  return result;
}
