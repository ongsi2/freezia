'use client';

import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@freezia/ui/components/avatar';
import { Briefcase, Clock, MapPin, ArrowUpRight } from 'lucide-react';
import type { Freelancer } from '@/hooks/use-freelancers';

const getAvailabilityConfig = (availability: boolean) => {
  if (availability) {
    return { label: '즉시 가능', className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' };
  }
  return { label: '프로젝트 진행중', className: 'bg-amber-500/10 text-amber-600 border-amber-500/20' };
};

const getGradeLabel = (grade: string) => {
  const gradeMap: Record<string, string> = {
    BEGINNER: '초급',
    INTERMEDIATE: '중급',
    ADVANCED: '고급',
  };
  return gradeMap[grade] || grade;
};

interface FreelancerListItemProps {
  freelancer: Freelancer;
}

export function FreelancerListItem({ freelancer }: FreelancerListItemProps) {
  const availConfig = getAvailabilityConfig(freelancer.availability);
  const nameInitial = freelancer.user.name?.charAt(0) || 'F';

  return (
    <Link href={`/freelancers/${freelancer.id}`}>
      <article className="group relative bg-card rounded-xl border border-border/50 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 overflow-hidden">
        {/* Left accent bar on hover */}
        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

        <div className="p-6 md:p-8 pl-5 md:pl-6 group-hover:pl-6 md:group-hover:pl-8 transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-primary/5 group-hover:to-transparent">
          {/* Header: Avatar + Info */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Avatar className="h-6 w-6">
              <AvatarImage src={freelancer.user.avatar || undefined} />
              <AvatarFallback className="text-[10px] bg-muted">
                {nameInitial}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium text-foreground">{freelancer.user.name}</span>
            <span className="text-border">·</span>
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${availConfig.className}`}>
              {availConfig.label}
            </span>
          </div>

          {/* Title */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
              {freelancer.title}
            </h3>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all duration-300 -translate-x-2 group-hover:translate-x-0 shrink-0 mt-1" />
          </div>

          {/* Grade & Experience */}
          <div className="flex items-baseline gap-4 mb-5">
            <span className="px-2.5 py-1 text-sm font-medium rounded-md bg-primary/10 text-primary">
              {getGradeLabel(freelancer.grade)}
            </span>
            <span className="text-sm text-muted-foreground">
              경력 {freelancer.experience}년
              {freelancer.location && ` · ${freelancer.location}`}
            </span>
          </div>

          {/* Bio */}
          {freelancer.bio && (
            <p className="text-sm text-muted-foreground line-clamp-1 mb-4">{freelancer.bio}</p>
          )}

          {/* Skills */}
          <div className="flex flex-wrap gap-2 mb-5">
            {freelancer.skills.slice(0, 6).map(({ skill }) => (
              <span
                key={skill.id}
                className="px-2.5 py-1 text-xs rounded-md bg-muted text-muted-foreground"
              >
                {skill.name}
              </span>
            ))}
            {freelancer.skills.length > 6 && (
              <span className="px-2.5 py-1 text-xs rounded-md bg-muted text-muted-foreground">
                +{freelancer.skills.length - 6}
              </span>
            )}
          </div>

          {/* Footer Stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Briefcase className="h-4 w-4" />
              {freelancer._count.contracts}개 프로젝트
            </span>
            {freelancer.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {freelancer.location}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}

export function FreelancerListItemSkeleton() {
  return (
    <div className="rounded-xl border border-border/50 overflow-hidden">
      <div className="p-8 pl-6 animate-pulse">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-6 w-6 bg-muted rounded-full" />
          <div className="h-4 bg-muted rounded w-24" />
          <div className="h-5 bg-muted rounded w-16" />
        </div>
        <div className="h-6 bg-muted rounded w-2/3 mb-3" />
        <div className="flex items-center gap-4 mb-5">
          <div className="h-7 bg-muted rounded w-16" />
          <div className="h-4 bg-muted rounded w-32" />
        </div>
        <div className="h-4 bg-muted rounded w-3/4 mb-4" />
        <div className="flex gap-2 mb-5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-6 bg-muted rounded w-16" />
          ))}
        </div>
        <div className="flex gap-4">
          <div className="h-4 bg-muted rounded w-24" />
          <div className="h-4 bg-muted rounded w-20" />
        </div>
      </div>
    </div>
  );
}
