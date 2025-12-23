'use client';

import { useState } from 'react';
import { useProjects } from '@/hooks/use-projects';
import { ProjectCard } from '@/components/projects/project-card';
import { ProjectCardSkeleton } from '@/components/projects/project-card-skeleton';
import { ProjectListItem, ProjectListItemSkeleton } from '@/components/projects/project-list-item';
import { ProjectFilters } from '@/components/projects/project-filters';
import { Button } from '@freezia/ui/components/button';
import { ChevronLeft, ChevronRight, Briefcase, LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';

type ViewMode = 'grid' | 'list';

export default function ProjectsPage() {
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filters, setFilters] = useState<{
    search?: string;
    workType?: string;
    status?: string;
    budgetMin?: number;
    budgetMax?: number;
    duration?: string;
    location?: string;
    skills?: string[];
  }>({});

  const { data, isLoading, error } = useProjects({
    page,
    limit: viewMode === 'grid' ? 12 : 10,
    ...filters
  });

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setPage(1);
  };

  return (
    <div className="container py-8 px-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">프로젝트 찾기</h1>
          <p className="text-muted-foreground">
            {data?.meta?.total ? `${data.meta.total}개의 프로젝트가 있습니다` : '프로젝트를 찾아보세요'}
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
            <ProjectFilters onFilterChange={handleFilterChange} />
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
              <ProjectFilters onFilterChange={(f) => { handleFilterChange(f); setShowMobileFilters(false); }} />
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {/* Project List/Grid */}
          {isLoading ? (
            viewMode === 'grid' ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <ProjectCardSkeleton key={i} />
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <ProjectListItemSkeleton key={i} />
                ))}
              </div>
            )
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-destructive">프로젝트를 불러오는데 실패했습니다.</p>
              <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                다시 시도
              </Button>
            </div>
          ) : data?.data?.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">프로젝트가 없습니다</h3>
              <p className="text-muted-foreground">
                {filters.search ? (
                  <>'{filters.search}'에 대한 검색 결과가 없습니다.</>
                ) : (
                  <>현재 조건에 맞는 프로젝트가 없습니다. 필터를 변경해보세요.</>
                )}
              </p>
            </div>
          ) : (
            <>
              {viewMode === 'grid' ? (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {data?.data?.map(project => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {data?.data?.map(project => (
                    <ProjectListItem key={project.id} project={project} />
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
