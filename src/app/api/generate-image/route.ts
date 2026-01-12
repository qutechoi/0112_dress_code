import { NextRequest, NextResponse } from 'next/server';
import {
  generateOutfitImage,
  generateOutfitRecommendation,
  buildOutfitPrompt,
} from '@/lib/gemini';
import type {
  WeatherCondition,
  TemperatureRange,
  Gender,
  Style,
} from '@/lib/types';

/**
 * POST /api/generate-image
 * Generate outfit image based on weather, temperature, gender, age, and style
 *
 * @param request - Request body should contain:
 *   - { weather: WeatherCondition, temperature: TemperatureRange, gender: Gender, age: number, style: Style }
 * @returns Base64 encoded image data and outfit recommendation
 */
export async function POST(request: NextRequest) {
  console.log('🟢 API 라우트 호출됨');

  try {
    const body = await request.json();
    console.log('🟢 요청 바디:', body);

    const { weather, temperature, gender, age, style } = body as {
      weather: WeatherCondition;
      temperature: TemperatureRange;
      gender: Gender;
      age: number;
      style: Style;
    };

    // Validate input
    if (!weather || !temperature || !gender || !age || !style) {
      console.log('❌ 유효성 검사 실패');
      return NextResponse.json(
        { error: 'Weather, temperature, gender, age, and style are required' },
        { status: 400 }
      );
    }

    console.log(`🟢 옷차림 생성 시작: ${gender}, ${age}세, ${style}, ${weather}, ${temperature}`);

    // Generate outfit recommendation
    console.log('🟢 추천 생성 중...');
    const recommendation = generateOutfitRecommendation(weather, temperature, gender, age, style);
    console.log('🟢 추천 생성 완료:', recommendation);

    // Build prompt for image generation
    console.log('🟢 프롬프트 생성 중...');
    const imagePrompt = buildOutfitPrompt(recommendation);
    console.log('🟢 프롬프트:', imagePrompt.substring(0, 200) + '...');

    // Generate image
    console.log('🟢 이미지 생성 시작...');
    const imageBase64 = await generateOutfitImage(imagePrompt);
    console.log('🟢 이미지 생성 완료 (길이:', imageBase64.length, ')');

    // Return base64 image data and recommendation
    return NextResponse.json({
      imageUrl: `data:image/png;base64,${imageBase64}`,
      recommendation,
    });

  } catch (error: any) {
    console.error('❌ API 오류:', error);
    console.error('❌ 오류 메시지:', error.message);
    console.error('❌ 오류 스택:', error.stack);
    return NextResponse.json(
      { error: error.message || 'Failed to generate outfit image' },
      { status: 500 }
    );
  }
}
