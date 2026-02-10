import type { Genre, Difficulty } from '@/types/typing';

// Word counts increased for 1-minute typing sessions
// Average typist: 40 WPM, fast typist: 80+ WPM
// Need enough text for ~80-100 words per minute
const WORD_COUNTS: Record<Difficulty, { min: number; max: number }> = {
  short: { min: 80, max: 100 },
  medium: { min: 120, max: 150 },
  long: { min: 180, max: 220 },
};

export function getPromptForGenre(genre: Genre, difficulty: Difficulty): string {
  const { min, max } = WORD_COUNTS[difficulty];

  const baseInstructions = `
Generate text for a typing practice exercise. Requirements:
- Exactly ${min} to ${max} words
- Use simple punctuation (periods, commas, question marks)
- Avoid special characters, numbers, or complex symbols
- Use common, everyday vocabulary
- Ensure smooth, readable flow
- Return ONLY the text, no explanations or quotes
`;

  const genrePrompts: Record<Genre, string> = {
    story: `${baseInstructions}
Write a short narrative snippet or story excerpt. It should have interesting characters or a compelling scene. The story can be about adventure, mystery, slice of life, or fantasy.`,

    facts: `${baseInstructions}
Write interesting facts about science, nature, history, or the world. Present them as connected sentences that flow naturally, not as a list. Topics could include animals, space, technology, or geography.`,

    quotes: `${baseInstructions}
Write inspirational or thought-provoking wisdom. This can be original philosophical thoughts or life advice presented as flowing prose, not attributed quotes. Focus on motivation, personal growth, or life lessons.`,

    poems: `${baseInstructions}
Write prose poetry or a poetic passage. Use vivid imagery and metaphors. It should have a lyrical quality while remaining easy to type. Focus on nature, emotions, or human experiences.`,
  };

  return genrePrompts[genre];
}

export function getSystemPrompt(): string {
  return `You are a creative writing assistant specialized in generating typing practice content. Your text should be:
- Engaging and interesting to type
- Free of typos or grammatical errors
- Using standard punctuation only
- Appropriate for all ages
- Varied in vocabulary but accessible

Always respond with ONLY the text content, no additional commentary, quotes, or formatting.`;
}
