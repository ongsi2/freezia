'use client';

import Link from 'next/link';
import { Button } from '@freezia/ui/components/button';
import { ArrowRight, LayoutDashboard } from 'lucide-react';
import { useAuthStore } from '@/stores/auth-store';

export function HeroCTA() {
  const { user } = useAuthStore();

  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in delay-400">
      <Link href="/projects">
        <Button
          size="lg"
          className="w-full sm:w-auto text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300"
        >
          프로젝트 둘러보기
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </Link>

      {user ? (
        <Link href="/dashboard">
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto text-lg px-8 py-6 rounded-full border-2 hover:bg-secondary hover:scale-105 transition-all duration-300"
          >
            <LayoutDashboard className="mr-2 h-5 w-5" />
            대시보드로 이동
          </Button>
        </Link>
      ) : (
        <Link href="/auth/register">
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto text-lg px-8 py-6 rounded-full border-2 hover:bg-secondary hover:scale-105 transition-all duration-300"
          >
            무료로 시작하기
          </Button>
        </Link>
      )}
    </div>
  );
}
