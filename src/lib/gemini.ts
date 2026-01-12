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
  MALE_STYLES,
  FEMALE_STYLES,
  type WeatherCondition,
  type TemperatureRange,
  type Gender,
  type Style,
  type OutfitRecommendation,
} from './types';

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

/**
 * Generate outfit recommendation based on weather, temperature, gender, age, and style
 */
export function generateOutfitRecommendation(
  weather: WeatherCondition,
  temperature: TemperatureRange,
  gender: Gender,
  age: number,
  styleType: Style
): OutfitRecommendation {
  const weatherLabel = WEATHER_CONDITIONS.find(w => w.value === weather)?.label || '';
  const tempData = TEMPERATURE_RANGES.find(t => t.value === temperature);
  const genderLabel = GENDER_OPTIONS.find(g => g.value === gender)?.label || '';
  const styles = gender === 'male' ? MALE_STYLES : FEMALE_STYLES;
  const styleLabel = styles.find(s => s.value === styleType)?.label || '';

  // Helper function to apply style modifications
  const applyStyleToOutfit = (
    baseOutfit: OutfitRecommendation['outfit'],
    baseColors: string[],
    styleType: Style,
    gender: Gender,
    temperature: TemperatureRange
  ): { outfit: OutfitRecommendation['outfit'], colors: string[] } => {
    const outfit = { ...baseOutfit };
    let colors = [...baseColors];

    if (gender === 'male') {
      switch (styleType) {
        case 'masculine':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'fitted polo shirt or structured button-up shirt'
            : 'structured sweater or formal shirt';
          outfit.bottom = 'tailored slacks or dark jeans';
          outfit.footwear = 'leather dress shoes or formal boots';
          colors = ['black', 'navy', 'charcoal', 'white'];
          break;
        case 'urban':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'minimal design t-shirt or modern polo'
            : 'modern knit sweater or turtleneck';
          outfit.bottom = 'slim fit dark jeans or chinos';
          outfit.outerwear = outfit.outerwear?.includes('jacket') ? 'tailored coat or modern jacket' : outfit.outerwear;
          outfit.footwear = 'clean white sneakers or chelsea boots';
          colors = ['black', 'white', 'gray', 'navy'];
          break;
        case 'dandy':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'linen dress shirt with vest'
            : 'dress shirt with sweater vest or cardigan';
          outfit.bottom = 'dress pants or wool trousers';
          outfit.outerwear = 'tailored wool coat or blazer';
          outfit.accessories = [...(outfit.accessories || []), 'pocket square', 'watch', 'tie or bow tie'];
          outfit.footwear = 'oxford shoes or brogues';
          colors = ['burgundy', 'navy', 'brown', 'cream'];
          break;
        case 'street':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'oversized graphic t-shirt'
            : 'oversized hoodie or graphic sweatshirt';
          outfit.bottom = 'baggy jeans or cargo pants';
          outfit.outerwear = 'oversized bomber jacket or windbreaker';
          outfit.accessories = [...(outfit.accessories || []), 'snapback cap', 'chain necklace'];
          outfit.footwear = 'high-top sneakers or chunky sneakers';
          colors = ['black', 'white', 'red', 'neon accents'];
          break;
        case 'sporty':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'athletic tank top or sports t-shirt'
            : 'track jacket or athletic hoodie';
          outfit.bottom = 'track pants or athletic joggers';
          outfit.outerwear = 'windbreaker or sports jacket';
          outfit.accessories = [...(outfit.accessories || []), 'sports cap', 'athletic bag'];
          outfit.footwear = 'running shoes or athletic sneakers';
          colors = ['black', 'white', 'athletic blue', 'neon'];
          break;
        case 'soft':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'soft cotton t-shirt or linen shirt'
            : 'cashmere sweater or soft knit cardigan';
          outfit.bottom = 'comfortable chinos or soft cotton pants';
          outfit.footwear = 'suede loafers or soft sneakers';
          colors = ['beige', 'cream', 'soft blue', 'light pink'];
          break;
        case 'casual':
        default:
          // Keep base outfit for casual
          break;
      }
    } else { // female
      switch (styleType) {
        case 'feminine':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'floral blouse or ruffled top'
            : 'soft knit sweater or feminine blouse';
          outfit.bottom = 'A-line skirt or flowing midi skirt';
          outfit.accessories = [...(outfit.accessories || []), 'delicate necklace', 'small handbag'];
          outfit.footwear = 'ballet flats or low heels';
          colors = ['pink', 'lavender', 'cream', 'soft pastels'];
          break;
        case 'cute':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'cute printed t-shirt or crop top'
            : 'cute sweater with patterns or character design';
          outfit.bottom = 'pleated mini skirt or cute shorts';
          outfit.accessories = [...(outfit.accessories || []), 'hair clips', 'cute bag'];
          outfit.footwear = 'Mary Jane shoes or cute sneakers';
          colors = ['pink', 'mint', 'yellow', 'pastel rainbow'];
          break;
        case 'modern':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'minimal sleeveless top or structured blouse'
            : 'minimal turtleneck or modern knit';
          outfit.bottom = 'tailored pants or pencil skirt';
          outfit.outerwear = 'structured blazer or modern coat';
          outfit.footwear = 'pointed toe heels or minimalist boots';
          colors = ['black', 'white', 'gray', 'camel'];
          break;
        case 'sexy':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'fitted crop top or deep V-neck top'
            : 'body-hugging knit or off-shoulder top';
          outfit.bottom = 'fitted mini skirt or skinny jeans';
          outfit.accessories = [...(outfit.accessories || []), 'statement earrings', 'clutch bag'];
          outfit.footwear = 'high heels or heeled boots';
          colors = ['black', 'red', 'white', 'burgundy'];
          break;
        case 'elegant':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'silk blouse or elegant sleeveless top'
            : 'cashmere sweater or elegant blouse';
          outfit.bottom = 'tailored wide-leg pants or elegant midi skirt';
          outfit.outerwear = 'elegant trench coat or wool coat';
          outfit.accessories = [...(outfit.accessories || []), 'pearl necklace', 'elegant handbag', 'silk scarf'];
          outfit.footwear = 'classic pumps or elegant heeled boots';
          colors = ['navy', 'beige', 'ivory', 'burgundy'];
          break;
        case 'boyish':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'oversized t-shirt or tomboy style shirt'
            : 'oversized hoodie or boyfriend sweater';
          outfit.bottom = 'boyfriend jeans or loose pants';
          outfit.outerwear = 'bomber jacket or oversized denim jacket';
          outfit.accessories = [...(outfit.accessories || []), 'baseball cap', 'backpack'];
          outfit.footwear = 'high-top sneakers or combat boots';
          colors = ['black', 'white', 'gray', 'denim blue'];
          break;
        case 'street':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'oversized graphic t-shirt or crop hoodie'
            : 'oversized hoodie or streetwear sweatshirt';
          outfit.bottom = 'wide leg jeans or cargo pants';
          outfit.outerwear = 'oversized puffer jacket or windbreaker';
          outfit.accessories = [...(outfit.accessories || []), 'beanie', 'crossbody bag'];
          outfit.footwear = 'chunky sneakers or platform shoes';
          colors = ['black', 'white', 'neon', 'bold colors'];
          break;
        case 'innocent':
          outfit.top = temperature === 'hot' || temperature === 'warm'
            ? 'white lace blouse or pure cotton top'
            : 'soft white sweater or innocent style knit';
          outfit.bottom = 'white or pastel midi skirt or flowing pants';
          outfit.accessories = [...(outfit.accessories || []), 'ribbon hair band', 'small shoulder bag'];
          outfit.footwear = 'white sneakers or Mary Jane flats';
          colors = ['white', 'baby pink', 'light blue', 'cream'];
          break;
        case 'casual':
        default:
          // Keep base outfit for casual
          break;
      }
    }

    return { outfit, colors };
  };

  // 날씨와 기온에 따른 기본 옷차림 추천
  let baseOutfit: OutfitRecommendation['outfit'];
  let baseColors: string[];
  let style: string;
  let description: string;

  if (temperature === 'very-cold') {
    baseOutfit = {
      top: gender === 'male' ? 'thick turtleneck sweater or thermal shirt' : 'thick knit sweater or warm blouse',
      bottom: gender === 'male' ? 'thick jeans or thermal pants' : 'thick pants or warm jeans with thermal leggings',
      outerwear: 'heavy down jacket or long padded coat, scarf, beanie',
      accessories: ['wool scarf', 'warm beanie', 'thick gloves', 'ear muffs'],
      footwear: 'insulated winter boots or thick sneakers with warm socks',
    };
    baseColors = ['black', 'navy', 'dark gray', 'burgundy'];
    style = 'Winter layering style';
    description = '극한의 추위에 대비한 완벽한 방한 룩';
  } else if (temperature === 'cold') {
    baseOutfit = {
      top: gender === 'male' ? 'long-sleeve shirt with sweater' : 'knit sweater or warm cardigan',
      bottom: gender === 'male' ? 'jeans or chinos' : 'jeans or warm pants',
      outerwear: 'padded jacket or wool coat',
      accessories: ['scarf', 'beanie or cap', 'gloves'],
      footwear: 'boots or sneakers',
    };
    baseColors = ['camel', 'beige', 'brown', 'navy'];
    style = 'Classic winter casual';
    description = '추운 날씨에 따뜻하면서도 스타일리시한 코디';
  } else if (temperature === 'cool') {
    baseOutfit = {
      top: gender === 'male' ? 'light sweater or long-sleeve shirt' : 'light cardigan or knit top',
      bottom: gender === 'male' ? 'jeans or cotton pants' : 'jeans or comfortable pants',
      outerwear: 'light jacket or windbreaker',
      accessories: ['light scarf'],
      footwear: 'sneakers or loafers',
    };
    baseColors = ['olive', 'beige', 'light gray', 'soft pink'];
    style = 'Spring/Autumn casual';
    description = '쌀쌀한 날씨에 적당한 가벼운 레이어링';
  } else if (temperature === 'mild') {
    baseOutfit = {
      top: gender === 'male' ? 'long-sleeve shirt or thin sweater' : 'light blouse or thin knit',
      bottom: gender === 'male' ? 'chinos or light jeans' : 'jeans or cotton pants',
      outerwear: 'light cardigan or no jacket',
      accessories: [],
      footwear: 'sneakers or casual shoes',
    };
    baseColors = ['white', 'light blue', 'beige', 'pastel'];
    style = 'Comfortable casual';
    description = '선선한 날씨에 완벽한 편안한 스타일';
  } else if (temperature === 'warm') {
    baseOutfit = {
      top: gender === 'male' ? 'short-sleeve shirt or polo' : 'short-sleeve blouse or light top',
      bottom: gender === 'male' ? 'light cotton pants or shorts' : 'light pants or skirt',
      accessories: ['sunglasses'],
      footwear: 'sneakers or sandals',
    };
    baseColors = ['white', 'light blue', 'cream', 'light pink'];
    style = 'Light summer casual';
    description = '따뜻한 날씨에 시원하고 가벼운 룩';
  } else { // hot
    baseOutfit = {
      top: gender === 'male' ? 'light t-shirt or tank top' : 'sleeveless top or light dress',
      bottom: gender === 'male' ? 'shorts or light linen pants' : 'shorts or light skirt',
      accessories: ['sunglasses', 'sun hat', 'sun cream'],
      footwear: 'sandals or light sneakers',
    };
    baseColors = ['white', 'sky blue', 'yellow', 'light pastels'];
    style = 'Minimal summer style';
    description = '더운 여름 날씨에 최대한 시원한 코디';
  }

  // 날씨별 추가 아이템
  if (weather === 'rainy') {
    baseOutfit.outerwear = (baseOutfit.outerwear || '') + ', waterproof rain jacket';
    baseOutfit.accessories = [...(baseOutfit.accessories || []), 'umbrella'];
    baseOutfit.footwear = 'waterproof boots or rain shoes';
  } else if (weather === 'snowy') {
    baseOutfit.accessories = [...(baseOutfit.accessories || []), 'snow boots', 'warm gloves'];
    baseOutfit.footwear = 'insulated snow boots';
  } else if (weather === 'windy') {
    baseOutfit.outerwear = (baseOutfit.outerwear || 'windbreaker jacket') + ', wind-resistant outerwear';
  }

  // 스타일 적용
  const { outfit, colors } = applyStyleToOutfit(baseOutfit, baseColors, styleType, gender, temperature);

  return {
    weather,
    temperature,
    gender,
    age,
    styleType,
    outfit,
    colors,
    style: `${styleLabel} - ${style}`,
    description,
  };
}

/**
 * Build image generation prompt for outfit recommendation
 */
export function buildOutfitPrompt(recommendation: OutfitRecommendation): string {
  const weatherLabel = WEATHER_CONDITIONS.find(w => w.value === recommendation.weather)?.label || '';
  const tempData = TEMPERATURE_RANGES.find(t => t.value === recommendation.temperature);
  const styles = recommendation.gender === 'male' ? MALE_STYLES : FEMALE_STYLES;
  const styleLabel = styles.find(s => s.value === recommendation.styleType)?.label || '';

  // 나이에 따른 외모 설명
  const ageDesc = recommendation.age < 25 ? 'young adult' :
                  recommendation.age < 40 ? 'adult' :
                  recommendation.age < 60 ? 'middle-aged' : 'senior';

  const hairDesc = recommendation.age < 40 ? 'black hair' :
                   recommendation.age < 60 ? 'black hair with some gray' : 'gray hair';

  const genderDesc = recommendation.gender === 'male'
    ? `A ${ageDesc} Korean male, age ${recommendation.age}, athletic build, short ${hairDesc}, friendly face`
    : `A ${ageDesc} Korean female, age ${recommendation.age}, slim build, medium-length ${hairDesc}, friendly face`;

  const { outfit } = recommendation;

  const prompt = `Professional fashion photography, full body portrait, Korean fashion style.

CHARACTER: ${genderDesc}

WEATHER: ${weatherLabel}, ${tempData?.description}

FASHION STYLE: ${styleLabel} (${recommendation.styleType})

OUTFIT:
- Top: ${outfit.top}
- Bottom: ${outfit.bottom}
${outfit.outerwear ? `- Outerwear: ${outfit.outerwear}` : ''}
${outfit.accessories && outfit.accessories.length > 0 ? `- Accessories: ${outfit.accessories.join(', ')}` : ''}
- Footwear: ${outfit.footwear}

COLOR PALETTE: ${recommendation.colors.join(', ')} tones

OVERALL STYLE: ${recommendation.style}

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
