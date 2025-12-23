import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';

interface Skill {
  id: string;
  name: string;
  category: string;
}

interface ProjectSkill {
  skill: Skill;
}

interface Company {
  id: string;
  name: string;
  user: {
    name: string;
    avatar: string | null;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  budget: number;
  budgetType: 'FIXED' | 'HOURLY' | 'MONTHLY';
  duration: number;
  workType: 'REMOTE' | 'ONSITE' | 'HYBRID';
  status: 'DRAFT' | 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  location: string | null;
  deadline: string | null;
  viewCount: number;
  createdAt: string;
  company: Company;
  skills: ProjectSkill[];
  _count: {
    applications: number;
  };
}

interface ProjectsResponse {
  data: Project[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

interface ProjectFilters {
  page?: number;
  limit?: number;
  search?: string;
  skills?: string[];
  workType?: string;
  budgetMin?: number;
  budgetMax?: number;
}

export function useProjects(filters: ProjectFilters = {}) {
  return useQuery({
    queryKey: ['projects', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.page) params.set('page', String(filters.page));
      if (filters.limit) params.set('limit', String(filters.limit));
      if (filters.search) params.set('search', filters.search);
      if (filters.workType && filters.workType !== 'all') params.set('workType', filters.workType);
      if (filters.skills?.length) params.set('skills', filters.skills.join(','));

      const response = await api.get<ProjectsResponse>(`/projects?${params.toString()}`);
      return response;
    },
  });
}

export function useProject(id: string) {
  return useQuery({
    queryKey: ['project', id],
    queryFn: async () => {
      const response = await api.get<Project>(`/projects/${id}`);
      return response;
    },
    enabled: !!id,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      title: string;
      description: string;
      budget: number;
      budgetType: string;
      duration: number;
      workType: string;
      skillIds: string[];
    }) => {
      return api.post<Project>('/projects', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

export function useSkills() {
  return useQuery({
    queryKey: ['skills'],
    queryFn: async () => {
      const response = await api.get<Skill[]>('/skills');
      return response;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}

export function useSkillCategories() {
  return useQuery({
    queryKey: ['skill-categories'],
    queryFn: async () => {
      const response = await api.get<string[]>('/skills/categories');
      return response;
    },
    staleTime: 1000 * 60 * 60, // 1 hour
  });
}
