// ===========================================
// Application Constants
// ===========================================

export const APP_NAME = 'Freezia';
export const APP_DESCRIPTION = 'AI-powered freelancer matching platform';

// ===========================================
// Fee Rates
// ===========================================

export const FEE_RATES = {
  DEFAULT: 0.08, // 8%
  PRO: 0.07,     // 7%
  EXPERT: 0.06,  // 6%
} as const;

export const getFeeRate = (grade: string): number => {
  switch (grade) {
    case 'EXPERT':
      return FEE_RATES.EXPERT;
    case 'PRO':
      return FEE_RATES.PRO;
    default:
      return FEE_RATES.DEFAULT;
  }
};

// ===========================================
// Pagination
// ===========================================

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
} as const;

// ===========================================
// File Upload
// ===========================================

export const FILE_UPLOAD = {
  MAX_SIZE: 10 * 1024 * 1024, // 10MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  MAX_PORTFOLIO_IMAGES: 10,
} as const;

// ===========================================
// Validation
// ===========================================

export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
  BIO_MAX_LENGTH: 1000,
  PROJECT_TITLE_MIN_LENGTH: 5,
  PROJECT_TITLE_MAX_LENGTH: 100,
  PROJECT_DESCRIPTION_MIN_LENGTH: 50,
  PROJECT_DESCRIPTION_MAX_LENGTH: 5000,
  COVER_LETTER_MIN_LENGTH: 100,
  COVER_LETTER_MAX_LENGTH: 3000,
} as const;

// ===========================================
// Budget Ranges
// ===========================================

export const BUDGET_RANGES = [
  { label: '100만원 미만', min: 0, max: 1000000 },
  { label: '100만원 ~ 500만원', min: 1000000, max: 5000000 },
  { label: '500만원 ~ 1,000만원', min: 5000000, max: 10000000 },
  { label: '1,000만원 ~ 3,000만원', min: 10000000, max: 30000000 },
  { label: '3,000만원 ~ 5,000만원', min: 30000000, max: 50000000 },
  { label: '5,000만원 이상', min: 50000000, max: Infinity },
] as const;

// ===========================================
// Experience Ranges
// ===========================================

export const EXPERIENCE_RANGES = [
  { label: '신입', min: 0, max: 0 },
  { label: '1~3년', min: 1, max: 3 },
  { label: '4~6년', min: 4, max: 6 },
  { label: '7~10년', min: 7, max: 10 },
  { label: '10년 이상', min: 10, max: Infinity },
] as const;

// ===========================================
// Skill Categories
// ===========================================

export const SKILL_CATEGORIES = [
  'Frontend',
  'Backend',
  'Database',
  'DevOps',
  'AI/ML',
  'Design',
  'Blockchain',
  'Mobile',
  'Other',
] as const;

// ===========================================
// Work Type Labels
// ===========================================

export const WORK_TYPE_LABELS = {
  REMOTE: '원격',
  ONSITE: '상주',
  HYBRID: '혼합',
} as const;

// ===========================================
// Budget Type Labels
// ===========================================

export const BUDGET_TYPE_LABELS = {
  FIXED: '고정가',
  HOURLY: '시간제',
  MONTHLY: '월정액',
} as const;

// ===========================================
// Project Status Labels
// ===========================================

export const PROJECT_STATUS_LABELS = {
  DRAFT: '임시저장',
  OPEN: '모집중',
  IN_PROGRESS: '진행중',
  COMPLETED: '완료',
  CANCELLED: '취소',
} as const;

// ===========================================
// Application Status Labels
// ===========================================

export const APPLICATION_STATUS_LABELS = {
  PENDING: '검토 대기',
  REVIEWING: '검토 중',
  ACCEPTED: '합격',
  REJECTED: '불합격',
  WITHDRAWN: '철회',
} as const;

// ===========================================
// Freelancer Grade Labels
// ===========================================

export const FREELANCER_GRADE_LABELS = {
  ROOKIE: '루키',
  BASIC: '베이직',
  PRO: '프로',
  EXPERT: '전문가',
} as const;

// ===========================================
// Company Size Labels
// ===========================================

export const COMPANY_SIZE_LABELS = {
  STARTUP: '스타트업 (1-10명)',
  SMALL: '소기업 (11-50명)',
  MEDIUM: '중기업 (51-200명)',
  LARGE: '대기업 (201-1000명)',
  ENTERPRISE: '엔터프라이즈 (1000명+)',
} as const;

// ===========================================
// API Routes
// ===========================================

export const API_ROUTES = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  USERS: '/users',
  FREELANCERS: '/freelancers',
  COMPANIES: '/companies',
  PROJECTS: '/projects',
  APPLICATIONS: '/applications',
  CONTRACTS: '/contracts',
  PAYMENTS: '/payments',
  MESSAGES: '/messages',
  NOTIFICATIONS: '/notifications',
  SKILLS: '/skills',
  SEARCH: '/search',
  UPLOAD: '/upload',
} as const;

// ===========================================
// Error Codes
// ===========================================

export const ERROR_CODES = {
  // Auth errors
  INVALID_CREDENTIALS: 'INVALID_CREDENTIALS',
  EMAIL_ALREADY_EXISTS: 'EMAIL_ALREADY_EXISTS',
  TOKEN_EXPIRED: 'TOKEN_EXPIRED',
  TOKEN_INVALID: 'TOKEN_INVALID',
  UNAUTHORIZED: 'UNAUTHORIZED',

  // Validation errors
  VALIDATION_ERROR: 'VALIDATION_ERROR',

  // Resource errors
  NOT_FOUND: 'NOT_FOUND',
  ALREADY_EXISTS: 'ALREADY_EXISTS',

  // Permission errors
  FORBIDDEN: 'FORBIDDEN',

  // Server errors
  INTERNAL_ERROR: 'INTERNAL_ERROR',

  // Business logic errors
  PROJECT_CLOSED: 'PROJECT_CLOSED',
  ALREADY_APPLIED: 'ALREADY_APPLIED',
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',
} as const;
