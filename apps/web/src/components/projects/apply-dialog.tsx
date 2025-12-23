'use client';

import { useState } from 'react';
import { Button } from '@freezia/ui/components/button';
import { Input } from '@freezia/ui/components/input';
import { Label } from '@freezia/ui/components/label';
import { Textarea } from '@freezia/ui/components/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@freezia/ui/components/dialog';
import { useApplyToProject } from '@/hooks/use-applications';
import { useAuthStore } from '@/stores/auth-store';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Send } from 'lucide-react';

interface ApplyDialogProps {
  projectId: string;
  projectTitle: string;
  projectBudget: number;
  projectDuration: number;
}

export function ApplyDialog({
  projectId,
  projectTitle,
  projectBudget,
  projectDuration,
}: ApplyDialogProps) {
  const [open, setOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [proposedBudget, setProposedBudget] = useState<string>(String(projectBudget));
  const [proposedDuration, setProposedDuration] = useState<string>(String(projectDuration));

  const { user } = useAuthStore();
  const { toast } = useToast();
  const applyMutation = useApplyToProject();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!coverLetter.trim()) {
      toast({
        title: '오류',
        description: '자기소개서를 작성해주세요.',
        variant: 'destructive',
      });
      return;
    }

    try {
      await applyMutation.mutateAsync({
        projectId,
        coverLetter,
        proposedBudget: proposedBudget ? Number(proposedBudget) : undefined,
        proposedDuration: proposedDuration ? Number(proposedDuration) : undefined,
      });

      toast({
        title: '지원 완료',
        description: '프로젝트에 성공적으로 지원했습니다.',
      });

      setOpen(false);
      setCoverLetter('');
    } catch (error: any) {
      toast({
        title: '지원 실패',
        description: error.response?.data?.message || '지원 중 오류가 발생했습니다.',
        variant: 'destructive',
      });
    }
  };

  if (!user) {
    return (
      <Button asChild>
        <a href="/auth/login">로그인 후 지원하기</a>
      </Button>
    );
  }

  if (user.role !== 'FREELANCER') {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full">
          <Send className="h-4 w-4 mr-2" />
          프로젝트 지원하기
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>프로젝트 지원</DialogTitle>
          <DialogDescription>{projectTitle}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="coverLetter">자기소개서 *</Label>
            <Textarea
              id="coverLetter"
              placeholder="프로젝트에 지원하는 이유와 본인의 경험, 역량을 설명해주세요..."
              value={coverLetter}
              onChange={e => setCoverLetter(e.target.value)}
              rows={6}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground">
              최소 50자 이상 작성해주세요 ({coverLetter.length}자)
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="proposedBudget">제안 금액 (원)</Label>
              <Input
                id="proposedBudget"
                type="number"
                placeholder="희망 금액"
                value={proposedBudget}
                onChange={e => setProposedBudget(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="proposedDuration">예상 기간 (일)</Label>
              <Input
                id="proposedDuration"
                type="number"
                placeholder="예상 소요 기간"
                value={proposedDuration}
                onChange={e => setProposedDuration(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button type="submit" disabled={applyMutation.isPending}>
              {applyMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              지원하기
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
