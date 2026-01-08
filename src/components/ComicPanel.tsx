'use client';

import { useRef } from 'react';
import { toPng, toJpeg } from 'html-to-image';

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

interface ComicPanelProps {
  story: PanelStory;
  images: string[];
}

export default function ComicPanel({ story, images }: ComicPanelProps) {
  const comicRef = useRef<HTMLDivElement>(null);

  /**
   * Download comic as PNG or JPG format
   */
  const handleDownload = async (format: 'png' | 'jpg') => {
    if (!comicRef.current) return;

    try {
      const dataUrl = format === 'png'
        ? await toPng(comicRef.current, { quality: 1.0, pixelRatio: 2 })
        : await toJpeg(comicRef.current, { quality: 0.95, pixelRatio: 2 });

      const link = document.createElement('a');
      const timestamp = new Date().toISOString().replace(/:/g, '-').split('.')[0];
      link.download = `4cut-manhwa-${timestamp}.${format}`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Failed to download image:', error);
      alert('이미지 다운로드에 실패했습니다. 다시 시도해주세요.');
    }
  };

  // Helper function to get panel data
  const getPanelData = (panelNumber: 1 | 2 | 3 | 4) => {
    const panelKey = `panel${panelNumber}` as keyof typeof story.panels;
    return story.panels[panelKey];
  };

  return (
    <div className="space-y-4">
      <div
        ref={comicRef}
        className="bg-white rounded-lg shadow-xl p-8 mx-auto"
        style={{ width: '800px' }}
      >
        {/* Title */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {story.title}
          </h2>
          <p className="text-sm text-gray-500">
            {story.style.name}
          </p>
        </div>

        {/* 4-panel grid */}
        <div className="grid grid-cols-2 gap-4">
          {([1, 2, 3, 4] as const).map((panelNumber, index) => {
            const panelData = getPanelData(panelNumber);

            return (
              <div
                key={panelNumber}
                className="relative bg-gray-100 rounded-lg overflow-hidden border-4 border-gray-800"
                style={{ aspectRatio: '1/1' }}
              >
                {/* Panel number badge */}
                <div className="absolute top-2 left-2 bg-white bg-opacity-90 rounded-full w-8 h-8 flex items-center justify-center font-bold text-gray-800 z-10 shadow-md">
                  {panelNumber}
                </div>

                {/* Image */}
                <img
                  src={images[index]}
                  alt={`Panel ${panelNumber}: ${panelData.korean}`}
                  className="w-full h-full object-cover"
                  crossOrigin="anonymous"
                />

                {/* Dialogue overlay */}
                {panelData.dialogue && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white p-3">
                    <p className="text-sm font-medium leading-tight">
                      {panelData.dialogue}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          Made with 4cut-manhwa-generator
        </div>
      </div>

      {/* Download buttons */}
      <div className="flex justify-center gap-4">
        <button
          onClick={() => handleDownload('png')}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          aria-label="Download as PNG"
        >
          PNG로 다운로드
        </button>
        <button
          onClick={() => handleDownload('jpg')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          aria-label="Download as JPG"
        >
          JPG로 다운로드
        </button>
      </div>
    </div>
  );
}
