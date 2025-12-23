'use client';

import { useState } from 'react';
import { useFreelancers } from '@/hooks/use-freelancers';
import { FreelancerCard } from '@/components/freelancers/freelancer-card';
import { FreelancerCardSkeleton } from '@/components/freelancers/freelancer-card-skeleton';
import { FreelancerListItem, FreelancerListItemSkeleton } from '@/components/freelancers/freelancer-list-item';
import { FreelancerFilters } from '@/components/freelancers/freelancer-filters';
import { Button } from '@freezia/ui/components/button';
import { ChevronLeft, ChevronRight, Users, LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';

type ViewMode = 'grid' | 'list';

export default function FreelancersPage() {
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState<{
    search?: string;
    availability?: string;
    grade?: string;
    experienceMin?: number;
    experienceMax?: number;
    location?: string;
    skills?: string[];
  }>({});

  const { data, isLoading, error } = useFreelancers({ page, limit: 12, ...filters });

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setPage(1);
  };

  return (
    <div className="container py-8 px-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">프리랜서 찾기</h1>
          <p className="text-muted-foreground">
            {data?.meta?.total
              ? `${data.meta.total}명의 프리랜서가 등록되어 있습니다`
              : '원하는 조건의 프리랜서를 찾아보세요'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile Filter Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowMobileFilters(true)}
            className="lg:hidden gap-1.5"
          >
            <SlidersHorizontal className="h-4 w-4" />
            필터
          </Button>

          {/* View Toggle */}
          <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
            <Button
              variant={viewMode === 'list' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="gap-1.5"
            >
              <List className="h-4 w-4" />
              <span className="hidden sm:inline">리스트</span>
            </Button>
            <Button
              variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="gap-1.5"
            >
              <LayoutGrid className="h-4 w-4" />
              <span className="hidden sm:inline">그리드</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden lg:block w-72 shrink-0">
          <div className="sticky top-24 bg-card border rounded-xl p-6">
            <h2 className="font-semibold mb-6">필터</h2>
            <FreelancerFilters onFilterChange={handleFilterChange} />
          </div>
        </aside>

        {/* Mobile Filters Overlay */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilters(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-80 max-w-full bg-background p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-semibold">필터</h2>
                <Button variant="ghost" size="icon" onClick={() => setShowMobileFilters(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <FreelancerFilters onFilterChange={(f) => { handleFilterChange(f); setShowMobileFilters(false); }} />
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {/* Freelancer List */}
          {isLoading ? (
            viewMode === 'grid' ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <FreelancerCardSkeleton key={i} />
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FreelancerListItemSkeleton key={i} />
                ))}
              </div>
            )
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-destructive">프리랜서 목록을 불러오는데 실패했습니다.</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                다시 시도
              </Button>
            </div>
          ) : !data?.data?.length ? (
            <div className="text-center py-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                <Users className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">프리랜서가 없습니다</h3>
              <p className="text-muted-foreground">
                현재 조건에 맞는 프리랜서가 없습니다. 필터를 변경해보세요.
              </p>
            </div>
          ) : (
            <>
              {viewMode === 'grid' ? (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {data?.data?.map(freelancer => (
                    <FreelancerCard key={freelancer.id} freelancer={freelancer} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {data?.data?.map(freelancer => (
                    <FreelancerListItem key={freelancer.id} freelancer={freelancer} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {data?.meta && data.meta.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={!data.meta.hasPrev}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    이전
                  </Button>
                  <span className="text-sm text-muted-foreground px-4">
                    {data.meta.page} / {data.meta.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage(p => p + 1)}
                    disabled={!data.meta.hasNext}
                  >
                    다음
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
