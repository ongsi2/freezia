'use client';

import { useAuthStore } from '@/stores/auth-store';
import { FreelancerProfileForm } from '@/components/profile/freelancer-profile-form';
import { CompanyProfileForm } from '@/components/profile/company-profile-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { Button } from '@freezia/ui/components/button';
import { Skeleton } from '@freezia/ui/components/skeleton';
import { LogIn, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, isInitialized } = useAuthStore();

  if (!isInitialized) {
    return (
      <div className="container py-8 px-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-[600px]" />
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
              <CardDescription>프로필을 수정하려면 로그인해주세요.</CardDescription>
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
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">프로필 수정</h1>
            <p className="text-muted-foreground">
              {user.role === 'FREELANCER' ? '프리랜서 프로필을 수정하세요.' : '기업 프로필을 수정하세요.'}
            </p>
          </div>
        </div>

        {user.role === 'FREELANCER' ? (
          <FreelancerProfileForm />
        ) : user.role === 'COMPANY' ? (
          <CompanyProfileForm />
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">프로필을 수정할 수 없습니다.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
