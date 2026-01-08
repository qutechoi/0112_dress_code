import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

/**
 * Art styles for random selection
 */
const ART_STYLES = [
  {
    name: "일본 만화 스타일",
    prompt: "Japanese manga style, black and white with screentones, expressive characters, clean ink lines"
  },
  {
    name: "지브리 스타일",
    prompt: "Studio Ghibli style, soft watercolor, warm colors, gentle expressions, detailed backgrounds"
  },
  {
    name: "심슨 스타일",
    prompt: "The Simpsons cartoon style, yellow skin, bold outlines, simple shapes, flat colors"
  },
  {
    name: "한국 웹툰 스타일",
    prompt: "Korean webtoon style, clean digital art, vibrant colors, manhwa aesthetic, detailed expressions"
  },
  {
    name: "신문 만화 스타일",
    prompt: "Classic newspaper comic strip style, simple clean lines, minimal shading, like Peanuts or Calvin and Hobbes"
  },
  {
    name: "픽사 스타일",
    prompt: "Disney Pixar 3D animation style, rounded shapes, expressive eyes, colorful and polished"
  }
];

/**
 * Panel story interface
 */
export interface PanelStory {
  title: string;
  style: {
    name: string;
    prompt: string;
  };
  character: {
    name: string;
    appearance: string;
    personality: string;
  };
  supportingCharacter: {
    name: string;
    appearance: string;
  } | null;
  setting: string;
  panels: {
    panel1: {
      korean: string;
      dialogue: string;
      action: string;
      emotion: string;
    };
    panel2: {
      korean: string;
      dialogue: string;
      action: string;
      emotion: string;
    };
    panel3: {
      korean: string;
      dialogue: string;
      action: string;
      emotion: string;
    };
    panel4: {
      korean: string;
      dialogue: string;
      action: string;
      emotion: string;
    };
  };
}

/**
 * Generate a 4-panel comic story based on a Korean idiom or theme
 */
export async function generateStory(topic: string): Promise<PanelStory> {
  // 랜덤 스타일 선택
  const selectedStyle = ART_STYLES[Math.floor(Math.random() * ART_STYLES.length)];

  const prompt = `
당신은 신문이나 잡지에 연재되는 4컷 만화 작가입니다.
주제: "${topic}"

이 주제로 웃기고 공감가는 4컷 만화 스토리를 만들어주세요.
4컷 만화는 기승전결 구조로: 설정 → 전개 → 반전/위기 → 펀치라인(웃음 포인트)

중요 규칙:
1. 캐릭터는 사람이어야 합니다 (동물이나 사물 금지)
2. 모든 패널에서 같은 캐릭터가 등장해야 합니다
3. 배경은 일상적인 장소여야 합니다 (집, 사무실, 학교, 카페 등)
4. 마지막 패널에 반드시 웃음 포인트가 있어야 합니다

아래 JSON 형식으로만 응답하세요:
{
  "title": "만화 제목 (한글, 짧고 재미있게)",
  "character": {
    "name": "주인공 이름 (한글)",
    "appearance": "A [age] year old [gender] with [hair color and style], wearing [specific clothes with colors]. [Height/build]. [Any distinctive features]",
    "personality": "성격 한 줄 설명"
  },
  "supportingCharacter": {
    "name": "조연 이름 (한글)",
    "appearance": "A [age] year old [gender] with [hair color and style], wearing [specific clothes with colors]"
  },
  "setting": "배경 장소 설명 in English (예: A modern Korean office with cubicles and fluorescent lighting)",
  "panels": {
    "panel1": {
      "korean": "첫 번째 패널 상황 설명 (한글)",
      "dialogue": "대사 (한글, 없으면 빈 문자열)",
      "action": "what the character is doing in English (예: sitting at desk, looking at computer screen)",
      "emotion": "character emotion in English (예: bored, tired, curious)"
    },
    "panel2": {
      "korean": "두 번째 패널 상황 설명 (한글)",
      "dialogue": "대사 (한글)",
      "action": "character action in English",
      "emotion": "character emotion in English"
    },
    "panel3": {
      "korean": "세 번째 패널 - 반전이나 문제 발생 (한글)",
      "dialogue": "대사 (한글)",
      "action": "character action in English",
      "emotion": "character emotion in English (예: shocked, surprised, worried)"
    },
    "panel4": {
      "korean": "네 번째 패널 - 펀치라인/웃음 포인트 (한글)",
      "dialogue": "대사 (한글)",
      "action": "character action in English",
      "emotion": "character emotion in English (예: defeated, embarrassed, deadpan)"
    }
  }
}

예시 주제별 스토리 구조:
- "월요병": 1)출근준비 2)회사도착 3)오늘이 월요일임을 깨달음 4)달력보니 화요일인데 더 절망
- "다이어트": 1)다이어트 결심 2)샐러드 주문 3)옆자리 치킨 냄새 4)치킨 시키는 자신
`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  const text = response.candidates?.[0]?.content?.parts?.[0]?.text || '';

  const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/\{[\s\S]*\}/);
  const jsonText = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : text;

  try {
    const story = JSON.parse(jsonText);
    // 선택된 스타일 추가
    story.style = selectedStyle;
    return story as PanelStory;
  } catch (error) {
    console.error('Failed to parse story JSON:', text);
    throw new Error('Failed to generate story in correct format');
  }
}

/**
 * Build image generation prompt for a specific panel
 */
export function buildPanelImagePrompt(story: PanelStory, panelNumber: 1 | 2 | 3 | 4): string {
  const panelKey = `panel${panelNumber}` as keyof typeof story.panels;
  const panel = story.panels[panelKey];
  
  const prompt = `${story.style.prompt}, single comic panel, sequential art style.

CHARACTER: ${story.character.appearance}
${story.supportingCharacter ? `SUPPORTING CHARACTER: ${story.supportingCharacter.appearance}` : ''}

SETTING: ${story.setting}

SCENE: ${panel.action}
CHARACTER EXPRESSION: ${panel.emotion}

Requirements:
- Single panel composition, NOT a full comic strip
- Character must be clearly visible and recognizable
- Show the emotion clearly on the face
- Consistent art style throughout
- No text or speech bubbles in the image
- Clean, professional comic art quality`;

  return prompt;
}

/**
 * Get Korean description for a specific panel
 */
export function getPanelKorean(story: PanelStory, panelNumber: 1 | 2 | 3 | 4): string {
  const panelKey = `panel${panelNumber}` as keyof typeof story.panels;
  return story.panels[panelKey].korean;
}

/**
 * Get dialogue for a specific panel
 */
export function getPanelDialogue(story: PanelStory, panelNumber: 1 | 2 | 3 | 4): string {
  const panelKey = `panel${panelNumber}` as keyof typeof story.panels;
  return story.panels[panelKey].dialogue;
}

/**
 * Generate an image using Gemini 2.0 Flash
 */
export async function generateImage(prompt: string): Promise<string> {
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
      return await generateImageFallback(prompt);
    }
    
    throw error;
  }
}

/**
 * Fallback image generation using Imagen 3
 */
async function generateImageFallback(prompt: string): Promise<string> {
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