import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const skills = [
  // Frontend
  { name: 'React', slug: 'react', category: 'Frontend' },
  { name: 'Next.js', slug: 'nextjs', category: 'Frontend' },
  { name: 'Vue.js', slug: 'vuejs', category: 'Frontend' },
  { name: 'TypeScript', slug: 'typescript', category: 'Frontend' },
  { name: 'Tailwind CSS', slug: 'tailwindcss', category: 'Frontend' },
  { name: 'React Native', slug: 'react-native', category: 'Frontend' },
  { name: 'Flutter', slug: 'flutter', category: 'Frontend' },

  // Backend
  { name: 'Node.js', slug: 'nodejs', category: 'Backend' },
  { name: 'NestJS', slug: 'nestjs', category: 'Backend' },
  { name: 'Python', slug: 'python', category: 'Backend' },
  { name: 'Django', slug: 'django', category: 'Backend' },
  { name: 'FastAPI', slug: 'fastapi', category: 'Backend' },
  { name: 'Java', slug: 'java', category: 'Backend' },
  { name: 'Spring Boot', slug: 'spring-boot', category: 'Backend' },
  { name: 'Go', slug: 'go', category: 'Backend' },
  { name: 'Rust', slug: 'rust', category: 'Backend' },

  // Database
  { name: 'PostgreSQL', slug: 'postgresql', category: 'Database' },
  { name: 'MySQL', slug: 'mysql', category: 'Database' },
  { name: 'MongoDB', slug: 'mongodb', category: 'Database' },
  { name: 'Redis', slug: 'redis', category: 'Database' },

  // DevOps
  { name: 'AWS', slug: 'aws', category: 'DevOps' },
  { name: 'Docker', slug: 'docker', category: 'DevOps' },
  { name: 'Kubernetes', slug: 'kubernetes', category: 'DevOps' },
  { name: 'GitHub Actions', slug: 'github-actions', category: 'DevOps' },
  { name: 'Terraform', slug: 'terraform', category: 'DevOps' },

  // AI/ML
  { name: 'Machine Learning', slug: 'machine-learning', category: 'AI/ML' },
  { name: 'Deep Learning', slug: 'deep-learning', category: 'AI/ML' },
  { name: 'PyTorch', slug: 'pytorch', category: 'AI/ML' },
  { name: 'TensorFlow', slug: 'tensorflow', category: 'AI/ML' },
  { name: 'LLM/GPT', slug: 'llm-gpt', category: 'AI/ML' },
  { name: 'LangChain', slug: 'langchain', category: 'AI/ML' },

  // Design
  { name: 'Figma', slug: 'figma', category: 'Design' },
  { name: 'UI/UX Design', slug: 'ui-ux-design', category: 'Design' },
  { name: 'Adobe XD', slug: 'adobe-xd', category: 'Design' },

  // Blockchain
  { name: 'Solidity', slug: 'solidity', category: 'Blockchain' },
  { name: 'Web3', slug: 'web3', category: 'Blockchain' },
  { name: 'Smart Contract', slug: 'smart-contract', category: 'Blockchain' },
];

// 기업 사용자 데이터
const companyUsers = [
  {
    email: 'company1@freezia.io',
    name: '김대표',
    company: {
      name: '테크스타트업',
      description: 'AI 기반 SaaS 솔루션을 개발하는 스타트업입니다. 혁신적인 기술로 기업의 업무 효율을 높이는 제품을 만들고 있습니다.',
      website: 'https://techstartup.io',
      industry: 'IT/소프트웨어',
      size: 'STARTUP' as const,
      location: '서울 강남구',
      verified: true,
    },
  },
  {
    email: 'company2@freezia.io',
    name: '이사장',
    company: {
      name: '디지털커머스',
      description: '이커머스 플랫폼을 운영하는 회사입니다. 연매출 500억 규모의 온라인 쇼핑몰을 운영하고 있습니다.',
      website: 'https://digitalcommerce.co.kr',
      industry: '이커머스',
      size: 'MEDIUM' as const,
      location: '서울 성동구',
      verified: true,
    },
  },
  {
    email: 'company3@freezia.io',
    name: '박팀장',
    company: {
      name: '핀테크랩',
      description: '금융 기술 스타트업입니다. 블록체인과 AI를 활용한 차세대 금융 서비스를 개발합니다.',
      website: 'https://fintechlab.io',
      industry: '핀테크',
      size: 'SMALL' as const,
      location: '서울 여의도',
      verified: true,
    },
  },
  {
    email: 'company4@freezia.io',
    name: '최매니저',
    company: {
      name: '헬스케어AI',
      description: 'AI 기반 헬스케어 솔루션을 개발하는 기업입니다. 의료 영상 분석과 진단 보조 시스템을 만들고 있습니다.',
      website: 'https://healthcareai.kr',
      industry: '헬스케어',
      size: 'SMALL' as const,
      location: '판교',
      verified: false,
    },
  },
  {
    email: 'company5@freezia.io',
    name: '정실장',
    company: {
      name: '에듀테크플러스',
      description: '온라인 교육 플랫폼을 운영합니다. 100만 사용자가 이용하는 학습 관리 시스템을 개발/운영합니다.',
      website: 'https://edutechplus.com',
      industry: '에듀테크',
      size: 'MEDIUM' as const,
      location: '서울 마포구',
      verified: true,
    },
  },
];

// 프리랜서 사용자 데이터
const freelancerUsers = [
  {
    email: 'dev1@freezia.io',
    name: '홍길동',
    freelancer: {
      title: '시니어 풀스택 개발자',
      bio: '10년차 풀스택 개발자입니다. React, Node.js, AWS를 주력으로 다양한 스타트업과 대기업 프로젝트를 수행했습니다. 클린 코드와 테스트 주도 개발을 중요시합니다.',
      hourlyRate: 80000,
      experience: 10,
      grade: 'ADVANCED' as const,
      availability: true,
      location: '서울',
      github: 'https://github.com/honggildong',
      skills: ['react', 'nextjs', 'typescript', 'nodejs', 'nestjs', 'postgresql', 'aws', 'docker'],
    },
  },
  {
    email: 'dev2@freezia.io',
    name: '김개발',
    freelancer: {
      title: 'AI/ML 엔지니어',
      bio: 'AI 스타트업 출신 ML 엔지니어입니다. PyTorch, TensorFlow를 활용한 딥러닝 모델 개발과 LLM 파인튜닝 경험이 풍부합니다.',
      hourlyRate: 100000,
      experience: 7,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '판교',
      github: 'https://github.com/kimdev',
      skills: ['python', 'pytorch', 'tensorflow', 'machine-learning', 'deep-learning', 'llm-gpt', 'langchain', 'fastapi'],
    },
  },
  {
    email: 'dev3@freezia.io',
    name: '이프론트',
    freelancer: {
      title: '프론트엔드 개발자',
      bio: 'UI/UX에 관심이 많은 프론트엔드 개발자입니다. 사용자 경험을 최우선으로 생각하며, React와 Vue.js 모두 능숙합니다.',
      hourlyRate: 60000,
      experience: 5,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '서울',
      skills: ['react', 'vuejs', 'typescript', 'tailwindcss', 'nextjs', 'figma'],
    },
  },
  {
    email: 'dev4@freezia.io',
    name: '박백엔드',
    freelancer: {
      title: '백엔드 개발자',
      bio: 'Java/Spring 전문 백엔드 개발자입니다. 대용량 트래픽 처리와 MSA 설계 경험이 있습니다. 금융권 프로젝트 다수 수행.',
      hourlyRate: 70000,
      experience: 8,
      grade: 'ADVANCED' as const,
      availability: false,
      location: '서울',
      skills: ['java', 'spring-boot', 'postgresql', 'mysql', 'redis', 'aws', 'kubernetes', 'docker'],
    },
  },
  {
    email: 'dev5@freezia.io',
    name: '최모바일',
    freelancer: {
      title: '모바일 앱 개발자',
      bio: 'Flutter와 React Native를 활용한 크로스플랫폼 앱 개발자입니다. 앱스토어 추천 앱 개발 경험이 있습니다.',
      hourlyRate: 65000,
      experience: 4,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '부산',
      skills: ['flutter', 'react-native', 'typescript', 'nodejs'],
    },
  },
  {
    email: 'dev6@freezia.io',
    name: '정블록',
    freelancer: {
      title: '블록체인 개발자',
      bio: 'Web3 전문 개발자입니다. DeFi, NFT 마켓플레이스 등 다양한 블록체인 프로젝트를 수행했습니다.',
      hourlyRate: 90000,
      experience: 5,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '서울',
      github: 'https://github.com/jungblock',
      skills: ['solidity', 'web3', 'smart-contract', 'nodejs', 'react', 'typescript'],
    },
  },
  {
    email: 'dev7@freezia.io',
    name: '강데이터',
    freelancer: {
      title: '데이터 엔지니어',
      bio: '빅데이터 파이프라인 구축 전문가입니다. Spark, Airflow, Kafka를 활용한 대규모 데이터 처리 시스템을 설계하고 구축합니다.',
      hourlyRate: 85000,
      experience: 6,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '서울',
      github: 'https://github.com/kangdata',
      skills: ['python', 'postgresql', 'mongodb', 'redis', 'aws', 'docker', 'kubernetes'],
    },
  },
  {
    email: 'dev8@freezia.io',
    name: '윤디자인',
    freelancer: {
      title: 'UI/UX 디자이너 & 프론트엔드',
      bio: '디자인과 개발을 모두 하는 크리에이터입니다. Figma로 디자인하고 React로 직접 구현합니다. 토스, 당근 출신.',
      hourlyRate: 75000,
      experience: 6,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '서울',
      skills: ['figma', 'ui-ux-design', 'react', 'nextjs', 'typescript', 'tailwindcss'],
    },
  },
  {
    email: 'dev9@freezia.io',
    name: '한데브옵스',
    freelancer: {
      title: 'DevOps/SRE 엔지니어',
      bio: 'AWS, GCP 인프라 설계 및 운영 전문가입니다. Kubernetes 기반 MSA 환경 구축, CI/CD 파이프라인, 모니터링 시스템 구축 경험 다수.',
      hourlyRate: 95000,
      experience: 9,
      grade: 'ADVANCED' as const,
      availability: false,
      location: '판교',
      github: 'https://github.com/handevops',
      skills: ['aws', 'docker', 'kubernetes', 'terraform', 'github-actions', 'postgresql', 'redis'],
    },
  },
  {
    email: 'dev10@freezia.io',
    name: '서백엔드',
    freelancer: {
      title: 'Go/Rust 백엔드 개발자',
      bio: '고성능 백엔드 시스템 전문입니다. Go와 Rust로 마이크로서비스를 개발하며, 초당 10만 요청 처리 시스템 구축 경험 보유.',
      hourlyRate: 110000,
      experience: 8,
      grade: 'ADVANCED' as const,
      availability: true,
      location: '서울',
      github: 'https://github.com/seobackend',
      skills: ['go', 'rust', 'postgresql', 'redis', 'docker', 'kubernetes', 'aws'],
    },
  },
  {
    email: 'dev11@freezia.io',
    name: '임모바일',
    freelancer: {
      title: 'iOS 네이티브 개발자',
      bio: 'Swift/SwiftUI 전문 iOS 개발자입니다. 앱스토어 피처드 앱 3개 개발 경험, 100만 다운로드 앱 리드 개발자 출신.',
      hourlyRate: 80000,
      experience: 7,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '서울',
      skills: ['react-native', 'typescript', 'nodejs', 'figma'],
    },
  },
  {
    email: 'dev12@freezia.io',
    name: '조풀스택',
    freelancer: {
      title: 'MERN 스택 개발자',
      bio: 'MongoDB, Express, React, Node.js 전문입니다. 스타트업 MVP 개발부터 대기업 시스템까지 폭넓은 경험을 보유하고 있습니다.',
      hourlyRate: 55000,
      experience: 3,
      grade: 'BEGINNER' as const,
      availability: true,
      location: '대전',
      github: 'https://github.com/jofullstack',
      skills: ['react', 'nodejs', 'mongodb', 'typescript', 'tailwindcss', 'docker'],
    },
  },
  {
    email: 'dev13@freezia.io',
    name: '오사이언스',
    freelancer: {
      title: '데이터 사이언티스트',
      bio: 'ML/DL 모델 개발 및 서빙 경험이 풍부합니다. 추천 시스템, 자연어 처리, 컴퓨터 비전 프로젝트 다수 수행. 카카오 출신.',
      hourlyRate: 120000,
      experience: 8,
      grade: 'ADVANCED' as const,
      availability: false,
      location: '판교',
      github: 'https://github.com/ohscience',
      skills: ['python', 'pytorch', 'tensorflow', 'machine-learning', 'deep-learning', 'llm-gpt'],
    },
  },
  {
    email: 'dev14@freezia.io',
    name: '배클라우드',
    freelancer: {
      title: '클라우드 아키텍트',
      bio: 'AWS SA Professional, GCP Professional 자격 보유. 대규모 클라우드 마이그레이션 및 비용 최적화 컨설팅 전문.',
      hourlyRate: 130000,
      experience: 12,
      grade: 'ADVANCED' as const,
      availability: true,
      location: '서울',
      skills: ['aws', 'terraform', 'kubernetes', 'docker', 'postgresql', 'redis'],
    },
  },
  {
    email: 'dev15@freezia.io',
    name: '송프론트',
    freelancer: {
      title: 'React/Next.js 전문 개발자',
      bio: 'Next.js App Router, Server Components 전문입니다. 네이버, 라인 프로젝트 경험. 성능 최적화와 접근성을 중요시합니다.',
      hourlyRate: 70000,
      experience: 5,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '분당',
      github: 'https://github.com/songfront',
      skills: ['react', 'nextjs', 'typescript', 'tailwindcss', 'nodejs', 'postgresql'],
    },
  },
  {
    email: 'dev16@freezia.io',
    name: '문보안',
    freelancer: {
      title: '보안 엔지니어',
      bio: '웹 애플리케이션 보안 진단 및 모의해킹 전문가입니다. OWASP Top 10 기반 취약점 분석, 보안 아키텍처 설계 경험 다수.',
      hourlyRate: 100000,
      experience: 7,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '서울',
      skills: ['python', 'nodejs', 'aws', 'docker', 'postgresql'],
    },
  },
  {
    email: 'dev17@freezia.io',
    name: '신게임',
    freelancer: {
      title: 'Unity 게임 개발자',
      bio: 'Unity 기반 모바일/PC 게임 개발자입니다. 캐주얼 게임부터 MMORPG까지 다양한 장르 경험. 넥슨 출신.',
      hourlyRate: 75000,
      experience: 6,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '판교',
      skills: ['typescript', 'nodejs', 'mongodb', 'redis', 'aws'],
    },
  },
  {
    email: 'dev18@freezia.io',
    name: '양QA',
    freelancer: {
      title: 'QA/테스트 자동화 엔지니어',
      bio: 'E2E 테스트 자동화 전문입니다. Playwright, Cypress, Selenium 경험. CI/CD 파이프라인에 테스트 자동화 통합 경험 다수.',
      hourlyRate: 55000,
      experience: 4,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '서울',
      github: 'https://github.com/yangqa',
      skills: ['typescript', 'nodejs', 'python', 'docker', 'github-actions'],
    },
  },
  {
    email: 'dev19@freezia.io',
    name: '권AI',
    freelancer: {
      title: 'LLM/RAG 전문가',
      bio: 'GPT, Claude API 연동 및 RAG 시스템 구축 전문입니다. 기업용 AI 챗봇, 문서 QA 시스템 다수 구축. 오픈AI 해커톤 수상.',
      hourlyRate: 140000,
      experience: 4,
      grade: 'INTERMEDIATE' as const,
      availability: true,
      location: '서울',
      github: 'https://github.com/kwonai',
      skills: ['python', 'llm-gpt', 'langchain', 'fastapi', 'react', 'nextjs', 'typescript', 'postgresql'],
    },
  },
  {
    email: 'dev20@freezia.io',
    name: '차주니어',
    freelancer: {
      title: '주니어 풀스택 개발자',
      bio: '열정 가득한 주니어 개발자입니다! 부트캠프 수료 후 스타트업에서 1년간 풀스택 개발 경험. 빠른 학습 능력이 강점입니다.',
      hourlyRate: 35000,
      experience: 1,
      grade: 'BEGINNER' as const,
      availability: true,
      location: '서울',
      github: 'https://github.com/chajunior',
      skills: ['react', 'nodejs', 'typescript', 'mongodb', 'tailwindcss'],
    },
  },
];

// 프로젝트 데이터
const projects = [
  {
    companyIndex: 0, // 테크스타트업
    title: 'AI 챗봇 SaaS 플랫폼 MVP 개발',
    description: `## 프로젝트 개요
GPT 기반의 기업용 AI 챗봇 SaaS 플랫폼 MVP를 개발합니다.

## 주요 기능
- 웹 대시보드 (React/Next.js)
- 챗봇 위젯 (임베디드 스크립트)
- 관리자 페이지
- LangChain 기반 RAG 시스템
- 사용량 분석 대시보드

## 기술 스택
- Frontend: Next.js 14, TypeScript, Tailwind CSS
- Backend: NestJS, PostgreSQL, Redis
- AI: OpenAI API, LangChain, Pinecone

## 기타 사항
- 기획서 및 디자인 시안 제공
- 주 2회 정기 미팅
- 코드 리뷰 및 문서화 필수`,
    budget: 30000000,
    budgetType: 'FIXED' as const,
    duration: 60,
    workType: 'REMOTE' as const,
    status: 'OPEN' as const,
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2주 후
    skills: ['react', 'nextjs', 'typescript', 'nestjs', 'postgresql', 'llm-gpt', 'langchain'],
  },
  {
    companyIndex: 1, // 디지털커머스
    title: '이커머스 플랫폼 리뉴얼 (React → Next.js 마이그레이션)',
    description: `## 프로젝트 개요
기존 React 기반 이커머스 프론트엔드를 Next.js 14로 마이그레이션합니다.

## 현재 상황
- 기존 React SPA 기반 쇼핑몰
- 일 방문자 10만 이상
- SEO 개선 및 성능 최적화 필요

## 작업 범위
- Next.js 14 App Router 기반 재구축
- 서버 컴포넌트 활용 최적화
- 상품 검색/필터 개선
- 반응형 디자인 개선

## 요구사항
- Next.js 대규모 프로젝트 경험 필수
- 이커머스 도메인 이해
- 성능 최적화 경험`,
    budget: 50000000,
    budgetType: 'FIXED' as const,
    duration: 90,
    workType: 'HYBRID' as const,
    status: 'OPEN' as const,
    location: '서울 성동구 (주 2회 출근)',
    deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
    skills: ['react', 'nextjs', 'typescript', 'tailwindcss', 'postgresql'],
  },
  {
    companyIndex: 2, // 핀테크랩
    title: 'DeFi 대시보드 개발 (Web3)',
    description: `## 프로젝트 개요
DeFi 자산 관리를 위한 웹 대시보드를 개발합니다.

## 주요 기능
- 지갑 연결 (MetaMask, WalletConnect)
- 멀티체인 자산 조회
- 포트폴리오 분석
- 스왑/스테이킹 기능
- 거래 히스토리

## 기술 스택
- Frontend: Next.js, TypeScript, ethers.js
- 스마트 컨트랙트: Solidity
- 체인: Ethereum, Polygon, Arbitrum

## 요구사항
- Web3 프로젝트 경험 2년 이상
- DeFi 프로토콜 이해
- 스마트 컨트랙트 연동 경험`,
    budget: 40000000,
    budgetType: 'FIXED' as const,
    duration: 75,
    workType: 'REMOTE' as const,
    status: 'OPEN' as const,
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    skills: ['react', 'nextjs', 'typescript', 'solidity', 'web3', 'smart-contract'],
  },
  {
    companyIndex: 3, // 헬스케어AI
    title: '의료 영상 AI 분석 시스템 개발',
    description: `## 프로젝트 개요
CT/MRI 영상을 분석하는 AI 시스템을 개발합니다.

## 주요 업무
- PyTorch 기반 영상 분석 모델 개발
- DICOM 영상 처리 파이프라인
- 웹 기반 뷰어 연동
- REST API 개발

## 요구사항
- 딥러닝 영상 처리 경험
- PyTorch 능숙
- 의료 영상 데이터 경험 우대

## 근무 조건
- 주 3회 판교 출근 필요
- 보안 서약서 작성`,
    budget: 8000000,
    budgetType: 'MONTHLY' as const,
    duration: 180,
    workType: 'HYBRID' as const,
    status: 'OPEN' as const,
    location: '판교 (주 3회)',
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    skills: ['python', 'pytorch', 'deep-learning', 'machine-learning', 'fastapi', 'docker'],
  },
  {
    companyIndex: 4, // 에듀테크플러스
    title: '학습 관리 시스템 모바일 앱 개발',
    description: `## 프로젝트 개요
기존 웹 기반 LMS의 모바일 앱 버전을 개발합니다.

## 주요 기능
- 강의 영상 스트리밍
- 오프라인 다운로드
- 학습 진도 관리
- 퀴즈/시험 응시
- 푸시 알림

## 기술 스택
- Flutter (iOS/Android 동시 개발)
- 기존 백엔드 API 연동
- Firebase (FCM, Analytics)

## 요구사항
- Flutter 앱 출시 경험
- 영상 스트리밍 경험
- 앱스토어 심사 대응 가능`,
    budget: 25000000,
    budgetType: 'FIXED' as const,
    duration: 60,
    workType: 'REMOTE' as const,
    status: 'OPEN' as const,
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    skills: ['flutter', 'typescript', 'nodejs'],
  },
  {
    companyIndex: 0, // 테크스타트업
    title: 'B2B SaaS 관리자 대시보드 개발',
    description: `## 프로젝트 개요
SaaS 제품의 관리자용 대시보드를 개발합니다.

## 주요 기능
- 고객사 관리
- 구독/결제 현황
- 사용량 모니터링
- 분석 리포트 (차트/그래프)
- 권한 관리

## 기술 스택
- Next.js 14, shadcn/ui
- Recharts / Chart.js
- TanStack Query

## 일정
- 기획/디자인 완료 상태
- Figma 시안 제공`,
    budget: 15000000,
    budgetType: 'FIXED' as const,
    duration: 45,
    workType: 'REMOTE' as const,
    status: 'OPEN' as const,
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    skills: ['react', 'nextjs', 'typescript', 'tailwindcss'],
  },
  {
    companyIndex: 1, // 디지털커머스
    title: '물류 관리 시스템 백엔드 개발',
    description: `## 프로젝트 개요
자사 물류 시스템의 백엔드 API를 개발합니다.

## 주요 기능
- 재고 관리 API
- 주문 처리 시스템
- 배송 추적 연동
- 외부 3PL 연동

## 기술 스택
- Spring Boot 3.x
- PostgreSQL, Redis
- Kafka (이벤트 처리)
- Docker/Kubernetes

## 요구사항
- Java/Spring 5년 이상
- MSA 설계 경험
- 대용량 데이터 처리 경험`,
    budget: 7000000,
    budgetType: 'MONTHLY' as const,
    duration: 120,
    workType: 'ONSITE' as const,
    status: 'IN_PROGRESS' as const,
    location: '서울 성동구',
    skills: ['java', 'spring-boot', 'postgresql', 'redis', 'kubernetes', 'docker'],
  },
  {
    companyIndex: 2, // 핀테크랩
    title: 'NFT 마켓플레이스 MVP',
    description: `## 프로젝트 개요
자체 NFT 마켓플레이스 MVP를 개발합니다.

## 주요 기능
- NFT 민팅
- 마켓플레이스 (리스팅/구매)
- 경매 시스템
- 크리에이터 대시보드

## 기술 스택
- Solidity (ERC-721, ERC-1155)
- Next.js, IPFS
- The Graph

## 완료 상태`,
    budget: 35000000,
    budgetType: 'FIXED' as const,
    duration: 90,
    workType: 'REMOTE' as const,
    status: 'COMPLETED' as const,
    skills: ['solidity', 'smart-contract', 'web3', 'react', 'nextjs', 'typescript'],
  },
];

async function main() {
  console.log('🌱 Seeding database...');

  // 1. Seed skills
  console.log('📚 Seeding skills...');
  const skillMap: Record<string, string> = {};
  for (const skill of skills) {
    const created = await prisma.skill.upsert({
      where: { slug: skill.slug },
      update: {},
      create: skill,
    });
    skillMap[skill.slug] = created.id;
  }

  // 2. Seed companies
  console.log('🏢 Seeding companies...');
  const hashedPassword = await bcrypt.hash('password123', 10);
  const companyIds: string[] = [];

  for (const userData of companyUsers) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        email: userData.email,
        password: hashedPassword,
        name: userData.name,
        role: 'COMPANY',
        isActive: true,
        company: {
          create: userData.company,
        },
      },
      include: { company: true },
    });
    if (user.company) {
      companyIds.push(user.company.id);
    }
  }

  // 3. Seed freelancers
  console.log('👨‍💻 Seeding freelancers...');
  for (const userData of freelancerUsers) {
    const { skills: userSkills, ...freelancerData } = userData.freelancer;

    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        email: userData.email,
        password: hashedPassword,
        name: userData.name,
        role: 'FREELANCER',
        isActive: true,
        freelancer: {
          create: freelancerData,
        },
      },
      include: { freelancer: true },
    });

    // Add skills to freelancer
    if (user.freelancer && userSkills) {
      for (const skillSlug of userSkills) {
        if (skillMap[skillSlug]) {
          await prisma.freelancerSkill.upsert({
            where: {
              freelancerId_skillId: {
                freelancerId: user.freelancer.id,
                skillId: skillMap[skillSlug],
              },
            },
            update: {},
            create: {
              freelancerId: user.freelancer.id,
              skillId: skillMap[skillSlug],
              level: 'ADVANCED',
            },
          });
        }
      }
    }
  }

  // 4. Seed projects
  console.log('📋 Seeding projects...');
  for (const projectData of projects) {
    const { companyIndex, skills: projectSkills, ...data } = projectData;

    const project = await prisma.project.create({
      data: {
        ...data,
        companyId: companyIds[companyIndex],
      },
    });

    // Add skills to project
    for (const skillSlug of projectSkills) {
      if (skillMap[skillSlug]) {
        await prisma.projectSkill.create({
          data: {
            projectId: project.id,
            skillId: skillMap[skillSlug],
          },
        });
      }
    }
  }

  console.log('✅ Seeding completed!');
  console.log(`   - ${skills.length} skills`);
  console.log(`   - ${companyUsers.length} companies`);
  console.log(`   - ${freelancerUsers.length} freelancers`);
  console.log(`   - ${projects.length} projects`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async e => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
