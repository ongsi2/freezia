'use client';

import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@freezia/ui/components/card';
import { Badge } from '@freezia/ui/components/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@freezia/ui/components/avatar';
import { MapPin, Clock, Users, Eye } from 'lucide-react';
import { formatCurrency, formatRelativeDate } from '@freezia/shared';
import type { Project } from '@/hooks/use-projects';

const WORK_TYPE_LABELS: Record<string, string> = {
  REMOTE: '원격',
  ONSITE: '상주',
  HYBRID: '혼합',
};

const BUDGET_TYPE_LABELS: Record<string, string> = {
  FIXED: '고정가',
  HOURLY: '시간제',
  MONTHLY: '월정액',
};

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const companyName = project.company?.user?.name || project.company?.name || '기업';
  const companyInitial = companyName.charAt(0);

  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg line-clamp-2 hover:text-primary transition-colors">
                {project.title}
              </h3>
            </div>
            <Badge variant={project.workType === 'REMOTE' ? 'default' : 'secondary'}>
              {WORK_TYPE_LABELS[project.workType]}
            </Badge>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={project.company?.user?.avatar || undefined} />
              <AvatarFallback className="text-xs">{companyInitial}</AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">{companyName}</span>
          </div>
        </CardHeader>

        <CardContent className="pb-3">
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.skills.slice(0, 4).map(({ skill }) => (
              <Badge key={skill.id} variant="outline" className="text-xs">
                {skill.name}
              </Badge>
            ))}
            {project.skills.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{project.skills.length - 4}
              </Badge>
            )}
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">예산</span>
              <span className="font-medium">
                {formatCurrency(project.budget)}
                <span className="text-muted-foreground text-xs ml-1">
                  ({BUDGET_TYPE_LABELS[project.budgetType]})
                </span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">예상 기간</span>
              <span className="font-medium">{project.duration}일</span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="pt-3 border-t text-xs text-muted-foreground">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" />
                지원 {project._count.applications}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                조회 {project.viewCount}
              </span>
            </div>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {formatRelativeDate(new Date(project.createdAt))}
            </span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
