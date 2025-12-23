'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@freezia/ui/components/card';
import { Button } from '@freezia/ui/components/button';
import { Input } from '@freezia/ui/components/input';
import { Label } from '@freezia/ui/components/label';
import { Textarea } from '@freezia/ui/components/textarea';
import { Skeleton } from '@freezia/ui/components/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@freezia/ui/components/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@freezia/ui/components/tabs';
import { useToast } from '@/hooks/use-toast';
import {
  useCompanyProfile,
  useUpdateCompanyProfile,
  useUpdateCompanyUser,
  type UpdateCompanyProfileDto,
} from '@/hooks/use-profile';
import { Building2, Globe, FileText, Save, Loader2, CheckCircle } from 'lucide-react';

const COMPANY_SIZES = [
  { value: 'STARTUP', label: '스타트업 (1-10명)' },
  { value: 'SMALL', label: '소기업 (11-50명)' },
  { value: 'MEDIUM', label: '중기업 (51-200명)' },
  { value: 'LARGE', label: '대기업 (201-1000명)' },
  { value: 'ENTERPRISE', label: '엔터프라이즈 (1000명+)' },
];

const INDUSTRIES = [
  'IT/소프트웨어',
  '금융/핀테크',
  '이커머스/리테일',
  '헬스케어/바이오',
  '교육/에듀테크',
  '미디어/엔터테인먼트',
  '제조/하드웨어',
  '물류/유통',
  '부동산/건설',
  '기타',
];

export function CompanyProfileForm() {
  const { toast } = useToast();
  const { data: profile, isLoading: profileLoading } = useCompanyProfile();
  const updateProfile = useUpdateCompanyProfile();
  const updateUser = useUpdateCompanyUser();

  const [activeTab, setActiveTab] = useState('basic');

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<UpdateCompanyProfileDto & { userName: string }>();

  const selectedSize = watch('size');
  const selectedIndustry = watch('industry');

  useEffect(() => {
    if (profile) {
      reset({
        userName: profile.user.name,
        name: profile.name,
        description: profile.description || '',
        website: profile.website || '',
        industry: profile.industry || '',
        size: profile.size || undefined,
        location: profile.location || '',
        businessNumber: profile.businessNumber || '',
      });
    }
  }, [profile, reset]);

  const onSubmitBasic = async (data: UpdateCompanyProfileDto & { userName: string }) => {
    try {
      // Update user name if changed
      if (data.userName !== profile?.user.name) {
        await updateUser.mutateAsync({ name: data.userName });
      }

      // Update company profile
      const { userName, ...profileData } = data;
      await updateProfile.mutateAsync(profileData);

      toast({
        title: '저장 완료',
        description: '기업 프로필이 성공적으로 수정되었습니다.',
      });
    } catch (error) {
      toast({
        title: '저장 실패',
        description: '프로필 수정에 실패했습니다.',
        variant: 'destructive',
      });
    }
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

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="basic" className="flex items-center gap-2">
          <Building2 className="h-4 w-4" />
          기본 정보
        </TabsTrigger>
        <TabsTrigger value="details" className="flex items-center gap-2">
          <FileText className="h-4 w-4" />
          상세 정보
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
              <CardTitle className="flex items-center gap-2">
                기본 정보
                {profile.verified && (
                  <span className="flex items-center gap-1 text-sm font-normal text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    인증됨
                  </span>
                )}
              </CardTitle>
              <CardDescription>기업의 기본 정보를 입력하세요.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="userName">담당자 이름 *</Label>
                  <Input
                    id="userName"
                    {...register('userName', { required: '담당자 이름을 입력해주세요' })}
                  />
                  {errors.userName && <p className="text-sm text-destructive">{errors.userName.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">기업명 *</Label>
                  <Input
                    id="name"
                    {...register('name', { required: '기업명을 입력해주세요' })}
                  />
                  {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">기업 소개</Label>
                <Textarea
                  id="description"
                  placeholder="기업에 대해 소개해주세요. 어떤 서비스를 제공하는지, 기업 문화는 어떤지 등을 작성하면 좋습니다."
                  className="min-h-[120px]"
                  {...register('description')}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="industry">산업 분야</Label>
                  <Select value={selectedIndustry} onValueChange={v => setValue('industry', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="산업 분야 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {INDUSTRIES.map(industry => (
                        <SelectItem key={industry} value={industry}>
                          {industry}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="size">기업 규모</Label>
                  <Select
                    value={selectedSize}
                    onValueChange={v =>
                      setValue('size', v as UpdateCompanyProfileDto['size'])
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="기업 규모 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      {COMPANY_SIZES.map(size => (
                        <SelectItem key={size.value} value={size.value}>
                          {size.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">위치</Label>
                <Input id="location" placeholder="서울시 강남구" {...register('location')} />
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

      <TabsContent value="details" className="mt-6">
        <form onSubmit={handleSubmit(onSubmitBasic)}>
          <Card>
            <CardHeader>
              <CardTitle>사업자 정보</CardTitle>
              <CardDescription>사업자 등록 정보를 입력하면 인증 배지를 받을 수 있습니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="businessNumber">사업자등록번호</Label>
                <Input
                  id="businessNumber"
                  placeholder="123-45-67890"
                  {...register('businessNumber')}
                />
                <p className="text-xs text-muted-foreground">
                  사업자등록번호를 입력하면 인증 검토 후 인증 배지가 부여됩니다.
                </p>
              </div>

              {!profile.verified && profile.businessNumber && (
                <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900 rounded-lg">
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    사업자 인증이 검토 중입니다. 검토가 완료되면 알려드리겠습니다.
                  </p>
                </div>
              )}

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

      <TabsContent value="links" className="mt-6">
        <form onSubmit={handleSubmit(onSubmitBasic)}>
          <Card>
            <CardHeader>
              <CardTitle>외부 링크</CardTitle>
              <CardDescription>기업 웹사이트나 채용 페이지 링크를 추가하세요.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="website">웹사이트</Label>
                <Input id="website" type="url" placeholder="https://company.com" {...register('website')} />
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
