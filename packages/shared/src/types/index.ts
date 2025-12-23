import { z } from 'zod';

// ===========================================
// User Types
// ===========================================

export const UserRoleSchema = z.enum(['FREELANCER', 'COMPANY', 'ADMIN']);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  avatar: z.string().nullable(),
  role: UserRoleSchema,
  emailVerified: z.date().nullable(),
  isActive: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});
export type User = z.infer<typeof UserSchema>;

// ===========================================
// Auth Types
// ===========================================

export const LoginSchema = z.object({
  email: z.string().email('유효한 이메일을 입력해주세요'),
  password: z.string().min(8, '비밀번호는 8자 이상이어야 합니다'),
});
export type LoginInput = z.infer<typeof LoginSchema>;

export const RegisterSchema = z.object({
  email: z.string().email('유효한 이메일을 입력해주세요'),
  password: z.string().min(8, '비밀번호는 8자 이상이어야 합니다'),
  name: z.string().min(2, '이름은 2자 이상이어야 합니다'),
  role: UserRoleSchema.default('FREELANCER'),
});
export type RegisterInput = z.infer<typeof RegisterSchema>;

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

// ===========================================
// Freelancer Types
// ===========================================

export const FreelancerGradeSchema = z.enum(['ROOKIE', 'BASIC', 'PRO', 'EXPERT']);
export type FreelancerGrade = z.infer<typeof FreelancerGradeSchema>;

export const SkillLevelSchema = z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT']);
export type SkillLevel = z.infer<typeof SkillLevelSchema>;

export const FreelancerSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: z.string(),
  bio: z.string().nullable(),
  hourlyRate: z.number().nullable(),
  experience: z.number(),
  grade: FreelancerGradeSchema,
  availability: z.boolean(),
  location: z.string().nullable(),
});
export type Freelancer = z.infer<typeof FreelancerSchema>;

export const CreateFreelancerProfileSchema = z.object({
  title: z.string().min(2, '직함을 입력해주세요'),
  bio: z.string().optional(),
  hourlyRate: z.number().positive().optional(),
  experience: z.number().min(0).default(0),
  location: z.string().optional(),
  skills: z.array(z.object({
    skillId: z.string(),
    level: SkillLevelSchema,
  })).optional(),
});
export type CreateFreelancerProfileInput = z.infer<typeof CreateFreelancerProfileSchema>;

// ===========================================
// Company Types
// ===========================================

export const CompanySizeSchema = z.enum(['STARTUP', 'SMALL', 'MEDIUM', 'LARGE', 'ENTERPRISE']);
export type CompanySize = z.infer<typeof CompanySizeSchema>;

export const CompanySchema = z.object({
  id: z.string(),
  userId: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  website: z.string().nullable(),
  industry: z.string().nullable(),
  size: CompanySizeSchema.nullable(),
  location: z.string().nullable(),
  verified: z.boolean(),
});
export type Company = z.infer<typeof CompanySchema>;

export const CreateCompanyProfileSchema = z.object({
  name: z.string().min(2, '회사명을 입력해주세요'),
  description: z.string().optional(),
  website: z.string().url().optional(),
  industry: z.string().optional(),
  size: CompanySizeSchema.optional(),
  location: z.string().optional(),
  businessNumber: z.string().optional(),
});
export type CreateCompanyProfileInput = z.infer<typeof CreateCompanyProfileSchema>;

// ===========================================
// Project Types
// ===========================================

export const BudgetTypeSchema = z.enum(['FIXED', 'HOURLY', 'MONTHLY']);
export type BudgetType = z.infer<typeof BudgetTypeSchema>;

export const WorkTypeSchema = z.enum(['REMOTE', 'ONSITE', 'HYBRID']);
export type WorkType = z.infer<typeof WorkTypeSchema>;

export const ProjectStatusSchema = z.enum(['DRAFT', 'OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']);
export type ProjectStatus = z.infer<typeof ProjectStatusSchema>;

export const ProjectSchema = z.object({
  id: z.string(),
  companyId: z.string(),
  title: z.string(),
  description: z.string(),
  budget: z.number(),
  budgetType: BudgetTypeSchema,
  duration: z.number(),
  workType: WorkTypeSchema,
  status: ProjectStatusSchema,
  location: z.string().nullable(),
  deadline: z.date().nullable(),
  viewCount: z.number(),
  createdAt: z.date(),
});
export type Project = z.infer<typeof ProjectSchema>;

export const CreateProjectSchema = z.object({
  title: z.string().min(5, '프로젝트 제목은 5자 이상이어야 합니다'),
  description: z.string().min(50, '프로젝트 설명은 50자 이상이어야 합니다'),
  budget: z.number().positive('예산을 입력해주세요'),
  budgetType: BudgetTypeSchema.default('FIXED'),
  duration: z.number().positive('예상 기간을 입력해주세요'),
  workType: WorkTypeSchema.default('REMOTE'),
  location: z.string().optional(),
  deadline: z.date().optional(),
  startDate: z.date().optional(),
  skillIds: z.array(z.string()).min(1, '최소 1개 이상의 스킬을 선택해주세요'),
});
export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;

// ===========================================
// Application Types
// ===========================================

export const ApplicationStatusSchema = z.enum(['PENDING', 'REVIEWING', 'ACCEPTED', 'REJECTED', 'WITHDRAWN']);
export type ApplicationStatus = z.infer<typeof ApplicationStatusSchema>;

export const CreateApplicationSchema = z.object({
  projectId: z.string(),
  coverLetter: z.string().min(100, '자기소개서는 100자 이상 작성해주세요').optional(),
  proposedBudget: z.number().positive().optional(),
  proposedDays: z.number().positive().optional(),
});
export type CreateApplicationInput = z.infer<typeof CreateApplicationSchema>;

// ===========================================
// Pagination Types
// ===========================================

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// ===========================================
// API Response Types
// ===========================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
}

// ===========================================
// Search & Filter Types
// ===========================================

export interface ProjectSearchParams extends PaginationParams {
  q?: string;
  skills?: string[];
  budgetMin?: number;
  budgetMax?: number;
  workType?: WorkType;
  status?: ProjectStatus;
  sortBy?: 'createdAt' | 'budget' | 'deadline';
  sortOrder?: 'asc' | 'desc';
}

export interface FreelancerSearchParams extends PaginationParams {
  q?: string;
  skills?: string[];
  experienceMin?: number;
  experienceMax?: number;
  hourlyRateMin?: number;
  hourlyRateMax?: number;
  grade?: FreelancerGrade;
  availability?: boolean;
  sortBy?: 'experience' | 'hourlyRate' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}
