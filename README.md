# 4컷 만화 생성기 🎨

사자성어나 원하는 주제를 입력하면 AI가 자동으로 재미있는 4컷 만화를 생성해주는 웹 애플리케이션입니다.

## 주요 기능

- 📝 사자성어 또는 자유 주제 입력
- 🤖 AI 기반 스토리 자동 생성 (Google Gemini)
- 🎨 각 컷마다 이미지 자동 생성
- 📥 PNG/JPG 형식으로 다운로드
- 🖼️ 깔끔한 4컷 만화 레이아웃

## 기술 스택

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini 2.5 Flash (스토리 생성)
- **Image Generation**: Google Gemini 2.5 Flash Image / Nano Banana (고품질 이미지 생성)
- **Image Processing**: html-to-image (다운로드 기능)

## 시작하기

### 1. 저장소 클론

```bash
git clone <repository-url>
cd 0108_4cut_manhwa
```

### 2. 의존성 설치

```bash
npm install
# 또는
yarn install
# 또는
pnpm install
```

### 3. 환경 변수 설정

`.env.example` 파일을 `.env`로 복사하고 Google API 키를 입력하세요:

```bash
cp .env.example .env
```

`.env` 파일 내용:
```
GOOGLE_API_KEY=your_google_api_key_here
```

### 4. 개발 서버 실행

```bash
npm run dev
# 또는
yarn dev
# 또는
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## Google API 키 발급 방법

1. [Google AI Studio](https://makersuite.google.com/app/apikey) 접속
2. 로그인 후 "Get API Key" 클릭
3. 새 API 키 생성
4. 생성된 키를 `.env` 파일에 입력

## 사용 방법

1. 웹 페이지 접속
2. 입력란에 사자성어 또는 원하는 주제 입력
   - 예: "새옹지마", "고진감래", "강아지의 하루" 등
3. "4컷 만화 생성하기" 버튼 클릭
4. AI가 스토리와 이미지를 생성할 때까지 대기
5. 생성된 만화 확인
6. 원하는 형식(PNG/JPG)으로 다운로드

## 프로젝트 구조

```
0108_4cut_manhwa/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── generate-story/    # 스토리 생성 API
│   │   │   └── generate-image/    # 이미지 생성 API
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx               # 메인 페이지
│   ├── components/
│   │   └── ComicPanel.tsx         # 4컷 만화 레이아웃
│   └── lib/
│       └── gemini.ts              # Gemini API 유틸리티
├── .env.example
├── package.json
└── README.md
```

## Gemini 2.5 Flash Image 이미지 생성

이 프로젝트는 **Google Gemini 2.5 Flash Image** (일명 "Nano Banana")를 사용하여 고품질 만화 이미지를 생성합니다.

### 주요 특징
- 🎨 최신 Gemini 2.5 Flash Image 모델 사용
- 🖼️ 고품질 이미지 생성
- 🎭 만화/카툰 스타일 최적화
- 💰 저렴한 비용 (Gemini API 요금제)
- ⚡ 빠른 생성 속도

### 설정 방법

Gemini 2.5 Flash Image는 Gemini API를 통해 제공되므로 별도 설정 없이 동일한 API 키로 사용 가능합니다.

`src/lib/gemini.ts:71`에서 모델 설정을 확인할 수 있습니다:
```typescript
model: 'gemini-2.5-flash-image'  // Nano Banana 모델
```

### 이미지 커스터마이징

`src/lib/gemini.ts:68`에서 이미지 스타일을 조정할 수 있습니다:
```typescript
const enhancedPrompt = `${prompt}, vibrant cartoon style, clean lines, bright colors, comic book art, manga illustration, fun and engaging`;
```

### Python 예제와의 비교

Python:
```python
from google import genai

client = genai.Client()
response = client.models.generate_content(
    model="gemini-2.5-flash-image",
    contents=[prompt],
)

for part in response.parts:
    if part.inline_data is not None:
        image = part.as_image()
```

JavaScript/TypeScript (이 프로젝트):
```typescript
const response = await ai.models.generateContent({
  model: 'gemini-2.5-flash-image',
  contents: [prompt],
});

for (const part of response.candidates[0].content.parts) {
  if (part.inlineData && part.inlineData.data) {
    const imageBase64 = part.inlineData.data;
  }
}
```

## 라이선스

MIT

## 기여

이슈와 PR은 언제나 환영합니다! 🙌
