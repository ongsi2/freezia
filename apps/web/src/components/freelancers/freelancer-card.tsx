'use client';

import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader } from '@freezia/ui/components/card';
import { Avatar, AvatarFallback, AvatarImage } from '@freezia/ui/components/avatar';
import { Badge } from '@freezia/ui/components/badge';
import { Briefcase, Clock, MapPin } from 'lucide-react';
import type { Freelancer } from '@/hooks/use-freelancers';

const getAvailabilityConfig = (availability: boolean) => {
  if (availability) {
    return { label: '즉시 가능', variant: 'default' as const };
  }
  return { label: '프로젝트 진행중', variant: 'secondary' as const };
};

const getGradeLabel = (grade: string) => {
  const gradeMap: Record<string, string> = {
    BEGINNER: '초급',
    INTERMEDIATE: '중급',
    ADVANCED: '고급',
  };
  return gradeMap[grade] || grade;
};

interface FreelancerCardProps {
  freelancer: Freelancer;
}

export function FreelancerCard({ freelancer }: FreelancerCardProps) {
  const availConfig = getAvailabilityConfig(freelancer.availability);
  const nameInitial = freelancer.user.name?.charAt(0) || 'F';

  return (
    <Link href={`/freelancers/${freelancer.id}`}>
      <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg line-clamp-2 hover:text-primary transition-colors">
                {freelancer.title}
              </h3>
            </div>
            <Badge variant={availConfig.variant}>
              {availConfig.label}
            </Badge>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={freelancer.user.avatar || undefined} />
              <AvatarFallback className="text-xs">{nameInitial}</AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">{freelancer.user.name}</span>
            <Badge variant="outline" className="text-xs">
              {getGradeLabel(freelancer.grade)}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="pb-3">
          {freelancer.bio && (
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {freelancer.bio}
            </p>
          )}

          <div className="flex flex-wrap gap-1.5 mb-4">
            {freelancer.skills.slice(0, 4).map(({ skill }) => (
              <Badge key={skill.id} variant="outline" className="text-xs">
                {skill.name}
              </Badge>
            ))}
            {freelancer.skills.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{freelancer.skills.length - 4}
              </Badge>
            )}
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">경력</span>
              <span className="font-medium">{freelancer.experience}년</span>
            </div>
            {freelancer.location && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">지역</span>
                <span className="font-medium">{freelancer.location}</span>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="pt-3 border-t text-xs text-muted-foreground">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <Briefcase className="h-3.5 w-3.5" />
                프로젝트 {freelancer._count.contracts}
              </span>
            </div>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              경력 {freelancer.experience}년
            </span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
