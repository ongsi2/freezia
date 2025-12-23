'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@freezia/ui/components/card';
import { Button } from '@freezia/ui/components/button';
import { Badge } from '@freezia/ui/components/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@freezia/ui/components/avatar';
import { StatsCard } from './stats-card';
import { formatCurrency } from '@freezia/shared';
import {
  Briefcase,
  Users,
  FileText,
  DollarSign,
  Plus,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

interface CompanyDashboardProps {
  user: {
    name: string;
    email: string;
  };
}

// Mock data - in real app, fetch from API
const mockStats = {
  activeProjects: 5,
  totalApplications: 47,
  completedProjects: 23,
  totalSpent: 180000000,
};

const mockProjects = [
  {
    id: '1',
    title: 'React 웹 애플리케이션 개발',
    status: 'OPEN',
    applications: 12,
    createdAt: '2025-12-18T10:00:00Z',
  },
  {
    id: '2',
    title: 'Node.js API 서버 구축',
    status: 'IN_PROGRESS',
    applications: 8,
    createdAt: '2025-12-15T14:00:00Z',
  },
  {
    id: '3',
    title: 'Flutter 모바일 앱 개발',
    status: 'OPEN',
    applications: 15,
    createdAt: '2025-12-12T09:00:00Z',
  },
];

const mockApplicants = [
  {
    id: '1',
    projectTitle: 'React 웹 애플리케이션 개발',
    freelancer: { name: '김개발', avatar: null },
    proposedBudget: 4500000,
    createdAt: '2025-12-19T08:00:00Z',
  },
  {
    id: '2',
    projectTitle: 'React 웹 애플리케이션 개발',
    freelancer: { name: '이프론트', avatar: null },
    proposedBudget: 5000000,
    createdAt: '2025-12-18T16:00:00Z',
  },
  {
    id: '3',
    projectTitle: 'Node.js API 서버 구축',
    freelancer: { name: '박백엔드', avatar: null },
    proposedBudget: 3200000,
    createdAt: '2025-12-18T12:00:00Z',
  },
];

const statusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' }> = {
  DRAFT: { label: '임시저장', variant: 'secondary' },
  OPEN: { label: '모집중', variant: 'default' },
  IN_PROGRESS: { label: '진행중', variant: 'outline' },
  COMPLETED: { label: '완료', variant: 'secondary' },
};

export function CompanyDashboard({ user }: CompanyDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">안녕하세요, {user.name}님!</h1>
          <p className="text-muted-foreground">프로젝트를 관리하고 최고의 프리랜서를 찾아보세요.</p>
        </div>
        <Button asChild>
          <Link href="/projects/new">
            <Plus className="h-4 w-4 mr-2" />
            새 프로젝트 등록
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="진행중인 프로젝트"
          value={mockStats.activeProjects}
          description="모집중 + 진행중"
          icon={Briefcase}
        />
        <StatsCard
          title="받은 지원"
          value={mockStats.totalApplications}
          description="검토 대기중"
          icon={Users}
        />
        <StatsCard
          title="완료한 프로젝트"
          value={mockStats.completedProjects}
          description="총 프로젝트 수"
          icon={FileText}
        />
        <StatsCard
          title="총 집행 금액"
          value={formatCurrency(mockStats.totalSpent)}
          description="누적 결제금"
          icon={DollarSign}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Active Projects */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>내 프로젝트</CardTitle>
              <CardDescription>등록한 프로젝트 현황</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/projects">
                전체 보기
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockProjects.map(project => {
                const config = statusConfig[project.status] || statusConfig.DRAFT;
                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.id}`}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{project.title}</p>
                      <p className="text-sm text-muted-foreground">지원자 {project.applications}명</p>
                    </div>
                    <Badge variant={config.variant}>{config.label}</Badge>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Applicants */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>최근 지원자</CardTitle>
              <CardDescription>새로운 프리랜서 지원</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard/applications">
                전체 보기
                <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockApplicants.map(applicant => (
                <div key={applicant.id} className="flex items-center gap-4 p-3 border rounded-lg">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={applicant.freelancer.avatar || undefined} />
                    <AvatarFallback>{applicant.freelancer.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium">{applicant.freelancer.name}</p>
                    <p className="text-sm text-muted-foreground truncate">{applicant.projectTitle}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{formatCurrency(applicant.proposedBudget)}</p>
                    <Button size="sm" variant="outline" className="mt-1">
                      검토
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tips */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-green-200 dark:border-green-900">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <CheckCircle className="h-6 w-6 text-green-600 shrink-0" />
            <div>
              <h3 className="font-medium text-green-900 dark:text-green-100">프로젝트 설명을 상세하게!</h3>
              <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                프로젝트 요구사항을 상세히 작성하면 더 적합한 프리랜서의 지원을 받을 수 있습니다.
                기술 스택, 예상 일정, 커뮤니케이션 방식 등을 명확히 기재해주세요.
              </p>
              <Button size="sm" className="mt-3 bg-green-600 hover:bg-green-700" asChild>
                <Link href="/projects/new">새 프로젝트 등록</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
