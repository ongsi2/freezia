'use client';

import Link from 'next/link';
import { Badge } from '@freezia/ui/components/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@freezia/ui/components/avatar';
import { Clock, Users, Eye, ArrowUpRight } from 'lucide-react';
import { formatCurrency, formatRelativeDate } from '@freezia/shared';
import type { Project } from '@/hooks/use-projects';

const WORK_TYPE_LABELS: Record<string, string> = {
  REMOTE: '원격근무',
  ONSITE: '상주근무',
  HYBRID: '하이브리드',
};

const BUDGET_TYPE_LABELS: Record<string, string> = {
  FIXED: '고정가',
  HOURLY: '시간제',
  MONTHLY: '월정액',
};

interface ProjectListItemProps {
  project: Project;
}

export function ProjectListItem({ project }: ProjectListItemProps) {
  const companyName = project.company?.user?.name || project.company?.name || '기업';
  const companyInitial = companyName.charAt(0);

  return (
    <Link href={`/projects/${project.id}`}>
      <article className="group relative bg-card rounded-xl border border-border/50 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 overflow-hidden">
        {/* Left accent bar on hover */}
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

        <div className="p-6 md:p-8 pl-5 md:pl-6 group-hover:pl-6 md:group-hover:pl-8 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-primary/5 group-hover:to-transparent">
          {/* Header: Company + Work Type */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Avatar className="h-6 w-6">
                <AvatarImage src={project.company?.user?.avatar || undefined} />
                <AvatarFallback className="text-[10px] bg-muted">
                  {companyInitial}
                </AvatarFallback>
              </Avatar>
              <span>{companyName}</span>
              <span className="text-border">·</span>
              <span>{WORK_TYPE_LABELS[project.workType]}</span>
            </div>
            <span className="text-xs text-muted-foreground">
              {formatRelativeDate(new Date(project.createdAt))}
            </span>
          </div>

          {/* Title */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all duration-300 -translate-x-2 group-hover:translate-x-0 shrink-0 mt-1" />
          </div>

          {/* Budget & Duration - Horizontal */}
          <div className="flex items-baseline gap-4 mb-5">
            <span className="text-2xl font-bold">{formatCurrency(project.budget)}</span>
            <span className="text-sm text-muted-foreground">
              {BUDGET_TYPE_LABELS[project.budgetType]} · {project.duration}일
            </span>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.skills.slice(0, 6).map(({ skill }) => (
              <span
                key={skill.id}
                className="px-2.5 py-1 text-xs rounded-md bg-muted text-muted-foreground"
              >
                {skill.name}
              </span>
            ))}
            {project.skills.length > 6 && (
              <span className="px-2.5 py-1 text-xs rounded-md bg-muted text-muted-foreground">
                +{project.skills.length - 6}
              </span>
            )}
          </div>

          {/* Footer Stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4" />
              {project._count.applications}명 지원
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="h-4 w-4" />
              {project.viewCount} 조회
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}

export function ProjectListItemSkeleton() {
  return (
    <div className="rounded-xl border border-border/50 overflow-hidden">
      <div className="p-8 pl-6 animate-pulse">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-6 w-6 bg-muted rounded-full" />
          <div className="h-4 bg-muted rounded w-32" />
        </div>
        <div className="h-6 bg-muted rounded w-2/3 mb-3" />
        <div className="flex items-center gap-4 mb-5">
          <div className="h-8 bg-muted rounded w-32" />
          <div className="h-4 bg-muted rounded w-24" />
        </div>
        <div className="flex gap-2 mb-5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-6 bg-muted rounded w-16" />
          ))}
        </div>
        <div className="flex gap-4">
          <div className="h-4 bg-muted rounded w-20" />
          <div className="h-4 bg-muted rounded w-16" />
        </div>
      </div>
    </div>
  );
}
