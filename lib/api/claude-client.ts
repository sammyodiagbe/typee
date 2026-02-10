import Anthropic from '@anthropic-ai/sdk';
import type { Genre, Difficulty } from '@/types/typing';
import { getPromptForGenre, getSystemPrompt } from './prompts';

let anthropicClient: Anthropic | null = null;

function getClient(): Anthropic {
  if (!anthropicClient) {
    anthropicClient = new Anthropic();
  }
  return anthropicClient;
}

export async function generateTypingText(
  genre: Genre,
  difficulty: Difficulty
): Promise<string> {
  const client = getClient();

  const message = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 500,
    system: getSystemPrompt(),
    messages: [
      {
        role: 'user',
        content: getPromptForGenre(genre, difficulty),
      },
    ],
  });

  const textContent = message.content.find((block) => block.type === 'text');
  if (!textContent || textContent.type !== 'text') {
    throw new Error('No text content in response');
  }

  return textContent.text.trim();
}
