'use client';

import { use } from 'react';
import Link from 'next/link';
import { useFreelancer } from '@/hooks/use-freelancers';
import { Card, CardContent, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { Badge } from '@freezia/ui/components/badge';
import { Button } from '@freezia/ui/components/button';
import { Avatar, AvatarFallback, AvatarImage } from '@freezia/ui/components/avatar';
import { Separator } from '@freezia/ui/components/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@freezia/ui/components/tabs';
import { Skeleton } from '@freezia/ui/components/skeleton';
import { formatCurrency } from '@freezia/shared';
import {
  ArrowLeft,
  Star,
  Briefcase,
  Clock,
  CheckCircle2,
  Mail,
  MessageCircle,
  ExternalLink,
  Calendar,
  AlertCircle,
} from 'lucide-react';

const AVAILABILITY_CONFIG: Record<
  string,
  { label: string; variant: 'default' | 'secondary' | 'outline'; description: string }
> = {
  AVAILABLE: { label: '즉시 가능', variant: 'default', description: '현재 새로운 프로젝트를 받을 수 있습니다' },
  PARTIALLY_AVAILABLE: {
    label: '일부 가능',
    variant: 'secondary',
    description: '시간 제한적으로 프로젝트 진행 가능합니다',
  },
  NOT_AVAILABLE: { label: '불가능', variant: 'outline', description: '현재 새로운 프로젝트를 받지 않습니다' },
};

const SKILL_LEVEL_LABELS: Record<string, string> = {
  BEGINNER: '초급',
  INTERMEDIATE: '중급',
  ADVANCED: '고급',
  EXPERT: '전문가',
};

interface FreelancerDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function FreelancerDetailPage({ params }: FreelancerDetailPageProps) {
  const { id } = use(params);
  const { data: freelancer, isLoading, error } = useFreelancer(id);

  if (isLoading) {
    return <FreelancerDetailSkeleton />;
  }

  if (error || !freelancer) {
    return (
      <div className="container py-8 px-4">
        <div className="text-center py-12">
          <AlertCircle className="h-12 w-12 mx-auto text-destructive mb-4" />
          <h2 className="text-xl font-semibold mb-2">프리랜서를 찾을 수 없습니다</h2>
          <p className="text-muted-foreground mb-4">요청하신 프리랜서가 존재하지 않거나 삭제되었습니다.</p>
          <Button asChild>
            <Link href="/freelancers">프리랜서 목록으로</Link>
          </Button>
        </div>
      </div>
    );
  }

  const availConfig = AVAILABILITY_CONFIG[freelancer.availability] || AVAILABILITY_CONFIG.NOT_AVAILABLE;
  const nameInitial = freelancer.user.name?.charAt(0) || 'F';

  return (
    <div className="container py-8 px-4">
      {/* Back Button */}
      <Button variant="ghost" size="sm" asChild className="mb-6">
        <Link href="/freelancers">
          <ArrowLeft className="h-4 w-4 mr-2" />
          프리랜서 목록
        </Link>
      </Button>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Header */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-6">
                <Avatar className="h-24 w-24 mx-auto md:mx-0">
                  <AvatarImage src={freelancer.user.avatar || undefined} />
                  <AvatarFallback className="text-3xl">{nameInitial}</AvatarFallback>
                </Avatar>
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                    <h1 className="text-2xl font-bold">{freelancer.user.name}</h1>
                    {freelancer.verified && <CheckCircle2 className="h-5 w-5 text-blue-500" />}
                  </div>
                  <p className="text-lg text-muted-foreground mb-3">{freelancer.title}</p>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm">
                    <Badge variant={availConfig.variant}>{availConfig.label}</Badge>
                    <span className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      {freelancer.rating.toFixed(1)} ({freelancer.reviewCount} 리뷰)
                    </span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="h-4 w-4 text-muted-foreground" />
                      {freelancer.completedProjects}개 완료
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      경력 {freelancer.experienceYears}년
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="about" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="about">소개</TabsTrigger>
              <TabsTrigger value="skills">기술 스택</TabsTrigger>
              <TabsTrigger value="portfolio">포트폴리오</TabsTrigger>
            </TabsList>

            <TabsContent value="about" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>자기소개</CardTitle>
                </CardHeader>
                <CardContent>
                  {freelancer.bio ? (
                    <p className="whitespace-pre-wrap">{freelancer.bio}</p>
                  ) : (
                    <p className="text-muted-foreground">자기소개가 등록되지 않았습니다.</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="skills" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>보유 기술</CardTitle>
                </CardHeader>
                <CardContent>
                  {freelancer.skills.length > 0 ? (
                    <div className="space-y-4">
                      {freelancer.skills.map(({ skill, level, yearsOfExp }) => (
                        <div key={skill.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <Badge variant="outline">{skill.category}</Badge>
                            <span className="font-medium">{skill.name}</span>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{SKILL_LEVEL_LABELS[level] || level}</span>
                            <span>{yearsOfExp}년</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">등록된 기술 스택이 없습니다.</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="portfolio" className="space-y-4">
              {freelancer.portfolios.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  {freelancer.portfolios.map(portfolio => (
                    <Card key={portfolio.id}>
                      {portfolio.imageUrl && (
                        <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                          <img
                            src={portfolio.imageUrl}
                            alt={portfolio.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <CardHeader>
                        <CardTitle className="text-lg">{portfolio.title}</CardTitle>
                        {(portfolio.startDate || portfolio.endDate) && (
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {portfolio.startDate && new Date(portfolio.startDate).toLocaleDateString()}
                            {portfolio.startDate && portfolio.endDate && ' ~ '}
                            {portfolio.endDate && new Date(portfolio.endDate).toLocaleDateString()}
                          </p>
                        )}
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-3">{portfolio.description}</p>
                        {portfolio.projectUrl && (
                          <Button variant="link" className="px-0 mt-2" asChild>
                            <a href={portfolio.projectUrl} target="_blank" rel="noopener noreferrer">
                              프로젝트 보기
                              <ExternalLink className="h-4 w-4 ml-1" />
                            </a>
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">등록된 포트폴리오가 없습니다.</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Rate Card */}
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>시간당 단가</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="text-3xl font-bold">{formatCurrency(freelancer.hourlyRate)}</p>
                <p className="text-muted-foreground">/ 시간</p>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant={availConfig.variant}>{availConfig.label}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{availConfig.description}</p>
              </div>

              <Separator />

              <div className="space-y-2">
                <Button className="w-full" size="lg">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  메시지 보내기
                </Button>
                <Button variant="outline" className="w-full">
                  <Mail className="h-4 w-4 mr-2" />
                  이메일로 연락
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function FreelancerDetailSkeleton() {
  return (
    <div className="container py-8 px-4">
      <Skeleton className="h-8 w-32 mb-6" />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-6">
                <Skeleton className="h-24 w-24 rounded-full mx-auto md:mx-0" />
                <div className="flex-1 space-y-3">
                  <Skeleton className="h-8 w-48 mx-auto md:mx-0" />
                  <Skeleton className="h-6 w-64 mx-auto md:mx-0" />
                  <div className="flex gap-2 justify-center md:justify-start">
                    <Skeleton className="h-5 w-16" />
                    <Skeleton className="h-5 w-24" />
                    <Skeleton className="h-5 w-20" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Skeleton className="h-10 w-full" />
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-24" />
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-24" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
