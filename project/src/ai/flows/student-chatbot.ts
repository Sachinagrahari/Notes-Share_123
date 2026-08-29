'use server';

/**
 * @fileOverview A student study assistant chatbot.
 *
 * - studentChatbot - A function that handles the chatbot interactions.
 * - StudentChatbotInput - The input type for the studentChatbot function.
 * - StudentChatbotOutput - The return type for the studentChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudentChatbotInputSchema = z.object({
  question: z.string().describe('The academic question from the student.'),
  searchHistory: z.array(z.string()).describe('The student\'s recent search history.'),
});
export type StudentChatbotInput = z.infer<typeof StudentChatbotInputSchema>;

const StudentChatbotOutputSchema = z.object({
  answer: z.string().describe('The chatbot\'s answer to the question.'),
  recommendedNotes: z.array(z.string()).describe('Recommended notes based on search history.'),
  studyTip: z.string().describe('A relevant study tip.'),
});
export type StudentChatbotOutput = z.infer<typeof StudentChatbotOutputSchema>;

export async function studentChatbot(input: StudentChatbotInput): Promise<StudentChatbotOutput> {
  return studentChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studentChatbotPrompt',
  input: {schema: StudentChatbotInputSchema},
  output: {schema: StudentChatbotOutputSchema},
  prompt: `You are a student study assistant chatbot. Answer the student's questions, recommend notes based on their search history, and provide a study tip.

Question: {{{question}}}
Search History: {{#each searchHistory}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Answer:
Recommended Notes:
Study Tip: `,
});

const studentChatbotFlow = ai.defineFlow(
  {
    name: 'studentChatbotFlow',
    inputSchema: StudentChatbotInputSchema,
    outputSchema: StudentChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
