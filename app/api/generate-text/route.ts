import { NextRequest, NextResponse } from 'next/server';
import { generateTypingText } from '@/lib/api/claude-client';
import type { Genre, Difficulty } from '@/types/typing';

const validGenres: Genre[] = ['story', 'facts', 'quotes', 'poems'];
const validDifficulties: Difficulty[] = ['short', 'medium', 'long'];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { genre, difficulty } = body as { genre: string; difficulty: string };

    // Validate inputs
    if (!genre || !validGenres.includes(genre as Genre)) {
      return NextResponse.json(
        { error: 'Invalid genre. Must be one of: story, facts, quotes, poems' },
        { status: 400 }
      );
    }

    if (!difficulty || !validDifficulties.includes(difficulty as Difficulty)) {
      return NextResponse.json(
        { error: 'Invalid difficulty. Must be one of: short, medium, long' },
        { status: 400 }
      );
    }

    const text = await generateTypingText(genre as Genre, difficulty as Difficulty);

    // Validate response
    if (!text || text.length < 10) {
      return NextResponse.json(
        { error: 'Generated text is too short or empty' },
        { status: 500 }
      );
    }

    return NextResponse.json({ text });
  } catch (error) {
    console.error('Error generating text:', error);

    const message = error instanceof Error ? error.message : 'Failed to generate text';

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
