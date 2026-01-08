import { NextRequest, NextResponse } from 'next/server';
import { generateStory } from '@/lib/gemini';

/**
 * POST /api/generate-story
 * Generate a 4-panel comic story based on a topic or Korean idiom
 *
 * @param request - Request body should contain { topic: string }
 * @returns PanelStory object or error response
 */
export async function POST(request: NextRequest) {
  try {
    const { topic } = await request.json();

    // Validate input
    if (!topic || typeof topic !== 'string') {
      return NextResponse.json(
        { error: 'Topic is required and must be a string' },
        { status: 400 }
      );
    }

    if (topic.trim().length === 0) {
      return NextResponse.json(
        { error: 'Topic cannot be empty' },
        { status: 400 }
      );
    }

    // Generate story using Gemini 2.5 Flash
    const story = await generateStory(topic.trim());

    return NextResponse.json(story);
  } catch (error) {
    console.error('Error generating story:', error);

    const errorMessage = error instanceof Error
      ? error.message
      : 'Failed to generate story';

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
