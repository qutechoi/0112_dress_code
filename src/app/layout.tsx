import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '4컷 만화 생성기',
  description: '사자성어와 주제로 재미있는 4컷 만화를 AI가 만들어드립니다',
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
