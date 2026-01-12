import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '날씨별 옷차림 추천 AI',
  description: '오늘의 날씨와 기온에 맞는 완벽한 옷차림을 AI가 추천해드립니다',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
