'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@freezia/ui/components/button';
import { Input } from '@freezia/ui/components/input';
import { Label } from '@freezia/ui/components/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { toast } from '@/hooks/use-toast';
import { useState } from 'react';
import { useAuthStore } from '@/stores/auth-store';

const RegisterFormSchema = z
  .object({
    email: z.string().email('유효한 이메일을 입력해주세요'),
    password: z.string().min(8, '비밀번호는 8자 이상이어야 합니다'),
    confirmPassword: z.string(),
    name: z.string().min(2, '이름은 2자 이상이어야 합니다'),
    role: z.enum(['FREELANCER', 'COMPANY']),
    companyName: z.string().optional(),
    businessNumber: z.string().optional(),
    agreeTerms: z.boolean().refine(val => val === true, {
      message: '이용약관에 동의해주세요',
    }),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: '비밀번호가 일치하지 않습니다',
    path: ['confirmPassword'],
  })
  .refine(data => {
    if (data.role === 'COMPANY') {
      return data.companyName && data.companyName.length >= 2;
    }
    return true;
  }, {
    message: '회사명은 2자 이상이어야 합니다',
    path: ['companyName'],
  })
  .refine(data => {
    if (data.role === 'COMPANY' && data.businessNumber) {
      // 사업자등록번호 형식 검증: 000-00-00000
      const regex = /^\d{3}-\d{2}-\d{5}$/;
      return regex.test(data.businessNumber);
    }
    return true;
  }, {
    message: '사업자등록번호 형식이 올바르지 않습니다 (예: 123-45-67890)',
    path: ['businessNumber'],
  });

type RegisterFormInput = z.infer<typeof RegisterFormSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const registerUser = useAuthStore(state => state.register);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormInput>({
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: {
      role: 'FREELANCER',
      agreeTerms: false,
    },
  });

  const selectedRole = watch('role');

  const onSubmit = async (data: RegisterFormInput) => {
    setIsLoading(true);
    try {
      await registerUser({
        email: data.email,
        password: data.password,
        name: data.name,
        role: data.role,
        ...(data.role === 'COMPANY' && {
          companyName: data.companyName,
          businessNumber: data.businessNumber,
        }),
      });
      toast({
        title: '회원가입 성공',
        description: '인증 메일이 발송되었습니다. 이메일을 확인해주세요.',
      });
      router.push('/dashboard');
    } catch (error: any) {
      const message = error.response?.data?.message || '회원가입에 실패했습니다. 다시 시도해주세요.';
      toast({
        title: '회원가입 실패',
        description: message,
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold text-center">회원가입</CardTitle>
          <CardDescription className="text-center">Freezia에 가입하고 프로젝트를 시작하세요</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Role Selection */}
            <div className="space-y-2">
              <Label>가입 유형</Label>
              <div className="grid grid-cols-2 gap-4">
                <label
                  className={`flex flex-col items-center justify-center p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedRole === 'FREELANCER'
                      ? 'border-primary bg-primary/5'
                      : 'border-input hover:border-primary/50'
                  }`}
                >
                  <input type="radio" value="FREELANCER" {...register('role')} className="sr-only" />
                  <span className="text-2xl mb-1">💼</span>
                  <span className="font-medium">프리랜서</span>
                  <span className="text-xs text-muted-foreground">프로젝트를 찾고 있어요</span>
                </label>
                <label
                  className={`flex flex-col items-center justify-center p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedRole === 'COMPANY' ? 'border-primary bg-primary/5' : 'border-input hover:border-primary/50'
                  }`}
                >
                  <input type="radio" value="COMPANY" {...register('role')} className="sr-only" />
                  <span className="text-2xl mb-1">🏢</span>
                  <span className="font-medium">기업</span>
                  <span className="text-xs text-muted-foreground">인재를 찾고 있어요</span>
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">{selectedRole === 'COMPANY' ? '담당자명' : '이름'}</Label>
              <Input id="name" placeholder="홍길동" {...register('name')} disabled={isLoading} />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>

            {/* Company specific fields */}
            {selectedRole === 'COMPANY' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="companyName">회사명 *</Label>
                  <Input id="companyName" placeholder="주식회사 프리지아" {...register('companyName')} disabled={isLoading} />
                  {errors.companyName && <p className="text-sm text-destructive">{errors.companyName.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="businessNumber">사업자등록번호</Label>
                  <Input
                    id="businessNumber"
                    placeholder="123-45-67890"
                    {...register('businessNumber')}
                    disabled={isLoading}
                  />
                  <p className="text-xs text-muted-foreground">선택사항 (세금계산서 발행 시 필요)</p>
                  {errors.businessNumber && <p className="text-sm text-destructive">{errors.businessNumber.message}</p>}
                </div>
              </>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                {...register('email')}
                disabled={isLoading}
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">비밀번호</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                {...register('password')}
                disabled={isLoading}
              />
              {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">비밀번호 확인</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                {...register('confirmPassword')}
                disabled={isLoading}
              />
              {errors.confirmPassword && (
                <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>
              )}
            </div>

            <div className="flex items-start space-x-2">
              <input
                type="checkbox"
                id="agreeTerms"
                {...register('agreeTerms')}
                className="mt-1 rounded border-input"
                disabled={isLoading}
              />
              <label htmlFor="agreeTerms" className="text-sm text-muted-foreground">
                <Link href="/terms" className="text-primary hover:underline">
                  이용약관
                </Link>
                과{' '}
                <Link href="/privacy" className="text-primary hover:underline">
                  개인정보처리방침
                </Link>
                에 동의합니다
              </label>
            </div>
            {errors.agreeTerms && <p className="text-sm text-destructive">{errors.agreeTerms.message}</p>}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? '가입 중...' : '회원가입'}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-sm text-muted-foreground text-center">
            이미 계정이 있으신가요?{' '}
            <Link href="/auth/login" className="text-primary hover:underline font-medium">
              로그인
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
