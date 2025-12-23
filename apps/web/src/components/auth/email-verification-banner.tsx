'use client';

import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Alert, AlertDescription } from '@freezia/ui/components/alert';
import { Button } from '@freezia/ui/components/button';
import { Mail, X, Loader2, CheckCircle2 } from 'lucide-react';
import { api } from '@/lib/api';
import { useAuthStore } from '@/stores/auth-store';

interface VerificationStatus {
  emailVerified: boolean;
  verifiedAt: string | null;
}

export function EmailVerificationBanner() {
  const { isAuthenticated } = useAuthStore();
  const [dismissed, setDismissed] = useState(false);
  const [resent, setResent] = useState(false);

  const { data: status, isLoading } = useQuery({
    queryKey: ['email-verification-status'],
    queryFn: async () => {
      return api.get<VerificationStatus>('/auth/verification-status');
    },
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const resendMutation = useMutation({
    mutationFn: async () => {
      return api.post<{ message: string }>('/auth/resend-verification');
    },
    onSuccess: () => {
      setResent(true);
    },
  });

  // Don't show if not authenticated, loading, verified, or dismissed
  if (!isAuthenticated || isLoading || status?.emailVerified || dismissed) {
    return null;
  }

  if (resent) {
    return (
      <Alert className="mb-4 border-emerald-500/20 bg-emerald-500/5">
        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
        <AlertDescription className="flex items-center justify-between">
          <span className="text-emerald-700 dark:text-emerald-400">
            인증 이메일이 재발송되었습니다. 이메일을 확인해주세요.
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDismissed(true)}
            className="h-6 w-6 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert className="mb-4 border-amber-500/20 bg-amber-500/5">
      <Mail className="h-4 w-4 text-amber-500" />
      <AlertDescription className="flex items-center justify-between flex-wrap gap-2">
        <span className="text-amber-700 dark:text-amber-400">
          이메일 인증이 완료되지 않았습니다. 이메일을 확인해주세요.
        </span>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => resendMutation.mutate()}
            disabled={resendMutation.isPending}
            className="h-7 text-xs"
          >
            {resendMutation.isPending ? (
              <>
                <Loader2 className="mr-1 h-3 w-3 animate-spin" />
                발송 중...
              </>
            ) : (
              '인증 메일 재발송'
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDismissed(true)}
            className="h-7 w-7 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}
