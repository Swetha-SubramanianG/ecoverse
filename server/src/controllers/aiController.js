import { z } from 'zod';

export const aiPromptSchema = z.object({
  body: z.object({ prompt: z.string().min(3), context: z.string().optional() })
});

export function tutor(req, res) {
  const { prompt } = req.validated.body;
  res.json({
    answer: `EcoVerse AI plan for "${prompt}": explain the concept in age-appropriate language, assign one real-world action, calculate impact, and close with a reflective quiz.`,
    recommendations: ['Start with a measurable mission', 'Upload proof for teacher validation', 'Compare class impact on the leaderboard']
  });
}

export function generateQuiz(req, res) {
  const { prompt } = req.validated.body;
  res.json({
    title: `AI Quiz: ${prompt}`,
    questions: [
      { question: `What is the most practical first action for ${prompt}?`, options: ['Measure', 'Ignore', 'Waste', 'Delay'], answer: 'Measure', difficulty: 'Easy' },
      { question: 'Why should proof be verified?', options: ['Trust and fair XP', 'Decoration', 'Longer forms', 'Fewer reports'], answer: 'Trust and fair XP', difficulty: 'Medium' }
    ]
  });
}
