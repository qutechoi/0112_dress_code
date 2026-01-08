import { NextRequest, NextResponse } from 'next/server';
import { generateImage, buildPanelImagePrompt, type PanelStory } from '@/lib/gemini';

/**
 * POST /api/generate-image
 * Generate an image using Gemini 2.0 Flash (with Imagen 3 fallback)
 *
 * @param request - Request body can contain either:
 *   - { story: PanelStory, panelNumber: 1|2|3|4 } - Recommended for panel generation
 *   - { prompt: string } - Direct prompt (backward compatibility)
 * @returns Base64 encoded image data or error response
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    let imagePrompt: string;

    // 새로운 방식: story 객체와 panelNumber로 프롬프트 생성
    if (body.story && body.panelNumber) {
      const { story, panelNumber } = body as {
        story: PanelStory;
        panelNumber: 1 | 2 | 3 | 4;
      };
      
      imagePrompt = buildPanelImagePrompt(story, panelNumber);
      console.log(`Generating panel ${panelNumber}:`, imagePrompt.substring(0, 200) + '...');
    }
    // 기존 방식: prompt 직접 전달 (하위 호환성)
    else if (body.prompt) {
      imagePrompt = body.prompt;
    }
    else {
      return NextResponse.json(
        { error: 'Either (story + panelNumber) or prompt is required' },
        { status: 400 }
      );
    }

    // Generate image
    const imageBase64 = await generateImage(imagePrompt);

    // Return base64 image data
    return NextResponse.json({
      imageUrl: `data:image/png;base64,${imageBase64}`
    });

  } catch (error: any) {
    console.error('Error generating image:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate image' },
      { status: 500 }
    );
  }
}