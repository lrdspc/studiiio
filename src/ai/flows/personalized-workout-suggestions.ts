'use server';

/**
 * @fileOverview A personalized workout suggestion AI agent.
 *
 * - personalizedWorkoutSuggestions - A function that provides workout suggestions based on user fitness goals and level.
 * - PersonalizedWorkoutSuggestionsInput - The input type for the personalizedWorkoutSuggestions function.
 * - PersonalizedWorkoutSuggestionsOutput - The return type for the personalizedWorkoutSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedWorkoutSuggestionsInputSchema = z.object({
  fitnessGoals: z
    .string()
    .describe('The fitness goals of the user, e.g., lose weight, build muscle, improve endurance.'),
  fitnessLevel: z
    .string()
    .describe('The current fitness level of the user, e.g., beginner, intermediate, advanced.'),
});
export type PersonalizedWorkoutSuggestionsInput = z.infer<
  typeof PersonalizedWorkoutSuggestionsInputSchema
>;

const PersonalizedWorkoutSuggestionsOutputSchema = z.object({
  workoutSuggestions: z
    .string()
    .describe('A list of personalized workout suggestions based on the user input.'),
});
export type PersonalizedWorkoutSuggestionsOutput = z.infer<
  typeof PersonalizedWorkoutSuggestionsOutputSchema
>;

export async function personalizedWorkoutSuggestions(
  input: PersonalizedWorkoutSuggestionsInput
): Promise<PersonalizedWorkoutSuggestionsOutput> {
  return personalizedWorkoutSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedWorkoutSuggestionsPrompt',
  input: {schema: PersonalizedWorkoutSuggestionsInputSchema},
  output: {schema: PersonalizedWorkoutSuggestionsOutputSchema},
  prompt: `You are a personal trainer. Based on the fitness goals and current fitness level of the user, suggest a workout plan.

Fitness Goals: {{{fitnessGoals}}}
Fitness Level: {{{fitnessLevel}}}

Workout Suggestions:`,
});

const personalizedWorkoutSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedWorkoutSuggestionsFlow',
    inputSchema: PersonalizedWorkoutSuggestionsInputSchema,
    outputSchema: PersonalizedWorkoutSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
