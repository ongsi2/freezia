# 프리랜서 플랫폼 개발 블루프린트

## 1. 경쟁사 분석 요약

### 주요 플랫폼 비교

| 항목 | 이랜서 | 원티드긱스 | 위시켓 |
|------|--------|------------|--------|
| **설립** | 2000년 | 원티드랩 산하 | 2012년 |
| **프리랜서** | 41만 명 | - | 10만+ 기업 |
| **누적 거래액** | 1.1조 원 | - | 2,000억 원 |
| **수수료** | 10-15% | 7-10% | 5-20% |
| **특징** | 26년 데이터, 98% 재의뢰율 | 1대1 매칭 매니저 | 에스크로 시스템 |

### 공통 핵심 기능
- 프리랜서/기업 회원 시스템
- 프로젝트 등록 및 검색
- 매칭 시스템 (수동/자동)
- 실시간 채팅/메시징
- 계약 및 결제 시스템
- 리뷰/평가 시스템
- 에스크로 대금보호

---

## 2. 추천 기술 스택

### Frontend

```yaml
Framework: Next.js 15 (App Router)
Language: TypeScript 5.x
Styling: Tailwind CSS 3.x + shadcn/ui
State Management: Zustand (전역) + TanStack Query (서버)
Form: React Hook Form + Zod
Animation: Framer Motion
Charts: Recharts (대시보드용)
```

**선택 이유:**
- Next.js 15: SSR/SSG로 SEO 최적화, App Router로 최신 패턴 적용
- shadcn/ui: 커스터마이징 가능한 고품질 컴포넌트
- Zustand: Redux 대비 간결하고 빠름
- TanStack Query: 서버 상태 관리 + 캐싱 최적화

### Backend

```yaml
Framework: NestJS 10.x
Language: TypeScript 5.x
ORM: Prisma 5.x
Validation: class-validator + class-transformer
Authentication: Passport.js (JWT + OAuth)
File Upload: Multer + AWS S3
API Documentation: Swagger (OpenAPI)
```

**선택 이유:**
- NestJS: 엔터프라이즈급 구조, DI 패턴, 모듈화
- Prisma: Type-safe ORM, 마이그레이션 관리 용이
- 모노레포 구조로 프론트/백엔드 타입 공유 가능

### Database

```yaml
Primary DB: PostgreSQL 16
Cache: Redis 7.x (세션, 캐싱, 실시간 기능)
Search Engine: Meilisearch (또는 Elasticsearch)
Vector DB: Pinecone (AI 매칭/추천용)
File Storage: AWS S3 + CloudFront CDN
```

**선택 이유:**
- PostgreSQL: JSONB 지원, 풀텍스트 검색, 확장성
- Meilisearch: Elasticsearch 대비 설정 간단, 한글 검색 우수
- Pinecone: AI 기반 의미 검색 및 추천

### Infrastructure

```yaml
Cloud Provider: AWS
  - Compute: ECS Fargate (서버리스 컨테이너)
  - Database: RDS PostgreSQL
  - Cache: ElastiCache Redis
  - Storage: S3 + CloudFront
  - DNS: Route 53
  - SSL: ACM (무료 인증서)

CI/CD: GitHub Actions
Container: Docker + Docker Compose
IaC: Terraform (인프라 코드화)
Monitoring:
  - APM: Sentry
  - Logs: CloudWatch
  - Metrics: Grafana + Prometheus
```

### Payment & Communication

```yaml
Payment:
  PG: Toss Payments (국내)
  Global: Stripe (해외 확장 시)
  Escrow: 자체 구현 (PG 가상계좌 활용)

Communication:
  Real-time: Socket.io
  Email: AWS SES
  SMS: 알리고 / Twilio
  Push: Firebase Cloud Messaging
```

### AI/ML Stack

```yaml
LLM: OpenAI API (GPT-4)
  - 프로젝트 요약 생성
  - 스킬 자동 추출
  - 챗봇 상담

Embedding: OpenAI Embeddings
Vector Search: Pinecone
  - 프리랜서-프로젝트 의미 매칭
  - 유사 프로젝트 검색

Framework: LangChain (RAG 파이프라인)
```

---

## 3. 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client Layer                            │
├─────────────────────────────────────────────────────────────────┤
│  Next.js 15 (Vercel)  │  Mobile App (React Native - Phase 3)   │
└──────────────┬────────────────────────────────────┬─────────────┘
               │                                    │
               ▼                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                         API Gateway                             │
│                    (AWS API Gateway / Nginx)                    │
└──────────────────────────────┬──────────────────────────────────┘
                               │
               ┌───────────────┼───────────────┐
               ▼               ▼               ▼
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│   API Server     │ │   WebSocket      │ │   Worker         │
│   (NestJS)       │ │   Server         │ │   (Background)   │
│   - REST API     │ │   - 실시간 채팅   │ │   - 이메일 발송   │
│   - GraphQL      │ │   - 알림          │ │   - 정산 처리     │
└────────┬─────────┘ └────────┬─────────┘ └────────┬─────────┘
         │                    │                    │
         └────────────────────┼────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        Data Layer                               │
├─────────────────┬─────────────────┬─────────────────────────────┤
│  PostgreSQL     │  Redis          │  Meilisearch                │
│  (Primary DB)   │  (Cache/Queue)  │  (Full-text Search)         │
├─────────────────┴─────────────────┴─────────────────────────────┤
│  AWS S3 (Files)  │  Pinecone (Vector DB)  │  CloudFront (CDN)   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 4. 핵심 기능 명세

### Phase 1: MVP (3-4개월)

#### 회원 시스템
- [ ] 이메일 회원가입/로그인
- [ ] 소셜 로그인 (Google, Kakao, GitHub)
- [ ] 프리랜서/기업 역할 분리
- [ ] 프로필 관리 (기본 정보, 스킬, 경력)
- [ ] 포트폴리오 업로드

#### 프로젝트 시스템
- [ ] 프로젝트 등록 (제목, 설명, 예산, 기간, 필요 스킬)
- [ ] 프로젝트 검색 (키워드, 필터)
- [ ] 프로젝트 상세 페이지
- [ ] 프로젝트 지원하기
- [ ] 지원자 목록 관리

#### 매칭 시스템
- [ ] 수동 매칭 (기업이 프리랜서 선택)
- [ ] 프로젝트 추천 (기본 필터 기반)
- [ ] 지원 상태 관리 (지원 → 검토 중 → 합격/불합격)

#### 커뮤니케이션
- [ ] 1:1 메시지 (기본)
- [ ] 이메일 알림
- [ ] 인앱 알림

### Phase 2: 고도화 (2-3개월)

#### 결제/계약
- [ ] 계약서 생성 (템플릿 기반)
- [ ] 에스크로 결제 (착수금 → 중도금 → 잔금)
- [ ] 세금계산서 발행 연동
- [ ] 정산 시스템

#### AI 기능
- [ ] AI 기반 프로젝트-프리랜서 매칭
- [ ] 스킬 자동 추출 (이력서/포트폴리오에서)
- [ ] 유사 프로젝트 검색
- [ ] 프로젝트 견적 추천

#### 신뢰 시스템
- [ ] 프리랜서 등급 시스템 (Rookie → Pro → Expert)
- [ ] 리뷰/평점 시스템
- [ ] 인증 배지 (경력, 학력, 자격증)
- [ ] 프로젝트 완료율 표시

### Phase 3: 확장 (2-3개월)

#### 실시간 기능
- [ ] 실시간 채팅 (Socket.io)
- [ ] 푸시 알림
- [ ] 실시간 프로젝트 피드

#### 관리자 시스템
- [ ] 어드민 대시보드
- [ ] 분쟁 조정 시스템
- [ ] 수수료 관리
- [ ] 사용자 관리

#### 부가 기능
- [ ] 프로젝트 관리 도구 (칸반 보드)
- [ ] 타임 트래킹
- [ ] 모바일 앱 (React Native)
- [ ] 다국어 지원

---

## 5. 데이터베이스 스키마 (Core)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// 사용자
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  password      String?
  name          String
  avatar        String?
  role          UserRole  @default(FREELANCER)
  emailVerified Boolean   @default(false)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  freelancer    Freelancer?
  company       Company?
  messages      Message[]
  notifications Notification[]
}

enum UserRole {
  FREELANCER
  COMPANY
  ADMIN
}

// 프리랜서 프로필
model Freelancer {
  id           String   @id @default(cuid())
  userId       String   @unique
  user         User     @relation(fields: [userId], references: [id])
  title        String   // 직함 (예: "풀스택 개발자")
  bio          String?  @db.Text
  hourlyRate   Int?     // 시간당 단가
  experience   Int      @default(0) // 경력 년수
  grade        FreelancerGrade @default(ROOKIE)
  skills       Skill[]
  portfolios   Portfolio[]
  applications Application[]
  contracts    Contract[]
  reviews      Review[]
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}

enum FreelancerGrade {
  ROOKIE
  BASIC
  PRO
  EXPERT
}

// 기업 프로필
model Company {
  id          String    @id @default(cuid())
  userId      String    @unique
  user        User      @relation(fields: [userId], references: [id])
  name        String
  description String?   @db.Text
  website     String?
  industry    String?
  size        CompanySize?
  projects    Project[]
  contracts   Contract[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

enum CompanySize {
  STARTUP    // 1-10명
  SMALL      // 11-50명
  MEDIUM     // 51-200명
  LARGE      // 201-1000명
  ENTERPRISE // 1000명+
}

// 스킬
model Skill {
  id          String       @id @default(cuid())
  name        String       @unique
  category    String       // Frontend, Backend, Design 등
  freelancers Freelancer[]
  projects    Project[]
}

// 포트폴리오
model Portfolio {
  id           String     @id @default(cuid())
  freelancerId String
  freelancer   Freelancer @relation(fields: [freelancerId], references: [id])
  title        String
  description  String?    @db.Text
  url          String?
  images       String[]   // S3 URLs
  createdAt    DateTime   @default(now())
}

// 프로젝트
model Project {
  id           String        @id @default(cuid())
  companyId    String
  company      Company       @relation(fields: [companyId], references: [id])
  title        String
  description  String        @db.Text
  budget       Int           // 예산 (원)
  budgetType   BudgetType    @default(FIXED)
  duration     Int           // 예상 기간 (일)
  workType     WorkType      @default(REMOTE)
  status       ProjectStatus @default(OPEN)
  skills       Skill[]
  applications Application[]
  contract     Contract?
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
  deadline     DateTime?     // 지원 마감일
}

enum BudgetType {
  FIXED      // 고정가
  HOURLY     // 시간제
  MONTHLY    // 월정액
}

enum WorkType {
  REMOTE     // 원격
  ONSITE     // 상주
  HYBRID     // 혼합
}

enum ProjectStatus {
  DRAFT      // 임시저장
  OPEN       // 모집중
  IN_PROGRESS // 진행중
  COMPLETED  // 완료
  CANCELLED  // 취소
}

// 지원
model Application {
  id           String            @id @default(cuid())
  projectId    String
  project      Project           @relation(fields: [projectId], references: [id])
  freelancerId String
  freelancer   Freelancer        @relation(fields: [freelancerId], references: [id])
  coverLetter  String?           @db.Text
  proposedBudget Int?
  status       ApplicationStatus @default(PENDING)
  createdAt    DateTime          @default(now())
  updatedAt    DateTime          @updatedAt

  @@unique([projectId, freelancerId])
}

enum ApplicationStatus {
  PENDING    // 검토 대기
  REVIEWING  // 검토 중
  ACCEPTED   // 합격
  REJECTED   // 불합격
  WITHDRAWN  // 철회
}

// 계약
model Contract {
  id           String         @id @default(cuid())
  projectId    String         @unique
  project      Project        @relation(fields: [projectId], references: [id])
  freelancerId String
  freelancer   Freelancer     @relation(fields: [freelancerId], references: [id])
  companyId    String
  company      Company        @relation(fields: [companyId], references: [id])
  amount       Int            // 계약 금액
  startDate    DateTime
  endDate      DateTime
  status       ContractStatus @default(PENDING)
  payments     Payment[]
  createdAt    DateTime       @default(now())
  updatedAt    DateTime       @updatedAt
}

enum ContractStatus {
  PENDING     // 계약 대기
  ACTIVE      // 진행 중
  COMPLETED   // 완료
  DISPUTED    // 분쟁
  CANCELLED   // 취소
}

// 결제 (에스크로)
model Payment {
  id          String        @id @default(cuid())
  contractId  String
  contract    Contract      @relation(fields: [contractId], references: [id])
  amount      Int
  type        PaymentType
  status      PaymentStatus @default(PENDING)
  paidAt      DateTime?
  releasedAt  DateTime?
  createdAt   DateTime      @default(now())
}

enum PaymentType {
  DEPOSIT     // 착수금
  MILESTONE   // 중도금
  FINAL       // 잔금
}

enum PaymentStatus {
  PENDING     // 대기
  PAID        // 입금 완료 (에스크로 보관)
  RELEASED    // 정산 완료
  REFUNDED    // 환불
}

// 리뷰
model Review {
  id           String     @id @default(cuid())
  freelancerId String
  freelancer   Freelancer @relation(fields: [freelancerId], references: [id])
  reviewerId   String     // 리뷰 작성자 (기업 userId)
  rating       Int        // 1-5
  comment      String?    @db.Text
  createdAt    DateTime   @default(now())
}

// 메시지
model Message {
  id         String   @id @default(cuid())
  senderId   String
  sender     User     @relation(fields: [senderId], references: [id])
  receiverId String
  content    String   @db.Text
  isRead     Boolean  @default(false)
  createdAt  DateTime @default(now())
}

// 알림
model Notification {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  type      String
  title     String
  message   String
  isRead    Boolean  @default(false)
  link      String?
  createdAt DateTime @default(now())
}
```

---

## 6. API 엔드포인트 설계

### 인증 (Auth)
```
POST   /api/auth/register          - 회원가입
POST   /api/auth/login             - 로그인
POST   /api/auth/logout            - 로그아웃
POST   /api/auth/refresh           - 토큰 갱신
POST   /api/auth/forgot-password   - 비밀번호 찾기
POST   /api/auth/reset-password    - 비밀번호 재설정
GET    /api/auth/me                - 현재 사용자 정보
```

### 프리랜서 (Freelancers)
```
GET    /api/freelancers            - 프리랜서 목록 (검색/필터)
GET    /api/freelancers/:id        - 프리랜서 상세
PUT    /api/freelancers/:id        - 프로필 수정
GET    /api/freelancers/:id/portfolio - 포트폴리오 목록
POST   /api/freelancers/:id/portfolio - 포트폴리오 추가
```

### 프로젝트 (Projects)
```
GET    /api/projects               - 프로젝트 목록 (검색/필터)
POST   /api/projects               - 프로젝트 등록
GET    /api/projects/:id           - 프로젝트 상세
PUT    /api/projects/:id           - 프로젝트 수정
DELETE /api/projects/:id           - 프로젝트 삭제
GET    /api/projects/:id/applications - 지원자 목록
```

### 지원 (Applications)
```
POST   /api/applications           - 프로젝트 지원
GET    /api/applications/:id       - 지원 상세
PUT    /api/applications/:id       - 지원 수정
DELETE /api/applications/:id       - 지원 철회
PATCH  /api/applications/:id/status - 지원 상태 변경 (기업용)
```

### 계약 (Contracts)
```
POST   /api/contracts              - 계약 생성
GET    /api/contracts/:id          - 계약 상세
PUT    /api/contracts/:id          - 계약 수정
PATCH  /api/contracts/:id/status   - 계약 상태 변경
```

### 결제 (Payments)
```
POST   /api/payments               - 결제 생성 (에스크로 입금)
POST   /api/payments/:id/release   - 정산 요청
GET    /api/payments/history       - 결제 내역
```

### 메시지 (Messages)
```
GET    /api/messages               - 대화 목록
GET    /api/messages/:userId       - 특정 사용자와의 대화
POST   /api/messages               - 메시지 전송
```

### AI 기능
```
POST   /api/ai/match               - AI 매칭 추천
POST   /api/ai/extract-skills      - 스킬 자동 추출
GET    /api/ai/similar-projects    - 유사 프로젝트 검색
POST   /api/ai/estimate            - 프로젝트 견적 추천
```

---

## 7. 개발 일정 및 비용

### 개발 일정 (AI 활용 시)

```
총 개발 기간: 5-7개월

Phase 1: MVP (12주)
├── Week 1-2: 기획 & 설계
│   ├── 요구사항 정의
│   ├── DB 스키마 설계
│   ├── API 설계
│   └── UI/UX 와이어프레임
├── Week 3-6: 코어 개발
│   ├── 인증 시스템
│   ├── 프리랜서/기업 프로필
│   ├── 프로젝트 CRUD
│   └── 검색/필터링
├── Week 7-9: 매칭 & 커뮤니케이션
│   ├── 지원 시스템
│   ├── 기본 메시징
│   └── 알림 시스템
├── Week 10-12: 테스트 & 배포
│   ├── 통합 테스트
│   ├── 베타 테스트
│   └── 프로덕션 배포

Phase 2: 고도화 (8-10주)
├── Week 13-16: 결제/계약
│   ├── PG 연동
│   ├── 에스크로 시스템
│   └── 계약서 생성
├── Week 17-20: AI 기능
│   ├── 매칭 알고리즘
│   ├── 스킬 추출
│   └── 추천 시스템

Phase 3: 확장 (6-8주)
├── Week 21-24: 실시간 & 관리자
│   ├── 실시간 채팅
│   ├── 어드민 대시보드
│   └── 분쟁 조정
├── Week 25-28: 모바일 & 최적화
│   ├── 모바일 앱 (선택)
│   ├── 성능 최적화
│   └── 보안 강화
```

### 개발 비용

#### 최소 구성 (1인 개발)
```
개발자 (풀스택 시니어): 6개월 x 600만원 = 3,600만원
AI 도구 비용: 6개월 x 30만원 = 180만원
서버 인프라: 6개월 x 50만원 = 300만원
디자인 외주: 300만원
기타 (도메인, 법률 등): 200만원
────────────────────────────────
총: 약 4,580만원
```

#### 권장 구성 (2-3인)
```
풀스택 개발자 (시니어): 6개월 x 700만원 = 4,200만원
풀스택 개발자 (주니어): 6개월 x 450만원 = 2,700만원
UI/UX 디자이너 (파트타임): 3개월 x 400만원 = 1,200만원
AI 도구 비용: 6개월 x 50만원 = 300만원
서버 인프라: 6개월 x 100만원 = 600만원
법률 자문: 500만원
마케팅 초기: 500만원
예비비: 500만원
────────────────────────────────
총: 약 1억 500만원
```

### 월간 운영 비용 (런칭 후)

```
서버 인프라 (AWS): 150-300만원
  - ECS Fargate: 50-100만원
  - RDS PostgreSQL: 30-50만원
  - Redis: 20-30만원
  - S3 + CloudFront: 20-40만원
  - 기타: 30-80만원

외부 서비스: 50-100만원
  - Meilisearch Cloud: 10-20만원
  - Pinecone: 10-30만원
  - OpenAI API: 20-50만원
  - Sentry: 5-10만원

PG 수수료: 거래액의 2.5-3%
────────────────────────────────
총: 월 200-400만원 + PG 수수료
```

---

## 8. 수익 모델

### 주요 수익원

#### 1. 매칭 수수료 (Primary)
```
프로젝트 금액 기준:
- 1,000만원 이상: 8%
- 500-1,000만원: 10%
- 500만원 미만: 12%

예시 (1,000만원 프로젝트):
- 수수료: 80만원
- 프리랜서 수령: 920만원
```

#### 2. 프리미엄 구독 (프리랜서)
```
Basic: 무료
- 월 5건 지원
- 기본 프로필

Pro: 월 29,000원
- 무제한 지원
- 프로필 상단 노출
- 매칭 우선권
- 통계 대시보드

Expert: 월 59,000원
- Pro 기능 전체
- 1:1 매칭 매니저
- 프리미엄 뱃지
- 우선 정산 (D+3)
```

#### 3. 기업 구독
```
Starter: 무료
- 월 3건 프로젝트 등록
- 기본 검색

Business: 월 99,000원
- 무제한 프로젝트
- AI 추천 프리랜서
- 전용 매니저
- 프로젝트 상단 노출

Enterprise: 맞춤형
- Business 전체
- API 연동
- 전담 계정 관리자
- SLA 보장
```

### 수익 시뮬레이션

```
Year 1 (런칭 후 1년)
- 월 50건 매칭 x 평균 800만원 = 4억원 거래액
- 수수료 9% = 3,600만원/월
- 연 매출: 약 4.3억원

Year 2
- 월 200건 매칭 x 평균 900만원 = 18억원 거래액
- 수수료 8.5% = 1.53억원/월
- 구독 수익: 2,000만원/월
- 연 매출: 약 20억원

Year 3
- 월 500건 매칭 x 평균 1,000만원 = 50억원 거래액
- 수수료 8% = 4억원/월
- 구독 수익: 8,000만원/월
- 연 매출: 약 58억원
```

---

## 9. 차별화 전략

### 기존 플랫폼 대비 차별점

| 차별화 포인트 | 상세 내용 |
|--------------|----------|
| **낮은 수수료** | 8% (경쟁사 10-20% 대비) |
| **AI 매칭** | 24시간 내 최적 매칭 보장 |
| **투명성** | 모든 수수료/프로세스 공개 |
| **UX 간소화** | 3클릭 프로젝트 등록 |
| **니치 집중** | AI/ML, 블록체인 등 전문 분야 |

### 타겟 시장

```
1차 타겟: AI/ML 전문 프리랜서
- 시장 성장률: 연 40%+
- 평균 프로젝트 단가: 2,000만원+
- 경쟁 플랫폼 부재

2차 타겟: 스타트업 CTO/개발팀
- 외주 개발 수요 높음
- 빠른 매칭 니즈
- 품질 보장 중시

3차 타겟: 일반 IT 프리랜서
- 기존 플랫폼 이탈 유저
- 낮은 수수료 매력
```

### 초기 성장 전략

```
Month 1-3: 씨드 유저 확보
- AI/ML 커뮤니티 타겟 마케팅
- 초기 100명 프리랜서 직접 영입
- 수수료 0% 프로모션

Month 4-6: 프로젝트 확보
- 스타트업 대상 영업
- 첫 프로젝트 무료 등록
- 성공 사례 생성

Month 7-12: 스케일업
- 유료 마케팅 시작
- 구독 서비스 런칭
- 모바일 앱 출시
```

---

## 10. 개발 도구 및 환경

### AI 개발 도구
```
코드 생성:
- Cursor Pro (월 $20)
- GitHub Copilot (월 $10)

UI 생성:
- v0.dev (Vercel)
- Claude 3.5 Sonnet

문서/기획:
- Claude (API)
- ChatGPT-4

디자인:
- Figma (무료)
- Midjourney (이미지 생성)
```

### 개발 환경
```
IDE: Cursor / VS Code
Version Control: Git + GitHub
Project Management: Linear / Notion
Communication: Slack / Discord
Design: Figma
Documentation: Notion / GitBook
```

### 테스트 도구
```
Unit Test: Jest + Testing Library
E2E Test: Playwright
API Test: Postman / Insomnia
Load Test: k6
```

---

## 11. 보안 체크리스트

### 인증/인가
- [ ] JWT 토큰 보안 (HttpOnly, Secure Cookie)
- [ ] Refresh Token 로테이션
- [ ] Rate Limiting (로그인 시도)
- [ ] 2FA 지원 (선택)

### 데이터 보안
- [ ] 비밀번호 해싱 (bcrypt/argon2)
- [ ] 민감 데이터 암호화 (AES-256)
- [ ] SQL Injection 방지 (Prisma ORM)
- [ ] XSS 방지 (CSP, 입력 검증)

### 인프라 보안
- [ ] HTTPS 강제
- [ ] WAF (Web Application Firewall)
- [ ] DDoS 방어 (CloudFlare/AWS Shield)
- [ ] 정기 보안 점검

### 결제 보안
- [ ] PCI DSS 준수 (PG사 위임)
- [ ] 에스크로 자금 분리 관리
- [ ] 결제 로그 암호화 저장

---

## 12. 런칭 체크리스트

### 기술적 준비
- [ ] 프로덕션 환경 구축
- [ ] SSL 인증서 설정
- [ ] CDN 설정
- [ ] 백업 시스템 구축
- [ ] 모니터링/알림 설정
- [ ] 로드 테스트 통과

### 법적 준비
- [ ] 사업자 등록
- [ ] 통신판매업 신고
- [ ] 이용약관 작성
- [ ] 개인정보처리방침 작성
- [ ] 전자금융업 등록 (에스크로)

### 운영 준비
- [ ] CS 채널 구축 (이메일, 채팅)
- [ ] FAQ 문서 작성
- [ ] 운영 매뉴얼 작성
- [ ] 분쟁 해결 프로세스

### 마케팅 준비
- [ ] 랜딩 페이지
- [ ] 소셜 미디어 계정
- [ ] 베타 테스터 모집
- [ ] 프레스 키트

---

## 부록: 참고 자료

### 경쟁사 웹사이트
- 이랜서: https://www.elancer.co.kr
- 원티드긱스: https://www.wanted.co.kr/gigs
- 위시켓: https://www.wishket.com
- 프리모아: https://www.freemoa.net
- 크몽: https://kmong.com

### 기술 문서
- Next.js: https://nextjs.org/docs
- NestJS: https://docs.nestjs.com
- Prisma: https://www.prisma.io/docs
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com

### 결제 연동
- 토스페이먼츠: https://docs.tosspayments.com
- Stripe: https://stripe.com/docs

---

**작성일**: 2025-12-18
**버전**: 1.0
**기반 분석**: 이랜서, 원티드긱스, 위시켓
