'use client';

import { use } from 'react';
import Link from 'next/link';
import { useProject } from '@/hooks/use-projects';
import { ProjectDetailSkeleton } from '@/components/projects/project-detail-skeleton';
import { ApplyDialog } from '@/components/projects/apply-dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { Badge } from '@freezia/ui/components/badge';
import { Button } from '@freezia/ui/components/button';
import { Avatar, AvatarFallback, AvatarImage } from '@freezia/ui/components/avatar';
import { Separator } from '@freezia/ui/components/separator';
import { formatCurrency, formatDate, formatRelativeDate } from '@freezia/shared';
import {
  ArrowLeft,
  MapPin,
  Clock,
  Users,
  Eye,
  Calendar,
  Banknote,
  Timer,
  Building2,
  Share2,
  Bookmark,
  AlertCircle,
} from 'lucide-react';

const WORK_TYPE_LABELS: Record<string, string> = {
  REMOTE: '원격 근무',
  ONSITE: '상주 근무',
  HYBRID: '혼합 근무',
};

const BUDGET_TYPE_LABELS: Record<string, string> = {
  FIXED: '고정가',
  HOURLY: '시간당',
  MONTHLY: '월정액',
};

const STATUS_CONFIG: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  DRAFT: { label: '임시저장', variant: 'secondary' },
  OPEN: { label: '모집중', variant: 'default' },
  IN_PROGRESS: { label: '진행중', variant: 'outline' },
  COMPLETED: { label: '완료', variant: 'secondary' },
  CANCELLED: { label: '취소됨', variant: 'destructive' },
};

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = use(params);
  const { data: project, isLoading, error } = useProject(id);

  if (isLoading) {
    return <ProjectDetailSkeleton />;
  }

  if (error || !project) {
    return (
      <div className="container py-8 px-4">
        <div className="text-center py-12">
          <AlertCircle className="h-12 w-12 mx-auto text-destructive mb-4" />
          <h2 className="text-xl font-semibold mb-2">프로젝트를 찾을 수 없습니다</h2>
          <p className="text-muted-foreground mb-4">
            요청하신 프로젝트가 존재하지 않거나 삭제되었습니다.
          </p>
          <Button asChild>
            <Link href="/projects">프로젝트 목록으로</Link>
          </Button>
        </div>
      </div>
    );
  }

  const companyName = project.company?.user?.name || project.company?.name || '기업';
  const companyInitial = companyName.charAt(0);
  const statusConfig = STATUS_CONFIG[project.status] || STATUS_CONFIG.DRAFT;

  return (
    <div className="container py-8 px-4">
      {/* Back Button */}
      <Button variant="ghost" size="sm" asChild className="mb-6">
        <Link href="/projects">
          <ArrowLeft className="h-4 w-4 mr-2" />
          프로젝트 목록
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-4">
              <h1 className="text-2xl md:text-3xl font-bold">{project.title}</h1>
              <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <Link href={`/companies/${project.company.id}`} className="flex items-center gap-2 hover:underline">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={project.company?.user?.avatar || undefined} />
                  <AvatarFallback>{companyInitial}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{companyName}</p>
                  <p className="text-sm text-muted-foreground">기업</p>
                </div>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {formatRelativeDate(new Date(project.createdAt))}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="h-4 w-4" />
                조회 {project.viewCount}
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                지원 {project._count.applications}명
              </span>
              {project.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {project.location}
                </span>
              )}
            </div>
          </div>

          <Separator />

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>프로젝트 설명</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <p className="whitespace-pre-wrap">{project.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>요구 기술</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {project.skills.map(({ skill }) => (
                  <Badge key={skill.id} variant="outline" className="text-sm py-1 px-3">
                    {skill.name}
                  </Badge>
                ))}
              </div>
              {project.skills.length === 0 && (
                <p className="text-muted-foreground text-sm">등록된 기술 스택이 없습니다.</p>
              )}
            </CardContent>
          </Card>

          {/* Company Info */}
          <Card>
            <CardHeader>
              <CardTitle>기업 정보</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-start gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={project.company?.user?.avatar || undefined} />
                  <AvatarFallback className="text-xl">{companyInitial}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{companyName}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {project.company?.name || '기업 정보가 등록되지 않았습니다.'}
                  </p>
                  <Button variant="outline" size="sm" className="mt-3" asChild>
                    <Link href={`/companies/${project.company.id}`}>
                      <Building2 className="h-4 w-4 mr-2" />
                      기업 프로필 보기
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Project Info Card */}
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>프로젝트 정보</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Banknote className="h-4 w-4" />
                  예산
                </span>
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(project.budget)}</p>
                  <p className="text-xs text-muted-foreground">
                    {BUDGET_TYPE_LABELS[project.budgetType]}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Timer className="h-4 w-4" />
                  예상 기간
                </span>
                <p className="font-semibold">{project.duration}일</p>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  근무 형태
                </span>
                <Badge variant="secondary">{WORK_TYPE_LABELS[project.workType]}</Badge>
              </div>

              {project.deadline && (
                <>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      마감일
                    </span>
                    <p className="font-semibold">{formatDate(new Date(project.deadline))}</p>
                  </div>
                </>
              )}

              <Separator />

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  현재 지원자
                </span>
                <p className="font-semibold">{project._count.applications}명</p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          {project.status === 'OPEN' && (
            <ApplyDialog
              projectId={project.id}
              projectTitle={project.title}
              projectBudget={project.budget}
              projectDuration={project.duration}
            />
          )}

          <div className="flex gap-2">
            <Button variant="outline" className="flex-1">
              <Bookmark className="h-4 w-4 mr-2" />
              저장
            </Button>
            <Button variant="outline" className="flex-1">
              <Share2 className="h-4 w-4 mr-2" />
              공유
            </Button>
          </div>

          {/* Warning */}
          {project.status !== 'OPEN' && (
            <Card className="border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-amber-800 dark:text-amber-200">
                      모집이 마감된 프로젝트입니다
                    </p>
                    <p className="text-amber-700 dark:text-amber-300 mt-1">
                      현재 이 프로젝트는 지원을 받지 않습니다.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
