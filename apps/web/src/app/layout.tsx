import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@freezia/ui/globals.css';
import { Providers } from '@/components/providers';
import { Header } from '@/components/layout/header';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Freezia - AI 기반 프리랜서 매칭 플랫폼',
    template: '%s | Freezia',
  },
  description: 'AI가 매칭하는 프리랜서 구인구직 플랫폼. 24시간 내 최적의 프리랜서를 찾아드립니다.',
  keywords: ['프리랜서', '외주', '개발자', 'IT', '매칭', '구인구직'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="relative min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
          </div>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
