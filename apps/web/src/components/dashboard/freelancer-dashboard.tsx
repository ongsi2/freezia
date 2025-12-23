'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@freezia/ui/components/card';
import { Button } from '@freezia/ui/components/button';
import { Badge } from '@freezia/ui/components/badge';
import { StatsCard } from './stats-card';
import { formatCurrency } from '@freezia/shared';
import {
  Briefcase,
  FileText,
  Star,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
} from 'lucide-react';

interface FreelancerDashboardProps {
  user: {
    name: string;
    email: string;
  };
}

// Mock data - in real app, fetch from API
const mockStats = {
  activeApplications: 3,
  completedProjects: 12,
  totalEarnings: 45000000,
  averageRating: 4.8,
};

const mockApplications = [
  {
    id: '1',
    project: { title: 'React 웹 애플리케이션 개발', budget: 5000000 },
    status: 'PENDING',
    createdAt: '2025-12-18T10:00:00Z',
  },
  {
    id: '2',
    project: { title: 'Node.js API 서버 구축', budget: 3000000 },
    status: 'ACCEPTED',
    createdAt: '2025-12-17T14:00:00Z',
  },
  {
    id: '3',
    project: { title: 'Flutter 모바일 앱 개발', budget: 8000000 },
    status: 'REJECTED',
    createdAt: '2025-12-15T09:00:00Z',
  },
];

const statusConfig: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' }> = {
  PENDING: { label: '검토중', variant: 'secondary' },
  ACCEPTED: { label: '수락됨', variant: 'default' },
  REJECTED: { label: '거절됨', variant: 'destructive' },
  WITHDRAWN: { label: '철회됨', variant: 'secondary' },
};

export function FreelancerDashboard({ user }: FreelancerDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold">안녕하세요, {user.name}님!</h1>
        <p className="text-muted-foreground">오늘도 좋은 프로젝트를 찾아보세요.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="진행중인 지원"
          value={mockStats.activeApplications}
          description="검토 대기중"
          icon={FileText}
        />
        <StatsCard
          title="완료한 프로젝트"
          value={mockStats.completedProjects}
          description="총 프로젝트 수"
          icon={Briefcase}
        />
        <StatsCard
          title="총 수익"
          value={formatCurrency(mockStats.totalEarnings)}
          description="누적 수익금"
          icon={DollarSign}
        />
        <StatsCard
          title="평균 평점"
          value={mockStats.averageRating.toFixed(1)}
          description="고객 평가 기준"
          icon={Star}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Applications */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>최근 지원 내역</CardTitle>
              <CardDescription>지원한 프로젝트 현황</CardDescription>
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
              {mockApplications.map(app => {
                const config = statusConfig[app.status] || statusConfig.PENDING;
                return (
                  <div key={app.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{app.project.title}</p>
                      <p className="text-sm text-muted-foreground">{formatCurrency(app.project.budget)}</p>
                    </div>
                    <Badge variant={config.variant}>{config.label}</Badge>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>빠른 메뉴</CardTitle>
            <CardDescription>자주 사용하는 기능</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/projects">
                <Briefcase className="h-4 w-4 mr-3" />
                새 프로젝트 찾기
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/dashboard/profile">
                <FileText className="h-4 w-4 mr-3" />
                프로필 수정
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/dashboard/portfolio">
                <Star className="h-4 w-4 mr-3" />
                포트폴리오 관리
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link href="/dashboard/settings">
                <Clock className="h-4 w-4 mr-3" />
                계정 설정
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Tips */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-900">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <CheckCircle className="h-6 w-6 text-blue-600 shrink-0" />
            <div>
              <h3 className="font-medium text-blue-900 dark:text-blue-100">프로필을 완성하세요!</h3>
              <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                완성도 높은 프로필은 프로젝트 수락률을 높여줍니다. 포트폴리오와 기술 스택을 추가해보세요.
              </p>
              <Button size="sm" className="mt-3" asChild>
                <Link href="/dashboard/profile">프로필 완성하기</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
