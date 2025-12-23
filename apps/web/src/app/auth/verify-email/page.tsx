'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { Button } from '@freezia/ui/components/button';
import { CheckCircle2, XCircle, Loader2, Mail } from 'lucide-react';
import { api } from '@/lib/api';

type VerificationState = 'loading' | 'success' | 'error' | 'no-token';

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get('token');

  const [state, setState] = useState<VerificationState>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) {
      setState('no-token');
      return;
    }

    const verifyEmail = async () => {
      try {
        const response = await api.post<{ message: string }>(`/auth/verify-email?token=${token}`);
        setState('success');
        setMessage(response.message);
      } catch (error: any) {
        setState('error');
        setMessage(error.response?.data?.message || '이메일 인증에 실패했습니다.');
      }
    };

    verifyEmail();
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            {state === 'loading' && (
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Loader2 className="h-8 w-8 text-primary animate-spin" />
              </div>
            )}
            {state === 'success' && (
              <div className="h-16 w-16 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-emerald-500" />
              </div>
            )}
            {state === 'error' && (
              <div className="h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center">
                <XCircle className="h-8 w-8 text-destructive" />
              </div>
            )}
            {state === 'no-token' && (
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                <Mail className="h-8 w-8 text-muted-foreground" />
              </div>
            )}
          </div>
          <CardTitle className="text-2xl">
            {state === 'loading' && '이메일 인증 중...'}
            {state === 'success' && '인증 완료!'}
            {state === 'error' && '인증 실패'}
            {state === 'no-token' && '잘못된 접근'}
          </CardTitle>
          <CardDescription className="mt-2">
            {state === 'loading' && '잠시만 기다려주세요.'}
            {state === 'success' && message}
            {state === 'error' && message}
            {state === 'no-token' && '인증 토큰이 없습니다. 이메일의 인증 링크를 다시 확인해주세요.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {state === 'success' && (
            <>
              <Button onClick={() => router.push('/dashboard')} className="w-full">
                대시보드로 이동
              </Button>
              <Button variant="outline" onClick={() => router.push('/')} className="w-full">
                홈으로 이동
              </Button>
            </>
          )}
          {state === 'error' && (
            <>
              <Button onClick={() => router.push('/dashboard')} className="w-full">
                대시보드에서 재발송
              </Button>
              <Button variant="outline" onClick={() => router.push('/auth/login')} className="w-full">
                다시 로그인
              </Button>
            </>
          )}
          {state === 'no-token' && (
            <Button onClick={() => router.push('/auth/login')} className="w-full">
              로그인 페이지로 이동
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
