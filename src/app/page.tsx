'use client';

import { useState } from 'react';
import {
  WEATHER_CONDITIONS,
  TEMPERATURE_RANGES,
  GENDER_OPTIONS,
  type WeatherCondition,
  type TemperatureRange,
  type Gender,
  type OutfitRecommendation,
} from '@/lib/types';

export default function Home() {
  const [weather, setWeather] = useState<WeatherCondition>('sunny');
  const [temperature, setTemperature] = useState<TemperatureRange>('mild');
  const [gender, setGender] = useState<Gender>('male');
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [recommendation, setRecommendation] = useState<OutfitRecommendation | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    console.log('🔵 버튼 클릭됨!');
    console.log('선택된 값:', { weather, temperature, gender });

    setLoading(true);
    setError('');
    setImageUrl('');
    setRecommendation(null);

    try {
      console.log('🔵 API 호출 시작...');
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weather, temperature, gender }),
      });

      console.log('🔵 응답 받음:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: '이미지 생성 실패' }));
        console.error('❌ API 오류:', errorData);
        throw new Error(errorData.error || '이미지 생성 실패');
      }

      const data = await response.json();
      console.log('✅ 데이터 받음:', data);
      setImageUrl(data.imageUrl);
      setRecommendation(data.recommendation);
    } catch (err) {
      console.error('❌ Generation error:', err);
      setError(err instanceof Error ? err.message : '생성 중 오류 발생');
    } finally {
      setLoading(false);
      console.log('🔵 로딩 종료');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-indigo-900">
            날씨별 옷차림 추천 👔
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            오늘의 날씨와 기온에 맞는 완벽한 코디를 AI가 추천해드립니다
          </p>
        </div>

        {/* Selection Panel */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-8 mb-8">
          <div className="grid grid-cols-1 gap-6 mb-6">
            {/* Gender Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                성별 선택
              </label>
              <div className="grid grid-cols-2 gap-3">
                {GENDER_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setGender(option.value)}
                    disabled={loading}
                    className={`p-4 rounded-lg border-2 transition-all font-medium ${
                      gender === option.value
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <div className="text-2xl mb-1">{option.icon}</div>
                    <div className="text-sm">{option.label.replace(option.icon, '').trim()}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Weather Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                날씨
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {WEATHER_CONDITIONS.map((condition) => (
                  <button
                    key={condition.value}
                    onClick={() => setWeather(condition.value)}
                    disabled={loading}
                    className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                      weather === condition.value
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <div className="text-xl mb-1">{condition.icon}</div>
                    <div className="text-xs">{condition.label.replace(condition.icon, '').trim()}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Temperature Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                기온
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {TEMPERATURE_RANGES.map((range) => (
                  <button
                    key={range.value}
                    onClick={() => setTemperature(range.value)}
                    disabled={loading}
                    className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                      temperature === range.value
                        ? 'border-purple-500 bg-purple-50 text-purple-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    <div className="text-sm font-medium">{range.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 text-white font-semibold py-4 px-6 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                AI가 옷차림을 생성하고 있습니다...
              </span>
            ) : (
              '옷차림 추천받기 ✨'
            )}
          </button>

          {/* Error Display */}
          {error && (
            <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
              <strong className="font-bold">오류: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
        </div>

        {/* Result Display */}
        {imageUrl && recommendation && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-4 sm:p-8">
              {/* Image */}
              <div className="flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden">
                <img
                  src={imageUrl}
                  alt="Recommended outfit"
                  className="max-w-full h-auto rounded-lg shadow-md"
                />
              </div>

              {/* Recommendation Details */}
              <div className="flex flex-col justify-center">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">
                  추천 옷차림 📋
                </h2>

                <div className="space-y-4">
                  {/* Style */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-indigo-900 mb-2">스타일</h3>
                    <p className="text-gray-700">{recommendation.style}</p>
                    <p className="text-sm text-gray-600 mt-1">{recommendation.description}</p>
                  </div>

                  {/* Outfit Items */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-3">착용 아이템</h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start">
                        <span className="font-medium mr-2">👕 상의:</span>
                        <span>{recommendation.outfit.top}</span>
                      </li>
                      <li className="flex items-start">
                        <span className="font-medium mr-2">👖 하의:</span>
                        <span>{recommendation.outfit.bottom}</span>
                      </li>
                      {recommendation.outfit.outerwear && (
                        <li className="flex items-start">
                          <span className="font-medium mr-2">🧥 아우터:</span>
                          <span>{recommendation.outfit.outerwear}</span>
                        </li>
                      )}
                      <li className="flex items-start">
                        <span className="font-medium mr-2">👟 신발:</span>
                        <span>{recommendation.outfit.footwear}</span>
                      </li>
                      {recommendation.outfit.accessories && recommendation.outfit.accessories.length > 0 && (
                        <li className="flex items-start">
                          <span className="font-medium mr-2">🎒 악세서리:</span>
                          <span>{recommendation.outfit.accessories.join(', ')}</span>
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Colors */}
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-purple-900 mb-2">추천 컬러</h3>
                    <div className="flex flex-wrap gap-2">
                      {recommendation.colors.map((color, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-white rounded-full text-sm text-gray-700 border border-purple-200"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
