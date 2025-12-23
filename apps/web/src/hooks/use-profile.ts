import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';

// Freelancer Profile Types
export interface FreelancerProfile {
  id: string;
  userId: string;
  title: string;
  bio: string | null;
  hourlyRate: number | null;
  experience: number;
  grade: 'ROOKIE' | 'BASIC' | 'PRO' | 'EXPERT';
  availability: boolean;
  location: string | null;
  website: string | null;
  github: string | null;
  linkedin: string | null;
  skills: {
    skill: { id: string; name: string; category: string };
    level: string;
  }[];
  portfolios: {
    id: string;
    title: string;
    description: string | null;
    url: string | null;
  }[];
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string | null;
    role: string;
  };
}

export interface UpdateFreelancerProfileDto {
  title?: string;
  bio?: string;
  hourlyRate?: number;
  experience?: number;
  availability?: boolean;
  location?: string;
  website?: string;
  github?: string;
  linkedin?: string;
}

export interface UpdateSkillsDto {
  skills: { skillId: string; level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT' }[];
}

export interface UpdateUserDto {
  name?: string;
  avatar?: string;
}

// Company Profile Types
export interface CompanyProfile {
  id: string;
  userId: string;
  name: string;
  description: string | null;
  website: string | null;
  industry: string | null;
  size: 'STARTUP' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'ENTERPRISE' | null;
  location: string | null;
  logo: string | null;
  businessNumber: string | null;
  verified: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string | null;
    role: string;
  };
}

export interface UpdateCompanyProfileDto {
  name?: string;
  description?: string;
  website?: string;
  industry?: string;
  size?: 'STARTUP' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'ENTERPRISE';
  location?: string;
  logo?: string;
  businessNumber?: string;
}

// Freelancer Hooks
export function useFreelancerProfile() {
  return useQuery({
    queryKey: ['freelancer-profile'],
    queryFn: async () => {
      const response = await api.get<FreelancerProfile>('/freelancers/me/profile');
      return response;
    },
  });
}

export function useUpdateFreelancerProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateFreelancerProfileDto) => {
      return api.put<FreelancerProfile>('/freelancers/me/profile', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['freelancer-profile'] });
    },
  });
}

export function useUpdateFreelancerSkills() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateSkillsDto) => {
      return api.put<FreelancerProfile>('/freelancers/me/skills', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['freelancer-profile'] });
    },
  });
}

export function useUpdateFreelancerUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateUserDto) => {
      return api.put('/freelancers/me/user', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['freelancer-profile'] });
    },
  });
}

// Company Hooks
export function useCompanyProfile() {
  return useQuery({
    queryKey: ['company-profile'],
    queryFn: async () => {
      const response = await api.get<CompanyProfile>('/companies/me/profile');
      return response;
    },
  });
}

export function useUpdateCompanyProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateCompanyProfileDto) => {
      return api.put<CompanyProfile>('/companies/me/profile', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company-profile'] });
    },
  });
}

export function useUpdateCompanyUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateUserDto) => {
      return api.put('/companies/me/user', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company-profile'] });
    },
  });
}

// Skills Hook
export interface Skill {
  id: string;
  name: string;
  slug: string;
  category: string;
}

export function useSkills() {
  return useQuery({
    queryKey: ['skills'],
    queryFn: async () => {
      const response = await api.get<Skill[]>('/skills');
      return response;
    },
  });
}
