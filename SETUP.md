# 설치 및 설정 가이드

## 필수 요구사항

- Node.js 18.0 이상
- npm, yarn, 또는 pnpm
- Google API 키

## 상세 설치 단계

### 1. Node.js 설치 확인

```bash
node --version
npm --version
```

Node.js가 설치되어 있지 않다면 [nodejs.org](https://nodejs.org)에서 다운로드하세요.

### 2. 프로젝트 의존성 설치

```bash
npm install
```

설치되는 주요 패키지:
- `next`: React 프레임워크
- `@google/genai`: Google Gemini & Imagen 3 API 클라이언트
- `html-to-image`: 이미지 다운로드 기능
- `tailwindcss`: 스타일링

### 3. Google API 키 설정

#### 3.1 Google AI Studio에서 API 키 발급

1. https://makersuite.google.com/app/apikey 접속
2. Google 계정으로 로그인
3. "Create API Key" 버튼 클릭
4. API 키 복사

#### 3.2 환경 변수 파일 생성

```bash
cp .env.example .env
```

`.env` 파일 편집:
```
GOOGLE_API_KEY=실제_발급받은_API_키_입력
```

⚠️ **주의사항**:
- `.env` 파일은 절대 Git에 커밋하지 마세요
- API 키는 외부에 노출되지 않도록 주의하세요

### 4. 개발 서버 실행

```bash
npm run dev
```

서버가 시작되면:
```
 ✓ Ready in 2.5s
 ○ Local:        http://localhost:3000
```

브라우저에서 http://localhost:3000 접속

## Gemini 2.5 Flash Image 설정

현재 **Google Gemini 2.5 Flash Image** (일명 "Nano Banana")를 사용하여 고품질 만화 이미지를 생성합니다.

### Gemini 2.5 Flash Image 특징

- 🎨 최신 멀티모달 AI 모델 (2025년 출시)
- 🖼️ 텍스트와 이미지를 동시에 생성 가능
- 🎭 만화/카툰 스타일 우수 지원
- 💰 저렴한 비용 (Gemini API 요금제)
- ⚡ 빠른 생성 속도

### 모델 정보

`src/lib/gemini.ts:71`에서 모델 설정 확인:

```typescript
// Gemini 2.5 Flash Image (Nano Banana)
model: 'gemini-2.5-flash-image'
```

### 작동 원리

Gemini 2.5 Flash Image는 `generateContent` 메서드를 사용하며, 응답에서 `inlineData`로 이미지를 반환합니다:

```typescript
const response = await ai.models.generateContent({
  model: 'gemini-2.5-flash-image',
  contents: [prompt],
});

// 응답에서 이미지 추출
for (const part of response.candidates[0].content.parts) {
  if (part.inlineData && part.inlineData.data) {
    const imageBase64 = part.inlineData.data; // Base64 인코딩된 이미지
  }
}
```

### 이미지 스타일 커스터마이징

`src/lib/gemini.ts:68`에서 프롬프트 스타일 조정:

```typescript
const enhancedPrompt = `${prompt}, vibrant cartoon style, clean lines, bright colors, comic book art, manga illustration, fun and engaging`;
```

다양한 스타일 예시:
- **애니메이션**: `anime style, cel shading, vibrant colors`
- **웹툰**: `webtoon style, digital comic, clean lines`
- **수채화**: `watercolor painting, soft colors, artistic`
- **픽셀아트**: `pixel art, retro game style, 8-bit`

### Python 예제와 비교

제공하신 Python 코드:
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
        image.save("generated_image.png")
```

이 프로젝트의 TypeScript 구현:
```typescript
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

const response = await ai.models.generateContent({
  model: 'gemini-2.5-flash-image',
  contents: [prompt],
});

for (const part of response.candidates[0].content.parts) {
  if (part.inlineData && part.inlineData.data) {
    return part.inlineData.data; // Base64 string
  }
}
```

### 다른 이미지 생성 모델 사용하기

원한다면 다른 이미지 생성 서비스로 교체 가능합니다:

#### Option 1: Imagen 3 사용

```typescript
const response = await ai.models.generateImages({
  model: 'imagen-3.0-generate-002',
  prompt: enhancedPrompt,
  config: { numberOfImages: 1, aspectRatio: '1:1' },
});
```

#### Option 2: OpenAI DALL-E 3

```bash
npm install openai
```

#### Option 3: Stability AI

```bash
npm install stabilityai
```

`src/lib/gemini.ts`의 `generateImage` 함수를 수정하여 교체하세요.

## 프로덕션 빌드

### 빌드 생성

```bash
npm run build
```

### 프로덕션 서버 실행

```bash
npm run start
```

## 배포

### Vercel 배포 (권장)

1. Vercel 계정 생성
2. 프로젝트 연결
3. 환경 변수 설정 (GOOGLE_API_KEY)
4. 자동 배포

```bash
npm install -g vercel
vercel
```

### 기타 플랫폼

- **Netlify**: Next.js 지원
- **AWS Amplify**: 자동 배포
- **Docker**: Dockerfile 작성 필요

## 문제 해결

### 이미지가 생성되지 않을 때

1. API 키 확인
2. 네트워크 연결 확인
3. 콘솔 로그 확인

### 빌드 오류

```bash
# 캐시 삭제
rm -rf .next node_modules
npm install
npm run dev
```

### TypeScript 오류

```bash
# 타입 체크
npm run type-check
```

## 추가 개선 사항

- [ ] 생성된 만화 히스토리 저장
- [ ] 다양한 만화 스타일 선택
- [ ] 말풍선 텍스트 추가
- [ ] 소셜 미디어 공유 기능
- [ ] 사용자 피드백 시스템

## 지원

문제가 발생하면 GitHub Issues에 등록해주세요.
