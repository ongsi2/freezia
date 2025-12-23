'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';
import { FreelancerDashboard } from '@/components/dashboard/freelancer-dashboard';
import { CompanyDashboard } from '@/components/dashboard/company-dashboard';
import { EmailVerificationBanner } from '@/components/auth/email-verification-banner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { Button } from '@freezia/ui/components/button';
import { Skeleton } from '@freezia/ui/components/skeleton';
import { LogIn } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, isInitialized } = useAuthStore();

  // Loading state
  if (!isInitialized) {
    return (
      <div className="container py-8 px-4">
        <div className="space-y-6">
          <div>
            <Skeleton className="h-8 w-64 mb-2" />
            <Skeleton className="h-5 w-48" />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
          </div>
        </div>
      </div>
    );
  }

  // Not logged in
  if (!user) {
    return (
      <div className="container py-8 px-4">
        <div className="max-w-md mx-auto mt-20">
          <Card>
            <CardHeader className="text-center">
              <LogIn className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <CardTitle>로그인이 필요합니다</CardTitle>
              <CardDescription>대시보드를 이용하려면 로그인해주세요.</CardDescription>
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
      <EmailVerificationBanner />
      {user.role === 'FREELANCER' ? (
        <FreelancerDashboard user={user} />
      ) : user.role === 'COMPANY' ? (
        <CompanyDashboard user={user} />
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">대시보드를 표시할 수 없습니다.</p>
          <p className="text-sm text-muted-foreground mt-2">
            프리랜서 또는 기업 회원으로 가입해주세요.
          </p>
        </div>
      )}
    </div>
  );
}
