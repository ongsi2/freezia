'use client';

import { useState, useEffect } from 'react';
import { Input } from '@freezia/ui/components/input';
import { Button } from '@freezia/ui/components/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@freezia/ui/components/select';
import { Badge } from '@freezia/ui/components/badge';
import { Checkbox } from '@freezia/ui/components/checkbox';
import { Search, X, RotateCcw } from 'lucide-react';
import { useSkills } from '@/hooks/use-projects';

interface ProjectFiltersProps {
  onFilterChange: (filters: {
    search?: string;
    workType?: string;
    status?: string;
    budgetMin?: number;
    budgetMax?: number;
    duration?: string;
    location?: string;
    skills?: string[];
  }) => void;
}

const LOCATIONS = ['서울', '판교', '분당', '부산', '대전', '대구', '인천', '광주', '원격'];

export function ProjectFilters({ onFilterChange }: ProjectFiltersProps) {
  const [search, setSearch] = useState('');
  const [workType, setWorkType] = useState<string>('');
  const [status, setStatus] = useState<string>('');
  const [budgetMin, setBudgetMin] = useState<string>('');
  const [budgetMax, setBudgetMax] = useState<string>('');
  const [duration, setDuration] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  const { data: skills } = useSkills();

  // 필터 변경 시 자동 적용
  useEffect(() => {
    const timer = setTimeout(() => {
      applyFilters();
    }, 300);
    return () => clearTimeout(timer);
  }, [workType, status, duration, location, selectedSkills]);

  const applyFilters = () => {
    onFilterChange({
      search: search || undefined,
      workType: workType && workType !== 'all' ? workType : undefined,
      status: status && status !== 'all' ? status : undefined,
      budgetMin: budgetMin ? Number(budgetMin) : undefined,
      budgetMax: budgetMax ? Number(budgetMax) : undefined,
      duration: duration && duration !== 'all' ? duration : undefined,
      location: location && location !== 'all' ? location : undefined,
      skills: selectedSkills.length > 0 ? selectedSkills : undefined,
    });
  };

  const handleReset = () => {
    setSearch('');
    setWorkType('');
    setStatus('');
    setBudgetMin('');
    setBudgetMax('');
    setDuration('');
    setLocation('');
    setSelectedSkills([]);
    onFilterChange({});
  };

  const toggleSkill = (skillId: string) => {
    setSelectedSkills(prev =>
      prev.includes(skillId) ? prev.filter(id => id !== skillId) : [...prev, skillId]
    );
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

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

  const activeFilterCount = [
    workType && workType !== 'all',
    status && status !== 'all',
    budgetMin || budgetMax,
    duration && duration !== 'all',
    location && location !== 'all',
    selectedSkills.length > 0,
  ].filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="프로젝트 검색..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && applyFilters()}
            className="pl-9"
          />
        </div>
      </div>

      {/* Reset Button */}
      {activeFilterCount > 0 && (
        <Button variant="outline" size="sm" onClick={handleReset} className="w-full gap-2">
          <RotateCcw className="h-4 w-4" />
          필터 초기화 ({activeFilterCount})
        </Button>
      )}

      {/* Work Type */}
      <div>
        <label className="text-sm font-medium mb-2 block">근무 형태</label>
        <Select value={workType} onValueChange={setWorkType}>
          <SelectTrigger>
            <SelectValue placeholder="전체" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체</SelectItem>
            <SelectItem value="REMOTE">원격근무</SelectItem>
            <SelectItem value="ONSITE">상주근무</SelectItem>
            <SelectItem value="HYBRID">하이브리드</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Project Status */}
      <div>
        <label className="text-sm font-medium mb-2 block">프로젝트 상태</label>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger>
            <SelectValue placeholder="전체" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체</SelectItem>
            <SelectItem value="OPEN">모집중</SelectItem>
            <SelectItem value="IN_PROGRESS">진행중</SelectItem>
            <SelectItem value="COMPLETED">완료</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Budget Range */}
      <div>
        <label className="text-sm font-medium mb-2 block">예산 범위</label>
        <div className="flex gap-2 items-center">
          <Input
            type="number"
            placeholder="최소"
            value={budgetMin}
            onChange={e => setBudgetMin(e.target.value)}
            onBlur={applyFilters}
            className="text-sm"
          />
          <span className="text-muted-foreground">~</span>
          <Input
            type="number"
            placeholder="최대"
            value={budgetMax}
            onChange={e => setBudgetMax(e.target.value)}
            onBlur={applyFilters}
            className="text-sm"
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1">단위: 만원</p>
      </div>

      {/* Duration */}
      <div>
        <label className="text-sm font-medium mb-2 block">예상 기간</label>
        <Select value={duration} onValueChange={setDuration}>
          <SelectTrigger>
            <SelectValue placeholder="전체" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체</SelectItem>
            <SelectItem value="short">단기 (1개월 이내)</SelectItem>
            <SelectItem value="medium">중기 (1~3개월)</SelectItem>
            <SelectItem value="long">장기 (3개월 이상)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Location */}
      <div>
        <label className="text-sm font-medium mb-2 block">지역</label>
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger>
            <SelectValue placeholder="전체" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">전체</SelectItem>
            {LOCATIONS.map(loc => (
              <SelectItem key={loc} value={loc}>{loc}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Skills */}
      <div>
        <label className="text-sm font-medium mb-3 block">기술 스택</label>
        <div className="space-y-2">
          {skillsByCategory &&
            Object.entries(skillsByCategory).map(([category, categorySkills]) => (
              <div key={category} className="border rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleCategory(category)}
                  className="w-full flex items-center justify-between p-3 text-sm font-medium hover:bg-muted/50 transition-colors"
                >
                  <span>{category}</span>
                  <span className="text-xs text-muted-foreground">
                    {categorySkills?.filter(s => selectedSkills.includes(s.id)).length || 0}/{categorySkills?.length || 0}
                  </span>
                </button>
                {expandedCategories.includes(category) && (
                  <div className="p-3 pt-0 flex flex-wrap gap-1.5">
                    {categorySkills?.map(skill => (
                      <Badge
                        key={skill.id}
                        variant={selectedSkills.includes(skill.id) ? 'default' : 'outline'}
                        className="cursor-pointer text-xs"
                        onClick={() => toggleSkill(skill.id)}
                      >
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>

      {/* Selected Skills Preview */}
      {selectedSkills.length > 0 && (
        <div>
          <label className="text-sm font-medium mb-2 block">선택된 기술</label>
          <div className="flex flex-wrap gap-1.5">
            {selectedSkills.map(skillId => {
              const skill = skills?.find(s => s.id === skillId);
              return skill ? (
                <Badge key={skillId} variant="secondary" className="gap-1 text-xs">
                  {skill.name}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => toggleSkill(skillId)} />
                </Badge>
              ) : null;
            })}
          </div>
        </div>
      )}
    </div>
  );
}
