'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { Button } from '@freezia/ui/components/button';
import { Badge } from '@freezia/ui/components/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@freezia/ui/components/avatar';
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
import { useReceivedApplications, useUpdateApplicationStatus } from '@/hooks/use-applications';
import { formatCurrency, formatDate } from '@freezia/shared';
import {
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ExternalLink,
  Loader2,
  Inbox,
  User,
  Briefcase,
  Star,
} from 'lucide-react';

const STATUS_CONFIG: Record<
  string,
  { label: string; icon: React.ElementType; variant: 'default' | 'secondary' | 'destructive' | 'outline'; color: string }
> = {
  PENDING: { label: '검토 대기', icon: Clock, variant: 'secondary', color: 'text-yellow-600' },
  REVIEWING: { label: '검토중', icon: Clock, variant: 'secondary', color: 'text-blue-600' },
  ACCEPTED: { label: '수락됨', icon: CheckCircle, variant: 'default', color: 'text-green-600' },
  REJECTED: { label: '거절됨', icon: XCircle, variant: 'destructive', color: 'text-red-600' },
  WITHDRAWN: { label: '철회됨', icon: AlertCircle, variant: 'outline', color: 'text-gray-500' },
};

export function CompanyApplications() {
  const { toast } = useToast();
  const { data: applications, isLoading } = useReceivedApplications();
  const updateStatus = useUpdateApplicationStatus();

  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<{
    id: string;
    action: 'ACCEPTED' | 'REJECTED';
    freelancerName: string;
    projectTitle: string;
  } | null>(null);
  const [activeTab, setActiveTab] = useState('pending');

  const handleStatusUpdate = async () => {
    if (!selectedApplication) return;

    try {
      await updateStatus.mutateAsync({
        applicationId: selectedApplication.id,
        status: selectedApplication.action,
      });
      toast({
        title: selectedApplication.action === 'ACCEPTED' ? '지원 수락' : '지원 거절',
        description:
          selectedApplication.action === 'ACCEPTED'
            ? `${selectedApplication.freelancerName}님의 지원을 수락했습니다.`
            : `${selectedApplication.freelancerName}님의 지원을 거절했습니다.`,
      });
      setActionDialogOpen(false);
    } catch (error) {
      toast({
        title: '처리 실패',
        description: '지원 상태 변경에 실패했습니다.',
        variant: 'destructive',
      });
    }
  };

  const openActionDialog = (
    applicationId: string,
    action: 'ACCEPTED' | 'REJECTED',
    freelancerName: string,
    projectTitle: string
  ) => {
    setSelectedApplication({ id: applicationId, action, freelancerName, projectTitle });
    setActionDialogOpen(true);
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-40" />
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

  // Group by project
  const groupedByProject = filteredApplications.reduce(
    (acc, app) => {
      const projectId = app.project.id;
      if (!acc[projectId]) {
        acc[projectId] = {
          project: app.project,
          applications: [],
        };
      }
      acc[projectId].applications.push(app);
      return acc;
    },
    {} as Record<string, { project: typeof filteredApplications[0]['project']; applications: typeof filteredApplications }>
  );

  return (
    <>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="pending">검토 대기 ({pendingApplications.length})</TabsTrigger>
          <TabsTrigger value="accepted">수락됨 ({acceptedApplications.length})</TabsTrigger>
          <TabsTrigger value="rejected">거절됨 ({rejectedApplications.length})</TabsTrigger>
          <TabsTrigger value="all">전체 ({allApplications.length})</TabsTrigger>
        </TabsList>

        <div className="mt-6">
          {Object.keys(groupedByProject).length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Inbox className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  {activeTab === 'pending' ? '검토 대기중인 지원이 없습니다.' : '지원 내역이 없습니다.'}
                </p>
                <Button className="mt-4" asChild>
                  <Link href="/projects/new">새 프로젝트 등록</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {Object.values(groupedByProject).map(({ project, applications: projectApps }) => (
                <Card key={project.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">
                          <Link href={`/projects/${project.id}`} className="hover:text-primary">
                            {project.title}
                          </Link>
                        </CardTitle>
                        <CardDescription>
                          예산: {formatCurrency(project.budget)} | 지원자 {projectApps.length}명
                        </CardDescription>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/projects/${project.id}`}>
                          <ExternalLink className="h-4 w-4 mr-1" />
                          프로젝트 보기
                        </Link>
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {projectApps.map(application => {
                        const status = STATUS_CONFIG[application.status] || STATUS_CONFIG.PENDING;
                        const StatusIcon = status.icon;
                        const freelancer = application.freelancer;

                        return (
                          <div
                            key={application.id}
                            className="flex flex-col md:flex-row md:items-center gap-4 p-4 border rounded-lg"
                          >
                            <div className="flex items-center gap-4 flex-1">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={freelancer.user.avatar || undefined} />
                                <AvatarFallback>{freelancer.user.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <Link
                                    href={`/freelancers/${freelancer.id}`}
                                    className="font-semibold hover:text-primary"
                                  >
                                    {freelancer.user.name}
                                  </Link>
                                  <Badge variant={status.variant} className="text-xs">
                                    {status.label}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">{freelancer.title}</p>
                                <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <Briefcase className="h-3 w-3" />
                                    {freelancer.experience}년 경력
                                  </span>
                                  {freelancer.hourlyRate && (
                                    <span>시급 {formatCurrency(freelancer.hourlyRate)}</span>
                                  )}
                                  <span>지원일: {formatDate(application.createdAt)}</span>
                                </div>
                                {freelancer.skills.length > 0 && (
                                  <div className="flex flex-wrap gap-1 mt-2">
                                    {freelancer.skills.slice(0, 5).map(({ skill }) => (
                                      <Badge key={skill.id} variant="outline" className="text-xs">
                                        {skill.name}
                                      </Badge>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-col gap-2 md:items-end">
                              {application.proposedBudget && (
                                <p className="text-sm">
                                  제안 금액: <span className="font-semibold">{formatCurrency(application.proposedBudget)}</span>
                                </p>
                              )}
                              {(application.status === 'PENDING' || application.status === 'REVIEWING') && (
                                <div className="flex items-center gap-2">
                                  <Button
                                    size="sm"
                                    onClick={() =>
                                      openActionDialog(
                                        application.id,
                                        'ACCEPTED',
                                        freelancer.user.name,
                                        project.title
                                      )
                                    }
                                  >
                                    <CheckCircle className="h-4 w-4 mr-1" />
                                    수락
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() =>
                                      openActionDialog(
                                        application.id,
                                        'REJECTED',
                                        freelancer.user.name,
                                        project.title
                                      )
                                    }
                                  >
                                    <XCircle className="h-4 w-4 mr-1" />
                                    거절
                                  </Button>
                                </div>
                              )}
                              <Button variant="ghost" size="sm" asChild>
                                <Link href={`/freelancers/${freelancer.id}`}>
                                  <User className="h-4 w-4 mr-1" />
                                  프로필 보기
                                </Link>
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </Tabs>

      {/* Action Confirmation Dialog */}
      <Dialog open={actionDialogOpen} onOpenChange={setActionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedApplication?.action === 'ACCEPTED' ? '지원 수락' : '지원 거절'}
            </DialogTitle>
            <DialogDescription>
              {selectedApplication?.action === 'ACCEPTED' ? (
                <>
                  <strong>{selectedApplication?.freelancerName}</strong>님을{' '}
                  <strong>{selectedApplication?.projectTitle}</strong> 프로젝트에 수락하시겠습니까?
                </>
              ) : (
                <>
                  <strong>{selectedApplication?.freelancerName}</strong>님의{' '}
                  <strong>{selectedApplication?.projectTitle}</strong> 프로젝트 지원을 거절하시겠습니까?
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setActionDialogOpen(false)}>
              취소
            </Button>
            <Button
              variant={selectedApplication?.action === 'ACCEPTED' ? 'default' : 'destructive'}
              onClick={handleStatusUpdate}
              disabled={updateStatus.isPending}
            >
              {updateStatus.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : selectedApplication?.action === 'ACCEPTED' ? (
                <CheckCircle className="h-4 w-4 mr-2" />
              ) : (
                <XCircle className="h-4 w-4 mr-2" />
              )}
              {selectedApplication?.action === 'ACCEPTED' ? '수락하기' : '거절하기'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
