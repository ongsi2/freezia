'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { Button } from '@freezia/ui/components/button';
import { Input } from '@freezia/ui/components/input';
import { Label } from '@freezia/ui/components/label';
import { Textarea } from '@freezia/ui/components/textarea';
import { Badge } from '@freezia/ui/components/badge';
import { Skeleton } from '@freezia/ui/components/skeleton';
import { Switch } from '@freezia/ui/components/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@freezia/ui/components/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@freezia/ui/components/tabs';
import { useToast } from '@/hooks/use-toast';
import {
  useFreelancerProfile,
  useUpdateFreelancerProfile,
  useUpdateFreelancerSkills,
  useUpdateFreelancerUser,
  useSkills,
  type UpdateFreelancerProfileDto,
} from '@/hooks/use-profile';
import { User, Briefcase, Code, Globe, Save, Loader2, X, Plus } from 'lucide-react';

const SKILL_LEVELS = [
  { value: 'BEGINNER', label: '초급' },
  { value: 'INTERMEDIATE', label: '중급' },
  { value: 'ADVANCED', label: '고급' },
  { value: 'EXPERT', label: '전문가' },
];

export function FreelancerProfileForm() {
  const { toast } = useToast();
  const { data: profile, isLoading: profileLoading } = useFreelancerProfile();
  const { data: allSkills, isLoading: skillsLoading } = useSkills();
  const updateProfile = useUpdateFreelancerProfile();
  const updateSkills = useUpdateFreelancerSkills();
  const updateUser = useUpdateFreelancerUser();

  const [selectedSkills, setSelectedSkills] = useState<{ skillId: string; level: string; name: string }[]>([]);
  const [activeTab, setActiveTab] = useState('basic');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isDirty },
  } = useForm<UpdateFreelancerProfileDto & { name: string }>();

  const availability = watch('availability');

  useEffect(() => {
    if (profile) {
      reset({
        name: profile.user.name,
        title: profile.title,
        bio: profile.bio || '',
        hourlyRate: profile.hourlyRate || undefined,
        experience: profile.experience,
        availability: profile.availability,
        location: profile.location || '',
        website: profile.website || '',
        github: profile.github || '',
        linkedin: profile.linkedin || '',
      });
      setSelectedSkills(
        profile.skills.map(s => ({
          skillId: s.skill.id,
          level: s.level,
          name: s.skill.name,
        }))
      );
    }
  }, [profile, reset]);

  const onSubmitBasic = async (data: UpdateFreelancerProfileDto & { name: string }) => {
    try {
      // Update user name if changed
      if (data.name !== profile?.user.name) {
        await updateUser.mutateAsync({ name: data.name });
      }

      // Update freelancer profile
      const { name, ...profileData } = data;
      await updateProfile.mutateAsync(profileData);

      toast({
        title: '저장 완료',
        description: '프로필이 성공적으로 수정되었습니다.',
      });
    } catch (error) {
      toast({
        title: '저장 실패',
        description: '프로필 수정에 실패했습니다.',
        variant: 'destructive',
      });
    }
  };

  const onSubmitSkills = async () => {
    try {
      await updateSkills.mutateAsync({
        skills: selectedSkills.map(s => ({
          skillId: s.skillId,
          level: s.level as 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT',
        })),
      });

      toast({
        title: '저장 완료',
        description: '스킬이 성공적으로 수정되었습니다.',
      });
    } catch (error) {
      toast({
        title: '저장 실패',
        description: '스킬 수정에 실패했습니다.',
        variant: 'destructive',
      });
    }
  };

  const addSkill = (skillId: string) => {
    const skill = allSkills?.find(s => s.id === skillId);
    if (skill && !selectedSkills.find(s => s.skillId === skillId)) {
      setSelectedSkills([...selectedSkills, { skillId, level: 'INTERMEDIATE', name: skill.name }]);
    }
  };

  const removeSkill = (skillId: string) => {
    setSelectedSkills(selectedSkills.filter(s => s.skillId !== skillId));
  };

  const updateSkillLevel = (skillId: string, level: string) => {
    setSelectedSkills(selectedSkills.map(s => (s.skillId === skillId ? { ...s, level } : s)));
  };

  if (profileLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-[500px] w-full" />
      </div>
    );
  }

  if (!profile) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">프로필 정보를 불러올 수 없습니다.</p>
        </CardContent>
      </Card>
    );
  }

  const groupedSkills = allSkills?.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = [];
      }
      acc[skill.category].push(skill);
      return acc;
    },
    {} as Record<string, typeof allSkills>
  );

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="basic" className="flex items-center gap-2">
          <User className="h-4 w-4" />
          기본 정보
        </TabsTrigger>
        <TabsTrigger value="skills" className="flex items-center gap-2">
          <Code className="h-4 w-4" />
          스킬
        </TabsTrigger>
        <TabsTrigger value="links" className="flex items-center gap-2">
          <Globe className="h-4 w-4" />
          링크
        </TabsTrigger>
      </TabsList>

      <TabsContent value="basic" className="mt-6">
        <form onSubmit={handleSubmit(onSubmitBasic)}>
          <Card>
            <CardHeader>
              <CardTitle>기본 정보</CardTitle>
              <CardDescription>프리랜서로서의 기본 정보를 입력하세요.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">이름 *</Label>
                  <Input id="name" {...register('name', { required: '이름을 입력해주세요' })} />
                  {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title">직함 *</Label>
                  <Input
                    id="title"
                    placeholder="예: 풀스택 개발자"
                    {...register('title', { required: '직함을 입력해주세요' })}
                  />
                  {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">자기소개</Label>
                <Textarea
                  id="bio"
                  placeholder="자신을 소개해주세요. 경력, 전문 분야, 강점 등을 작성하면 좋습니다."
                  className="min-h-[120px]"
                  {...register('bio')}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="hourlyRate">시간당 단가 (원)</Label>
                  <Input
                    id="hourlyRate"
                    type="number"
                    placeholder="50000"
                    {...register('hourlyRate', { valueAsNumber: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="experience">경력 (년)</Label>
                  <Input
                    id="experience"
                    type="number"
                    min="0"
                    max="50"
                    {...register('experience', { valueAsNumber: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">지역</Label>
                  <Input id="location" placeholder="서울" {...register('location')} />
                </div>
              </div>

              <div className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-0.5">
                  <Label>프로젝트 가능 상태</Label>
                  <p className="text-sm text-muted-foreground">
                    활성화하면 프로젝트 제안을 받을 수 있습니다.
                  </p>
                </div>
                <Switch
                  checked={availability}
                  onCheckedChange={checked => setValue('availability', checked, { shouldDirty: true })}
                />
              </div>

              <div className="flex justify-end">
                <Button type="submit" disabled={updateProfile.isPending || updateUser.isPending}>
                  {(updateProfile.isPending || updateUser.isPending) ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4 mr-2" />
                  )}
                  저장하기
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </TabsContent>

      <TabsContent value="skills" className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>보유 스킬</CardTitle>
            <CardDescription>보유한 기술 스택을 선택하고 숙련도를 설정하세요.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Selected Skills */}
            <div className="space-y-3">
              <Label>선택된 스킬 ({selectedSkills.length})</Label>
              {selectedSkills.length === 0 ? (
                <p className="text-sm text-muted-foreground">아직 선택된 스킬이 없습니다.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {selectedSkills.map(skill => (
                    <div
                      key={skill.skillId}
                      className="flex items-center gap-2 px-3 py-1.5 bg-secondary rounded-full"
                    >
                      <span className="text-sm font-medium">{skill.name}</span>
                      <Select value={skill.level} onValueChange={v => updateSkillLevel(skill.skillId, v)}>
                        <SelectTrigger className="h-6 w-20 text-xs border-0 bg-transparent">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {SKILL_LEVELS.map(level => (
                            <SelectItem key={level.value} value={level.value}>
                              {level.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <button
                        type="button"
                        onClick={() => removeSkill(skill.skillId)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Available Skills */}
            <div className="space-y-4">
              <Label>스킬 추가</Label>
              {skillsLoading ? (
                <Skeleton className="h-32" />
              ) : (
                <div className="space-y-4">
                  {Object.entries(groupedSkills || {}).map(([category, skills]) => (
                    <div key={category}>
                      <p className="text-sm font-medium text-muted-foreground mb-2">{category}</p>
                      <div className="flex flex-wrap gap-2">
                        {skills?.map(skill => {
                          const isSelected = selectedSkills.some(s => s.skillId === skill.id);
                          return (
                            <button
                              key={skill.id}
                              type="button"
                              disabled={isSelected}
                              onClick={() => addSkill(skill.id)}
                              className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                                isSelected
                                  ? 'bg-primary text-primary-foreground cursor-not-allowed'
                                  : 'hover:bg-secondary'
                              }`}
                            >
                              {isSelected ? skill.name : (
                                <>
                                  <Plus className="h-3 w-3 inline mr-1" />
                                  {skill.name}
                                </>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <Button type="button" onClick={onSubmitSkills} disabled={updateSkills.isPending}>
                {updateSkills.isPending ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Save className="h-4 w-4 mr-2" />
                )}
                스킬 저장
              </Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="links" className="mt-6">
        <form onSubmit={handleSubmit(onSubmitBasic)}>
          <Card>
            <CardHeader>
              <CardTitle>외부 링크</CardTitle>
              <CardDescription>포트폴리오나 소셜 미디어 링크를 추가하세요.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="website">웹사이트</Label>
                <Input id="website" type="url" placeholder="https://example.com" {...register('website')} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="github">GitHub</Label>
                <Input
                  id="github"
                  type="url"
                  placeholder="https://github.com/username"
                  {...register('github')}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="linkedin">LinkedIn</Label>
                <Input
                  id="linkedin"
                  type="url"
                  placeholder="https://linkedin.com/in/username"
                  {...register('linkedin')}
                />
              </div>

              <div className="flex justify-end">
                <Button type="submit" disabled={updateProfile.isPending}>
                  {updateProfile.isPending ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4 mr-2" />
                  )}
                  저장하기
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </TabsContent>
    </Tabs>
  );
}
