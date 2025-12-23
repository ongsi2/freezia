'use client';

import { useAuthStore } from '@/stores/auth-store';
import { FreelancerApplications } from '@/components/applications/freelancer-applications';
import { CompanyApplications } from '@/components/applications/company-applications';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { Button } from '@freezia/ui/components/button';
import { Skeleton } from '@freezia/ui/components/skeleton';
import { LogIn, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ApplicationsPage() {
  const { user, isInitialized } = useAuthStore();

  if (!isInitialized) {
    return (
      <div className="container py-8 px-4">
        <div className="max-w-5xl mx-auto space-y-6">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-[400px]" />
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container py-8 px-4">
        <div className="max-w-md mx-auto mt-20">
          <Card>
            <CardHeader className="text-center">
              <LogIn className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <CardTitle>로그인이 필요합니다</CardTitle>
              <CardDescription>지원 내역을 확인하려면 로그인해주세요.</CardDescription>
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

  return (
    <div className="container py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">
              {user.role === 'FREELANCER' ? '내 지원 현황' : '받은 지원'}
            </h1>
            <p className="text-muted-foreground">
              {user.role === 'FREELANCER'
                ? '프로젝트에 지원한 내역을 확인하세요.'
                : '프로젝트에 지원한 프리랜서를 확인하고 관리하세요.'}
            </p>
          </div>
        </div>

        {user.role === 'FREELANCER' ? (
          <FreelancerApplications />
        ) : user.role === 'COMPANY' ? (
          <CompanyApplications />
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">지원 내역을 확인할 수 없습니다.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
