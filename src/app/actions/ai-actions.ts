"use server";

import {
  personalizedWorkoutSuggestions,
  type PersonalizedWorkoutSuggestionsInput,
  type PersonalizedWorkoutSuggestionsOutput
} from "@/ai/flows/personalized-workout-suggestions";

export async function getWorkoutSuggestion(
  input: PersonalizedWorkoutSuggestionsInput
): Promise<PersonalizedWorkoutSuggestionsOutput> {
  try {
    const output = await personalizedWorkoutSuggestions(input);
    return output;
  } catch (error) {
    console.error("Error in getWorkoutSuggestion server action:", error);
    // In a real application, you might want to return a structured error response
    throw new Error("Failed to get workout suggestion.");
  }
}
