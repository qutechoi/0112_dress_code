# 날씨별 옷차림 추천 AI 👔☀️

오늘의 날씨와 기온에 맞는 완벽한 옷차림을 AI가 추천해주는 웹 애플리케이션입니다.

Google Gemini AI를 활용하여 실제 착용 가능한 패션 이미지를 생성하고, 상세한 코디 정보를 제공합니다.

## 주요 기능

- 🌤️ **날씨 선택**: 맑음, 흐림, 비, 눈, 바람 5가지 옵션
- 🌡️ **기온 선택**: 매우 추움(-10°C 이하) ~ 더움(28°C 이상) 6단계
- 👥 **성별 선택**: 남성, 여성 맞춤 추천
- 🤖 **AI 이미지 생성**: Google Gemini 2.0를 활용한 실제 옷차림 이미지
- 📋 **상세 추천**: 상의, 하의, 아우터, 신발, 악세서리 등 자세한 착용 아이템 안내
- 🎨 **컬러 추천**: 날씨와 계절에 어울리는 컬러 팔레트 제공
- 💫 **실시간 생성**: 선택한 조건에 맞춘 즉시 이미지 생성

## 기술 스택

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **AI**: Google Gemini 2.0 Flash Exp (이미지 생성) / Imagen 3.0 (fallback)
- **API**: Next.js API Routes (서버리스 함수)
- **배포**: Vercel 최적화

## 시작하기

### 1. 저장소 클론

```bash
git clone <repository-url>
cd 0112_dress_code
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

프로젝트 루트에 `.env.local` 파일을 생성하고 Google API 키를 입력하세요:

```bash
GOOGLE_API_KEY=your_google_api_key_here
```

**중요**: `.env.local` 파일은 절대 Git에 커밋하지 마세요! (이미 `.gitignore`에 포함되어 있습니다)

### 4. 개발 서버 실행

```bash
npm run dev
# 또는
yarn dev
# 또는
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

포트가 사용 중이면 자동으로 다음 포트(3001, 3002 등)로 실행됩니다.

## Google API 키 발급 방법

1. [Google AI Studio](https://aistudio.google.com/app/apikey) 접속
2. Google 계정으로 로그인
3. "Create API Key" 또는 "Get API Key" 클릭
4. 새 프로젝트 생성 또는 기존 프로젝트 선택
5. API 키 복사
6. 프로젝트의 `.env.local` 파일에 붙여넣기

**참고**: Google AI Studio는 무료 할당량을 제공하므로 테스트용으로 충분합니다.

## 사용 방법

1. 웹 페이지 접속 (http://localhost:3000)
2. **성별 선택**: 남성 👨 또는 여성 👩 버튼 클릭
3. **날씨 선택**: 오늘의 날씨 선택 (맑음 ☀️, 흐림 ☁️, 비 🌧️, 눈 ❄️, 바람 💨)
4. **기온 선택**: 현재 기온 범위 선택 (6단계)
5. **"옷차림 추천받기 ✨"** 버튼 클릭
6. AI가 생성한 옷차림 이미지와 상세 추천 확인
7. 추천 내용에는 스타일, 착용 아이템, 컬러가 포함됩니다

## 프로젝트 구조

```
0112_dress_code/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── generate-image/
│   │   │       └── route.ts        # 이미지 생성 API 엔드포인트
│   │   ├── globals.css             # 글로벌 스타일
│   │   ├── layout.tsx              # 루트 레이아웃
│   │   └── page.tsx                # 메인 페이지 (클라이언트 컴포넌트)
│   └── lib/
│       ├── gemini.ts               # Gemini API 서버 전용 모듈
│       └── types.ts                # 타입 정의 및 클라이언트 상수
├── .env.local                      # 환경 변수 (직접 생성 필요)
├── .gitignore                      # Git 제외 파일
├── next.config.js                  # Next.js 설정
├── package.json                    # 의존성 및 스크립트
├── tailwind.config.ts              # Tailwind CSS 설정
├── tsconfig.json                   # TypeScript 설정
└── README.md                       # 프로젝트 문서
```

### 주요 파일 설명

#### `src/lib/types.ts`
클라이언트에서 안전하게 사용할 수 있는 타입과 상수를 정의합니다.
- 날씨 조건 상수 (WEATHER_CONDITIONS)
- 기온 범위 상수 (TEMPERATURE_RANGES)
- 성별 옵션 상수 (GENDER_OPTIONS)
- TypeScript 타입 정의

#### `src/lib/gemini.ts`
**서버 전용 모듈**로, Google Gemini API 통합을 담당합니다.
- API 키 초기화 (브라우저에 노출되지 않음)
- 옷차림 추천 로직
- 이미지 생성 프롬프트 빌더
- Gemini API 호출 함수

#### `src/app/page.tsx`
사용자 인터페이스를 담당하는 클라이언트 컴포넌트입니다.
- 날씨/기온/성별 선택 UI
- API 호출 및 상태 관리
- 생성된 이미지 및 추천 결과 표시

#### `src/app/api/generate-image/route.ts`
서버리스 API 엔드포인트로, 이미지 생성 요청을 처리합니다.
- 클라이언트 요청 검증
- Gemini API 호출
- 이미지 및 추천 데이터 반환

## 옷차림 추천 로직

### 기온별 추천

| 기온 범위 | 온도 | 추천 아이템 |
|---------|------|-----------|
| 매우 추움 | -10°C 이하 | 두꺼운 패딩, 목도리, 장갑, 방한 부츠, 귀마개 |
| 추움 | -10°C ~ 5°C | 패딩/코트, 스웨터, 긴팔, 부츠 |
| 쌀쌀함 | 5°C ~ 15°C | 가벼운 자켓, 긴팔 셔츠, 스니커즈 |
| 선선함 | 15°C ~ 20°C | 얇은 가디건, 긴팔 티셔츠, 편한 바지 |
| 따뜻함 | 20°C ~ 28°C | 반팔 셔츠, 가벼운 바지/치마, 샌들 |
| 더움 | 28°C 이상 | 반팔/민소매, 반바지, 샌들, 선글라스 |

### 날씨별 추가 아이템

- **맑음 ☀️**: 선글라스, 밝은 컬러
- **흐림 ☁️**: 기본 아이템 유지
- **비 🌧️**: 방수 재킷, 우산, 방수 부츠
- **눈 ❄️**: 방한 장갑, 스노우 부츠, 두꺼운 외투
- **바람 💨**: 바람막이 재킷, 바람에 강한 아우터

### 성별별 차별화

#### 남성 👨
- 셔츠, 티셔츠, 스웨터
- 청바지, 면바지, 치노팬츠
- 재킷, 코트, 패딩
- 스니커즈, 로퍼, 부츠

#### 여성 👩
- 블라우스, 니트, 원피스
- 청바지, 면바지, 스커트
- 카디건, 코트, 패딩
- 스니커즈, 샌들, 부츠

각 성별에 맞는 **한국 스트릿 패션 스타일**로 이미지가 생성됩니다.

## AI 이미지 생성

이 프로젝트는 **Google Gemini 2.0 Flash Experimental** 모델을 사용하여 고품질 패션 이미지를 생성합니다.

### 주요 특징

- 🎨 **전신 포트레이트**: 머리부터 발끝까지 전체 코디 확인 가능
- 👔 **현실적인 옷차림**: 실제 착용 가능한 의류로 이미지 생성
- 🌍 **한국 스타일 최적화**: 20-30대 한국인 모델 기준
- 💰 **효율적인 비용**: Gemini API 무료 할당량 활용 가능
- ⚡ **빠른 생성 속도**: 평균 10-15초 내 이미지 생성
- 🔄 **자동 Fallback**: Gemini 2.0 실패 시 Imagen 3.0 자동 전환

### 이미지 프롬프트 구조

각 추천 옷차림에 대해 다음 정보가 포함된 상세 프롬프트를 생성합니다:

1. **캐릭터 설명**: 연령(20-30세), 성별, 체형, 헤어스타일, 표정
2. **날씨 정보**: 현재 날씨 상태 및 기온 설명
3. **착용 아이템**: 상의, 하의, 아우터, 신발, 악세서리 상세 설명
4. **컬러 팔레트**: 추천 색상 조합 (예: 베이지, 네이비, 화이트)
5. **스타일 키워드**: 전체적인 패션 스타일 (예: "Classic winter casual")
6. **배경 설정**: 날씨에 맞는 도시 배경 (비 오는 거리, 눈 내리는 풍경 등)

### 프롬프트 예시

```
Professional fashion photography, full body portrait, Korean street fashion style.

CHARACTER: A young adult Korean male, age 20-30, athletic build, short black hair, friendly face

WEATHER: 맑음 ☀️, warm, 20°C to 28°C, comfortable weather

OUTFIT:
- Top: short-sleeve shirt or polo
- Bottom: light cotton pants or shorts
- Accessories: sunglasses
- Footwear: sneakers or sandals

COLOR PALETTE: white, light blue, cream, light pink tones

STYLE: Light summer casual

SETTING: Clean modern urban background, bright daylight

Requirements:
- Full body shot from head to toe
- Professional fashion photography quality
- Clear view of all clothing items
...
```

## 기술적 특징

### 보안 고려사항

- **API 키 보호**: Gemini API 키는 서버 측에서만 사용되며 브라우저에 노출되지 않습니다
- **클라이언트/서버 분리**: `types.ts`와 `gemini.ts`를 분리하여 클라이언트에서 서버 전용 코드 import 방지
- **환경 변수**: `.env.local` 파일을 통한 안전한 키 관리

### TypeScript 완전 지원

- 모든 컴포넌트 및 함수에 엄격한 타입 정의
- 날씨, 기온, 성별에 대한 강타입 지원 (`const` assertions 사용)
- API 요청/응답에 대한 인터페이스 정의
- 컴파일 타임 타입 안전성 보장

```typescript
export type WeatherCondition = typeof WEATHER_CONDITIONS[number]['value'];
export type TemperatureRange = typeof TEMPERATURE_RANGES[number]['value'];
export type Gender = typeof GENDER_OPTIONS[number]['value'];
```

### 반응형 디자인

- **모바일 우선**: 320px부터 지원
- **태블릿**: 768px 이상 최적화
- **데스크톱**: 1024px 이상 최적화
- **Tailwind CSS**: 유틸리티 클래스 기반 스타일링
- **그라데이션 배경**: 시각적으로 매력적인 UI
- **카드 레이아웃**: 깔끔한 정보 구조

### 에러 처리 및 사용자 경험

- **로딩 상태**: 이미지 생성 중 스피너 표시
- **에러 메시지**: 사용자 친화적인 한글 에러 메시지
- **자동 Fallback**: Gemini 2.0 실패 시 Imagen 3.0으로 자동 전환
- **입력 검증**: API 수준에서 필수 파라미터 검증
- **디버그 로그**: 개발 환경에서 상세한 콘솔 로그

## 빌드 및 배포

### 프로덕션 빌드

```bash
npm run build
```

### 프로덕션 서버 실행

```bash
npm start
```

### Vercel 배포

1. [Vercel](https://vercel.com) 계정 생성
2. GitHub 저장소 연결
3. 환경 변수 `GOOGLE_API_KEY` 설정
4. 자동 배포 완료

## 트러블슈팅

### 이미지가 생성되지 않을 때

1. `.env.local` 파일의 API 키 확인
2. Google AI Studio에서 API 키 활성화 상태 확인
3. API 할당량 확인 (일일 무료 할당량 초과 여부)
4. 브라우저 콘솔에서 에러 메시지 확인

### 포트 충돌 문제

개발 서버가 자동으로 다음 사용 가능한 포트로 실행됩니다:
- 3000번 포트 사용 중 → 3001번 시도
- 3001번 포트 사용 중 → 3002번 시도

### API 키 브라우저 노출 에러

"An API Key must be set when running in a browser" 에러가 발생하면:
1. 캐시 삭제: `rm -rf .next`
2. 개발 서버 재시작: `npm run dev`

## 성능 최적화

- **서버리스 API**: Next.js API Routes를 통한 효율적인 서버 사이드 처리
- **이미지 최적화**: Base64 인코딩으로 직접 표시 (추가 요청 없음)
- **타입 안전성**: 컴파일 타임 에러 감지로 런타임 에러 방지
- **코드 분리**: 클라이언트/서버 코드 완전 분리로 번들 크기 최적화

## 향후 개선 계획

- [ ] 이미지 캐싱 기능 추가
- [ ] 좋아요/저장 기능
- [ ] 과거 추천 기록 보기
- [ ] 위치 기반 실시간 날씨 연동
- [ ] SNS 공유 기능
- [ ] 다국어 지원 (영어, 일본어 등)
- [ ] 다양한 스타일 옵션 (캐주얼, 포멀, 스트릿 등)

## 라이선스

MIT License

## 기여

이슈와 Pull Request는 언제나 환영합니다! 🙌

### 기여 방법

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 문의

프로젝트에 대한 질문이나 제안사항이 있으시면 이슈를 생성해주세요.

---

Made with ❤️ using Next.js and Google Gemini AI
