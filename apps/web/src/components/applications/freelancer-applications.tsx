'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { Button } from '@freezia/ui/components/button';
import { Badge } from '@freezia/ui/components/badge';
import { Skeleton } from '@freezia/ui/components/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@freezia/ui/components/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@freezia/ui/components/dialog';
import { useToast } from '@/hooks/use-toast';
import { useMyApplications, useWithdrawApplication } from '@/hooks/use-applications';
import { formatCurrency, formatDate } from '@freezia/shared';
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ExternalLink,
  Trash2,
  Loader2,
  Inbox,
} from 'lucide-react';

const STATUS_CONFIG: Record<
  string,
  { label: string; icon: React.ElementType; variant: 'default' | 'secondary' | 'destructive' | 'outline'; color: string }
> = {
  PENDING: { label: '검토중', icon: Clock, variant: 'secondary', color: 'text-yellow-600' },
  REVIEWING: { label: '검토중', icon: Clock, variant: 'secondary', color: 'text-blue-600' },
  ACCEPTED: { label: '합격', icon: CheckCircle, variant: 'default', color: 'text-green-600' },
  REJECTED: { label: '불합격', icon: XCircle, variant: 'destructive', color: 'text-red-600' },
  WITHDRAWN: { label: '철회됨', icon: AlertCircle, variant: 'outline', color: 'text-gray-500' },
};

export function FreelancerApplications() {
  const { toast } = useToast();
  const { data: applications, isLoading } = useMyApplications();
  const withdrawApplication = useWithdrawApplication();

  const [withdrawDialogOpen, setWithdrawDialogOpen] = useState(false);
  const [selectedApplicationId, setSelectedApplicationId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('all');

  const handleWithdraw = async () => {
    if (!selectedApplicationId) return;

    try {
      await withdrawApplication.mutateAsync(selectedApplicationId);
      toast({
        title: '지원 철회 완료',
        description: '지원이 철회되었습니다.',
      });
      setWithdrawDialogOpen(false);
    } catch (error) {
      toast({
        title: '철회 실패',
        description: '지원 철회에 실패했습니다.',
        variant: 'destructive',
      });
    }
  };

  const openWithdrawDialog = (applicationId: string) => {
    setSelectedApplicationId(applicationId);
    setWithdrawDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-32" />
        ))}
      </div>
    );
  }

  const allApplications = applications || [];
  const pendingApplications = allApplications.filter(a => a.status === 'PENDING' || a.status === 'REVIEWING');
  const acceptedApplications = allApplications.filter(a => a.status === 'ACCEPTED');
  const rejectedApplications = allApplications.filter(a => a.status === 'REJECTED' || a.status === 'WITHDRAWN');

  const getFilteredApplications = () => {
    switch (activeTab) {
      case 'pending':
        return pendingApplications;
      case 'accepted':
        return acceptedApplications;
      case 'rejected':
        return rejectedApplications;
      default:
        return allApplications;
    }
  };

  const filteredApplications = getFilteredApplications();

  return (
    <>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">전체 ({allApplications.length})</TabsTrigger>
          <TabsTrigger value="pending">검토중 ({pendingApplications.length})</TabsTrigger>
          <TabsTrigger value="accepted">합격 ({acceptedApplications.length})</TabsTrigger>
          <TabsTrigger value="rejected">불합격/철회 ({rejectedApplications.length})</TabsTrigger>
        </TabsList>

        <div className="mt-6">
          {filteredApplications.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Inbox className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">지원 내역이 없습니다.</p>
                <Button className="mt-4" asChild>
                  <Link href="/projects">프로젝트 찾아보기</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {filteredApplications.map(application => {
                const status = STATUS_CONFIG[application.status] || STATUS_CONFIG.PENDING;
                const StatusIcon = status.icon;

                return (
                  <Card key={application.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start gap-3">
                            <div className={`mt-1 ${status.color}`}>
                              <StatusIcon className="h-5 w-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <Link
                                  href={`/projects/${application.projectId}`}
                                  className="font-semibold text-lg hover:text-primary truncate"
                                >
                                  {application.project?.title || '프로젝트'}
                                </Link>
                                <Badge variant={status.variant}>{status.label}</Badge>
                              </div>
                              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                                <span>{application.project?.company?.user?.name || '기업'}</span>
                                <span>지원일: {formatDate(application.createdAt)}</span>
                              </div>
                              {application.proposedBudget && (
                                <p className="mt-2 text-sm">
                                  제안 금액: <span className="font-medium">{formatCurrency(application.proposedBudget)}</span>
                                </p>
                              )}
                              {application.coverLetter && (
                                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                                  {application.coverLetter}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 ml-8 md:ml-0">
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/projects/${application.projectId}`}>
                              <ExternalLink className="h-4 w-4 mr-1" />
                              상세보기
                            </Link>
                          </Button>
                          {(application.status === 'PENDING' || application.status === 'REVIEWING') && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-destructive hover:text-destructive"
                              onClick={() => openWithdrawDialog(application.id)}
                            >
                              <Trash2 className="h-4 w-4 mr-1" />
                              철회
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </Tabs>

      {/* Withdraw Confirmation Dialog */}
      <Dialog open={withdrawDialogOpen} onOpenChange={setWithdrawDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>지원 철회</DialogTitle>
            <DialogDescription>정말로 이 프로젝트에 대한 지원을 철회하시겠습니까? 이 작업은 되돌릴 수 없습니다.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setWithdrawDialogOpen(false)}>
              취소
            </Button>
            <Button
              variant="destructive"
              onClick={handleWithdraw}
              disabled={withdrawApplication.isPending}
            >
              {withdrawApplication.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4 mr-2" />
              )}
              철회하기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
