# Freezia 프로젝트 작업 지침

## 작업 시작 시
1. **반드시 `PROGRESS.md` 파일을 먼저 읽고 시작할 것**
   - 최근 작업 로그 확인
   - 다음 세션 추천 작업 확인
   - 현재 프로젝트 상태 파악

## 작업 완료 시
1. **`PROGRESS.md`에 작업 내용 기록**
   - 날짜 + 시간 (예: `### 2025-12-19 14:00 ~ 14:30 - 작업 제목`)
   - 변경된 파일 경로 명시
   - 작업 내용 상세 기술
   - 다음 세션 추천 작업 업데이트

## 프로젝트 구조
- **Monorepo**: pnpm workspace + Turborepo
- **Frontend**: `apps/web` (Next.js 15, App Router)
- **Backend**: `apps/api` (NestJS 10)
- **Packages**: `packages/database`, `packages/shared`, `packages/ui`

## 실행 명령어
```bash
pnpm dev                    # 전체 개발 서버 실행
pnpm --filter @freezia/database db:seed  # DB 시드 실행
pnpm db:generate            # Prisma 클라이언트 생성
```

## 포트
- Frontend: http://localhost:3333
- Backend: http://localhost:4000
- Swagger: http://localhost:4000/api/docs
