import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';

interface Application {
  id: string;
  projectId: string;
  freelancerId: string;
  coverLetter: string;
  proposedBudget: number | null;
  proposedDuration: number | null;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN';
  createdAt: string;
  freelancer: {
    id: string;
    title: string;
    hourlyRate: number;
    user: {
      id: string;
      name: string;
      avatar: string | null;
    };
    skills: {
      skill: {
        id: string;
        name: string;
        category: string;
      };
    }[];
  };
}

interface ApplicationsResponse {
  data: Application[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export function useProjectApplications(projectId: string) {
  return useQuery({
    queryKey: ['applications', 'project', projectId],
    queryFn: async () => {
      const response = await api.get<ApplicationsResponse>(`/projects/${projectId}/applications`);
      return response;
    },
    enabled: !!projectId,
  });
}

export function useMyApplications() {
  return useQuery({
    queryKey: ['applications', 'my'],
    queryFn: async () => {
      const response = await api.get<Application[]>('/applications/my');
      return response;
    },
  });
}

interface ReceivedApplication {
  id: string;
  projectId: string;
  freelancerId: string;
  coverLetter: string | null;
  proposedBudget: number | null;
  proposedDays: number | null;
  status: 'PENDING' | 'REVIEWING' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN';
  createdAt: string;
  project: {
    id: string;
    title: string;
    budget: number;
    status: string;
  };
  freelancer: {
    id: string;
    title: string;
    hourlyRate: number | null;
    experience: number;
    user: {
      id: string;
      name: string;
      avatar: string | null;
    };
    skills: {
      skill: {
        id: string;
        name: string;
        category: string;
      };
    }[];
  };
}

export function useReceivedApplications() {
  return useQuery({
    queryKey: ['applications', 'received'],
    queryFn: async () => {
      const response = await api.get<ReceivedApplication[]>('/applications/received');
      return response;
    },
  });
}

export function useApplyToProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      projectId: string;
      coverLetter: string;
      proposedBudget?: number;
      proposedDuration?: number;
    }) => {
      return api.post<Application>(`/projects/${data.projectId}/apply`, {
        coverLetter: data.coverLetter,
        proposedBudget: data.proposedBudget,
        proposedDuration: data.proposedDuration,
      });
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      queryClient.invalidateQueries({ queryKey: ['project', variables.projectId] });
    },
  });
}

export function useUpdateApplicationStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      applicationId,
      status,
    }: {
      applicationId: string;
      status: 'ACCEPTED' | 'REJECTED';
    }) => {
      return api.patch<Application>(`/applications/${applicationId}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });
}

export function useWithdrawApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (applicationId: string) => {
      return api.delete(`/applications/${applicationId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });
}
