'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@freezia/ui/components/button';
import { Input } from '@freezia/ui/components/input';
import { Label } from '@freezia/ui/components/label';
import { Textarea } from '@freezia/ui/components/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@freezia/ui/components/card';
import { Badge } from '@freezia/ui/components/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@freezia/ui/components/select';
import { RadioGroup, RadioGroupItem } from '@freezia/ui/components/radio-group';
import { useCreateProject, useSkills } from '@/hooks/use-projects';
import { useToast } from '@/hooks/use-toast';
import { Loader2, X, Plus, Briefcase } from 'lucide-react';

interface ProjectFormProps {
  mode?: 'create' | 'edit';
  initialData?: {
    title: string;
    description: string;
    budget: number;
    budgetType: string;
    duration: number;
    workType: string;
    location?: string;
    deadline?: string;
    skillIds: string[];
  };
  projectId?: string;
}

export function ProjectForm({ mode = 'create', initialData }: ProjectFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const createProject = useCreateProject();
  const { data: skills } = useSkills();

  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [budget, setBudget] = useState(initialData?.budget?.toString() || '');
  const [budgetType, setBudgetType] = useState(initialData?.budgetType || 'FIXED');
  const [duration, setDuration] = useState(initialData?.duration?.toString() || '');
  const [workType, setWorkType] = useState(initialData?.workType || 'REMOTE');
  const [location, setLocation] = useState(initialData?.location || '');
  const [deadline, setDeadline] = useState(initialData?.deadline || '');
  const [selectedSkills, setSelectedSkills] = useState<string[]>(initialData?.skillIds || []);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Group skills by category
  const skillsByCategory = skills?.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    },
    {} as Record<string, typeof skills>
  );

  const toggleSkill = (skillId: string) => {
    setSelectedSkills(prev =>
      prev.includes(skillId) ? prev.filter(id => id !== skillId) : [...prev, skillId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast({
        title: '오류',
        description: '프로젝트 제목을 입력해주세요.',
        variant: 'destructive',
      });
      return;
    }

    if (!description.trim()) {
      toast({
        title: '오류',
        description: '프로젝트 설명을 입력해주세요.',
        variant: 'destructive',
      });
      return;
    }

    if (!budget || Number(budget) <= 0) {
      toast({
        title: '오류',
        description: '예산을 입력해주세요.',
        variant: 'destructive',
      });
      return;
    }

    if (!duration || Number(duration) <= 0) {
      toast({
        title: '오류',
        description: '예상 기간을 입력해주세요.',
        variant: 'destructive',
      });
      return;
    }

    if (selectedSkills.length === 0) {
      toast({
        title: '오류',
        description: '최소 1개 이상의 기술 스택을 선택해주세요.',
        variant: 'destructive',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await createProject.mutateAsync({
        title,
        description,
        budget: Number(budget),
        budgetType,
        duration: Number(duration),
        workType,
        skillIds: selectedSkills,
      });

      toast({
        title: '프로젝트 등록 완료',
        description: '프로젝트가 성공적으로 등록되었습니다.',
      });

      router.push('/projects');
    } catch (error: any) {
      toast({
        title: '등록 실패',
        description: error.response?.data?.message || '프로젝트 등록 중 오류가 발생했습니다.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle>기본 정보</CardTitle>
          <CardDescription>프로젝트의 기본 정보를 입력해주세요.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">프로젝트 제목 *</Label>
            <Input
              id="title"
              placeholder="예: React 웹 애플리케이션 개발"
              value={title}
              onChange={e => setTitle(e.target.value)}
              maxLength={100}
            />
            <p className="text-xs text-muted-foreground">{title.length}/100</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">프로젝트 설명 *</Label>
            <Textarea
              id="description"
              placeholder="프로젝트의 목적, 요구사항, 주요 기능 등을 상세히 설명해주세요..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={8}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground">{description.length}자</p>
          </div>
        </CardContent>
      </Card>

      {/* Budget & Duration */}
      <Card>
        <CardHeader>
          <CardTitle>예산 및 기간</CardTitle>
          <CardDescription>프로젝트 예산과 예상 기간을 설정해주세요.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="budget">예산 (원) *</Label>
              <Input
                id="budget"
                type="number"
                placeholder="5000000"
                value={budget}
                onChange={e => setBudget(e.target.value)}
                min={0}
              />
            </div>

            <div className="space-y-2">
              <Label>예산 유형 *</Label>
              <Select value={budgetType} onValueChange={setBudgetType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="FIXED">고정가 (프로젝트 전체)</SelectItem>
                  <SelectItem value="HOURLY">시간당</SelectItem>
                  <SelectItem value="MONTHLY">월정액</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="duration">예상 기간 (일) *</Label>
              <Input
                id="duration"
                type="number"
                placeholder="30"
                value={duration}
                onChange={e => setDuration(e.target.value)}
                min={1}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="deadline">지원 마감일 (선택)</Label>
              <Input
                id="deadline"
                type="date"
                value={deadline}
                onChange={e => setDeadline(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Work Type */}
      <Card>
        <CardHeader>
          <CardTitle>근무 형태</CardTitle>
          <CardDescription>프로젝트 진행 방식을 선택해주세요.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup value={workType} onValueChange={setWorkType} className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="REMOTE" id="remote" />
              <Label htmlFor="remote" className="cursor-pointer">
                <div>
                  <p className="font-medium">원격 근무</p>
                  <p className="text-sm text-muted-foreground">재택에서 프로젝트 진행</p>
                </div>
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="ONSITE" id="onsite" />
              <Label htmlFor="onsite" className="cursor-pointer">
                <div>
                  <p className="font-medium">상주 근무</p>
                  <p className="text-sm text-muted-foreground">사무실에서 프로젝트 진행</p>
                </div>
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="HYBRID" id="hybrid" />
              <Label htmlFor="hybrid" className="cursor-pointer">
                <div>
                  <p className="font-medium">혼합 근무</p>
                  <p className="text-sm text-muted-foreground">원격 + 상주 혼합</p>
                </div>
              </Label>
            </div>
          </RadioGroup>

          {(workType === 'ONSITE' || workType === 'HYBRID') && (
            <div className="space-y-2">
              <Label htmlFor="location">근무 위치</Label>
              <Input
                id="location"
                placeholder="예: 서울시 강남구"
                value={location}
                onChange={e => setLocation(e.target.value)}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardHeader>
          <CardTitle>요구 기술</CardTitle>
          <CardDescription>
            프로젝트에 필요한 기술 스택을 선택해주세요. ({selectedSkills.length}개 선택됨)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Selected Skills */}
          {selectedSkills.length > 0 && (
            <div className="flex flex-wrap gap-2 p-3 bg-muted/50 rounded-lg">
              {selectedSkills.map(skillId => {
                const skill = skills?.find(s => s.id === skillId);
                return skill ? (
                  <Badge key={skillId} variant="default" className="gap-1 pr-1">
                    {skill.name}
                    <button
                      type="button"
                      onClick={() => toggleSkill(skillId)}
                      className="ml-1 rounded-full hover:bg-primary-foreground/20 p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ) : null;
              })}
            </div>
          )}

          {/* Skill Categories */}
          <div className="space-y-4">
            {skillsByCategory &&
              Object.entries(skillsByCategory).map(([category, categorySkills]) => (
                <div key={category}>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills?.map(skill => (
                      <Badge
                        key={skill.id}
                        variant={selectedSkills.includes(skill.id) ? 'default' : 'outline'}
                        className="cursor-pointer transition-colors"
                        onClick={() => toggleSkill(skill.id)}
                      >
                        {selectedSkills.includes(skill.id) ? (
                          <X className="h-3 w-3 mr-1" />
                        ) : (
                          <Plus className="h-3 w-3 mr-1" />
                        )}
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="flex items-center justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          취소
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          <Briefcase className="h-4 w-4 mr-2" />
          {mode === 'create' ? '프로젝트 등록' : '프로젝트 수정'}
        </Button>
      </div>
    </form>
  );
}
