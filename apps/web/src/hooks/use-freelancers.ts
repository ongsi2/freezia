import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';

interface Skill {
  id: string;
  name: string;
  category: string;
}

interface FreelancerSkill {
  skill: Skill;
  level: string;
  yearsOfExp: number;
}

interface Portfolio {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  projectUrl: string | null;
  startDate: string | null;
  endDate: string | null;
}

export interface Freelancer {
  id: string;
  userId: string;
  title: string;
  bio: string | null;
  hourlyRate: number;
  availability: boolean;
  experience: number;
  grade: string;
  location: string | null;
  website: string | null;
  github: string | null;
  linkedin: string | null;
  createdAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string | null;
  };
  skills: FreelancerSkill[];
  portfolios?: Portfolio[];
  _count: {
    reviews: number;
    contracts: number;
  };
}

interface FreelancerFilters {
  page?: number;
  limit?: number;
  skills?: string[];
  minRate?: number;
  maxRate?: number;
  availability?: string;
  search?: string;
}

export function useFreelancers(filters: FreelancerFilters = {}) {
  return useQuery({
    queryKey: ['freelancers', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.page) params.set('page', String(filters.page));
      if (filters.limit) params.set('limit', String(filters.limit));
      if (filters.availability) params.set('availability', filters.availability);
      if (filters.search) params.set('search', filters.search);
      if (filters.minRate) params.set('minRate', String(filters.minRate));
      if (filters.maxRate) params.set('maxRate', String(filters.maxRate));
      if (filters.skills?.length) params.set('skills', filters.skills.join(','));

      const response = await api.getWithMeta<Freelancer[]>(`/freelancers?${params.toString()}`);
      return response;
    },
  });
}

export function useFreelancer(id: string) {
  return useQuery({
    queryKey: ['freelancer', id],
    queryFn: async () => {
      const response = await api.get<Freelancer>(`/freelancers/${id}`);
      return response;
    },
    enabled: !!id,
  });
}
