# Freezia

AI 기반 프리랜서 매칭 플랫폼

## 프로젝트 구조

```
freezia/
├── apps/
│   ├── web/          # Next.js 15 프론트엔드
│   └── api/          # NestJS 백엔드
├── packages/
│   ├── database/     # Prisma 스키마 및 클라이언트
│   ├── shared/       # 공유 타입, 유틸, 상수
│   └── ui/           # 공유 UI 컴포넌트 (shadcn/ui)
├── docker-compose.yml
└── turbo.json
```

## 기술 스택

### Frontend
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- Zustand (상태 관리)
- TanStack Query (서버 상태)

### Backend
- NestJS 10
- Prisma ORM
- PostgreSQL
- Redis
- JWT 인증

## 시작하기

### 사전 요구사항
- Node.js 20+
- pnpm 9+
- Docker & Docker Compose

### 설치

```bash
# 의존성 설치
pnpm install

# 환경변수 설정
cp .env.example .env
cp apps/web/.env.local.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env

# Docker로 DB 실행
docker-compose up -d

# Prisma 클라이언트 생성
pnpm db:generate

# DB 마이그레이션
pnpm db:push

# 시드 데이터 추가
pnpm --filter @freezia/database db:seed
```

### 개발 서버 실행

```bash
# 전체 실행 (프론트엔드 + 백엔드)
pnpm dev

# 개별 실행
pnpm --filter @freezia/web dev    # 프론트엔드 (http://localhost:3000)
pnpm --filter @freezia/api dev    # 백엔드 (http://localhost:4000)
```

### 유용한 명령어

```bash
# 빌드
pnpm build

# 타입 체크
pnpm typecheck

# 린트
pnpm lint

# Prisma Studio (DB 관리)
pnpm db:studio

# 테스트
pnpm test
```

## API 문서

개발 서버 실행 후 http://localhost:4000/api/docs 에서 Swagger 문서를 확인할 수 있습니다.

## 주요 기능

### 완료된 기능
- [x] 모노레포 구조 (pnpm workspace + turborepo)
- [x] 인증 시스템 (JWT)
- [x] 회원가입/로그인 페이지
- [x] 프리랜서/기업 프로필
- [x] 프로젝트 CRUD
- [x] 지원 시스템
- [x] 스킬 관리

### 예정된 기능
- [ ] 실시간 채팅 (Socket.io)
- [ ] 결제 시스템 (토스페이먼츠)
- [ ] 에스크로 시스템
- [ ] AI 매칭 알고리즘
- [ ] 이메일 알림
- [ ] 파일 업로드 (S3)

## 환경 변수

`.env.example` 파일을 참고하여 필요한 환경 변수를 설정하세요.

## 라이선스

MIT
