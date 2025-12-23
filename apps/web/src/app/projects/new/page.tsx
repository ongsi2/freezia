'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ProjectForm } from '@/components/projects/project-form';
import { useAuthStore } from '@/stores/auth-store';
import { Button } from '@freezia/ui/components/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { ArrowLeft, AlertCircle, LogIn, Building2 } from 'lucide-react';
import Link from 'next/link';

export default function NewProjectPage() {
  const router = useRouter();
  const { user, isInitialized } = useAuthStore();

  // Wait for auth to initialize
  if (!isInitialized) {
    return (
      <div className="container py-8 px-4">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-pulse text-muted-foreground">로딩 중...</div>
        </div>
      </div>
    );
  }

  // Not logged in
  if (!user) {
    return (
      <div className="container py-8 px-4">
        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader className="text-center">
              <LogIn className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <CardTitle>로그인이 필요합니다</CardTitle>
              <CardDescription>
                프로젝트를 등록하려면 로그인이 필요합니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Button asChild>
                <Link href="/auth/login">로그인</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/auth/register">회원가입</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Not a company user
  if (user.role !== 'COMPANY') {
    return (
      <div className="container py-8 px-4">
        <div className="max-w-md mx-auto">
          <Card className="border-amber-200 dark:border-amber-900">
            <CardHeader className="text-center">
              <Building2 className="h-12 w-12 mx-auto text-amber-600 mb-4" />
              <CardTitle>기업 회원만 이용 가능합니다</CardTitle>
              <CardDescription>
                프로젝트 등록은 기업 회원만 가능합니다.
                프리랜서 회원은 프로젝트에 지원할 수 있습니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Button asChild>
                <Link href="/projects">프로젝트 둘러보기</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/">홈으로</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <Button variant="ghost" size="sm" asChild className="mb-4">
          <Link href="/projects">
            <ArrowLeft className="h-4 w-4 mr-2" />
            프로젝트 목록
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">새 프로젝트 등록</h1>
        <p className="text-muted-foreground mt-2">
          프로젝트 정보를 입력하고 적합한 프리랜서를 찾아보세요.
        </p>
      </div>

      {/* Form */}
      <div className="max-w-3xl">
        <ProjectForm mode="create" />
      </div>
    </div>
  );
}
