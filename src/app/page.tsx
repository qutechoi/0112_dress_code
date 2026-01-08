'use client';

import { useState } from 'react';
import ComicPanel from '@/components/ComicPanel';

// PanelStory 타입을 별도로 정의 (임시)
interface PanelStory {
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

export default function Home() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [story, setStory] = useState<PanelStory | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('주제를 입력해주세요');
      return;
    }

    setLoading(true);
    setError('');
    setStory(null);
    setImages([]);

    try {
      // Step 1: Generate story
      const storyResponse = await fetch('/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      if (!storyResponse.ok) {
        const errorData = await storyResponse.json().catch(() => ({ error: '스토리 생성 실패' }));
        throw new Error(errorData.error || '스토리 생성 실패');
      }

      const storyData: PanelStory = await storyResponse.json();
      setStory(storyData);

      // Step 2: Generate images for each panel using story and panelNumber
      const imagePromises = ([1, 2, 3, 4] as const).map(async (panelNumber) => {
        const imageResponse = await fetch('/api/generate-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            story: storyData,
            panelNumber
          }),
        });

        if (!imageResponse.ok) {
          const errorData = await imageResponse.json().catch(() => ({ error: `패널 ${panelNumber} 이미지 생성 실패` }));
          throw new Error(errorData.error || `패널 ${panelNumber} 이미지 생성 실패`);
        }

        const { imageUrl } = await imageResponse.json();
        return imageUrl;
      });

      const generatedImages = await Promise.all(imagePromises);
      setImages(generatedImages);
    } catch (err) {
      console.error('Generation error:', err);
      setError(err instanceof Error ? err.message : '생성 중 오류 발생');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-100 to-pink-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-purple-900">
          4컷 만화 생성기 🎨
        </h1>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col gap-4">
            <div>
              <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
                사자성어 또는 주제 입력
              </label>
              <input
                id="topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !loading && handleGenerate()}
                placeholder="예: 새옹지마, 고진감래, 월요병, 다이어트..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                disabled={loading}
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              {loading ? '생성 중...' : '4컷 만화 생성하기'}
            </button>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded" role="alert">
                <strong className="font-bold">오류: </strong>
                <span className="block sm:inline">{error}</span>
              </div>
            )}
          </div>
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            <p className="mt-4 text-gray-600">재미있는 만화를 만들고 있어요...</p>
            <p className="mt-2 text-sm text-gray-500">스토리 생성 및 이미지 4장 제작 중</p>
          </div>
        )}

        {story && images.length === 4 && (
          <ComicPanel
            story={story}
            images={images}
          />
        )}
      </div>
    </main>
  );
}
