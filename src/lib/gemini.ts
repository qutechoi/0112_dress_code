/**
 * SERVER-ONLY MODULE
 * This file contains Google Gemini AI integration and must never be imported by client components.
 * For types and constants, import from @/lib/types instead.
 */

import { GoogleGenAI } from '@google/genai';
import {
  WEATHER_CONDITIONS,
  TEMPERATURE_RANGES,
  GENDER_OPTIONS,
  type WeatherCondition,
  type TemperatureRange,
  type Gender,
  type OutfitRecommendation,
} from './types';

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

/**
 * Generate outfit recommendation based on weather, temperature, and gender
 */
export function generateOutfitRecommendation(
  weather: WeatherCondition,
  temperature: TemperatureRange,
  gender: Gender
): OutfitRecommendation {
  const weatherLabel = WEATHER_CONDITIONS.find(w => w.value === weather)?.label || '';
  const tempData = TEMPERATURE_RANGES.find(t => t.value === temperature);
  const genderLabel = GENDER_OPTIONS.find(g => g.value === gender)?.label || '';

  // 날씨와 기온에 따른 옷차림 추천
  let outfit: OutfitRecommendation['outfit'];
  let colors: string[];
  let style: string;
  let description: string;

  if (temperature === 'very-cold') {
    outfit = {
      top: gender === 'male' ? 'thick turtleneck sweater or thermal shirt' : 'thick knit sweater or warm blouse',
      bottom: gender === 'male' ? 'thick jeans or thermal pants' : 'thick pants or warm jeans with thermal leggings',
      outerwear: 'heavy down jacket or long padded coat, scarf, beanie',
      accessories: ['wool scarf', 'warm beanie', 'thick gloves', 'ear muffs'],
      footwear: 'insulated winter boots or thick sneakers with warm socks',
    };
    colors = ['black', 'navy', 'dark gray', 'burgundy'];
    style = 'Winter layering style';
    description = '극한의 추위에 대비한 완벽한 방한 룩';
  } else if (temperature === 'cold') {
    outfit = {
      top: gender === 'male' ? 'long-sleeve shirt with sweater' : 'knit sweater or warm cardigan',
      bottom: gender === 'male' ? 'jeans or chinos' : 'jeans or warm pants',
      outerwear: 'padded jacket or wool coat',
      accessories: ['scarf', 'beanie or cap', 'gloves'],
      footwear: 'boots or sneakers',
    };
    colors = ['camel', 'beige', 'brown', 'navy'];
    style = 'Classic winter casual';
    description = '추운 날씨에 따뜻하면서도 스타일리시한 코디';
  } else if (temperature === 'cool') {
    outfit = {
      top: gender === 'male' ? 'light sweater or long-sleeve shirt' : 'light cardigan or knit top',
      bottom: gender === 'male' ? 'jeans or cotton pants' : 'jeans or comfortable pants',
      outerwear: 'light jacket or windbreaker',
      accessories: ['light scarf'],
      footwear: 'sneakers or loafers',
    };
    colors = ['olive', 'beige', 'light gray', 'soft pink'];
    style = 'Spring/Autumn casual';
    description = '쌀쌀한 날씨에 적당한 가벼운 레이어링';
  } else if (temperature === 'mild') {
    outfit = {
      top: gender === 'male' ? 'long-sleeve shirt or thin sweater' : 'light blouse or thin knit',
      bottom: gender === 'male' ? 'chinos or light jeans' : 'jeans or cotton pants',
      outerwear: 'light cardigan or no jacket',
      accessories: [],
      footwear: 'sneakers or casual shoes',
    };
    colors = ['white', 'light blue', 'beige', 'pastel'];
    style = 'Comfortable casual';
    description = '선선한 날씨에 완벽한 편안한 스타일';
  } else if (temperature === 'warm') {
    outfit = {
      top: gender === 'male' ? 'short-sleeve shirt or polo' : 'short-sleeve blouse or light top',
      bottom: gender === 'male' ? 'light cotton pants or shorts' : 'light pants or skirt',
      accessories: ['sunglasses'],
      footwear: 'sneakers or sandals',
    };
    colors = ['white', 'light blue', 'cream', 'light pink'];
    style = 'Light summer casual';
    description = '따뜻한 날씨에 시원하고 가벼운 룩';
  } else { // hot
    outfit = {
      top: gender === 'male' ? 'light t-shirt or tank top' : 'sleeveless top or light dress',
      bottom: gender === 'male' ? 'shorts or light linen pants' : 'shorts or light skirt',
      accessories: ['sunglasses', 'sun hat', 'sun cream'],
      footwear: 'sandals or light sneakers',
    };
    colors = ['white', 'sky blue', 'yellow', 'light pastels'];
    style = 'Minimal summer style';
    description = '더운 여름 날씨에 최대한 시원한 코디';
  }

  // 날씨별 추가 아이템
  if (weather === 'rainy') {
    outfit.outerwear = (outfit.outerwear || '') + ', waterproof rain jacket';
    outfit.accessories = [...(outfit.accessories || []), 'umbrella'];
    outfit.footwear = 'waterproof boots or rain shoes';
  } else if (weather === 'snowy') {
    outfit.accessories = [...(outfit.accessories || []), 'snow boots', 'warm gloves'];
    outfit.footwear = 'insulated snow boots';
  } else if (weather === 'windy') {
    outfit.outerwear = (outfit.outerwear || 'windbreaker jacket') + ', wind-resistant outerwear';
  }

  return {
    weather,
    temperature,
    gender,
    outfit,
    colors,
    style,
    description,
  };
}

/**
 * Build image generation prompt for outfit recommendation
 */
export function buildOutfitPrompt(recommendation: OutfitRecommendation): string {
  const weatherLabel = WEATHER_CONDITIONS.find(w => w.value === recommendation.weather)?.label || '';
  const tempData = TEMPERATURE_RANGES.find(t => t.value === recommendation.temperature);

  const genderDesc = recommendation.gender === 'male'
    ? 'A young adult Korean male, age 20-30, athletic build, short black hair, friendly face'
    : 'A young adult Korean female, age 20-30, slim build, medium-length black hair, friendly face';

  const { outfit } = recommendation;

  const prompt = `Professional fashion photography, full body portrait, Korean street fashion style.

CHARACTER: ${genderDesc}

WEATHER: ${weatherLabel}, ${tempData?.description}

OUTFIT:
- Top: ${outfit.top}
- Bottom: ${outfit.bottom}
${outfit.outerwear ? `- Outerwear: ${outfit.outerwear}` : ''}
${outfit.accessories && outfit.accessories.length > 0 ? `- Accessories: ${outfit.accessories.join(', ')}` : ''}
- Footwear: ${outfit.footwear}

COLOR PALETTE: ${recommendation.colors.join(', ')} tones

STYLE: ${recommendation.style}

SETTING: Clean modern urban background, ${recommendation.weather === 'rainy' ? 'wet street with puddles' : recommendation.weather === 'snowy' ? 'light snow falling' : recommendation.weather === 'sunny' ? 'bright daylight' : 'overcast sky'}

Requirements:
- Full body shot from head to toe
- Professional fashion photography quality
- Clear view of all clothing items
- Natural pose, standing or casual stance
- Warm, friendly expression
- High quality, detailed textures
- Realistic clothing folds and materials
- Proper proportions and anatomy
- Clean, sharp image
- Weather-appropriate setting`;

  return prompt;
}

/**
 * Generate outfit image using Gemini 2.0 Flash
 */
export async function generateOutfitImage(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp',
      contents: prompt,
      config: {
        responseModalities: ['Text', 'Image'],
      },
    });

    const parts = response.candidates?.[0]?.content?.parts || [];

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        return part.inlineData.data;
      }
    }

    console.error('Response structure:', JSON.stringify(response, null, 2));
    throw new Error('No image data found in response');

  } catch (error: any) {
    console.error('Image generation error:', error);

    if (error.message?.includes('not found') || error.message?.includes('not supported')) {
      console.log('Trying alternative model...');
      return await generateOutfitImageFallback(prompt);
    }

    throw error;
  }
}

/**
 * Fallback image generation using Imagen 3
 */
async function generateOutfitImageFallback(prompt: string): Promise<string> {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-3.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
      },
    });

    const image = response.generatedImages?.[0];
    if (image?.image?.imageBytes) {
      return image.image.imageBytes;
    }

    throw new Error('No image data in fallback response');
  } catch (error) {
    console.error('Fallback image generation error:', error);
    throw new Error('Failed to generate image with all available models');
  }
}
