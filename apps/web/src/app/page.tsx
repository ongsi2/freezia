import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@freezia/ui/components/button';
import { Card, CardContent } from '@freezia/ui/components/card';
import { Badge } from '@freezia/ui/components/badge';
import { Avatar, AvatarFallback } from '@freezia/ui/components/avatar';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@freezia/ui/components/accordion';
import {
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  TrendingUp,
  Users,
  Clock,
  Star,
  CheckCircle2,
  Building2,
  Code2,
  Palette,
  BarChart3,
  FileText,
  Search,
  MessageSquare,
  FileSignature,
  CheckCircle,
} from 'lucide-react';
import { HeroCTA } from '@/components/home/hero-cta';

export default function HomePage() {
  return (
    <div className="flex flex-col overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] flex items-center py-20 lg:py-32 bg-mesh">
        {/* Decorative background blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/15 rounded-full blur-3xl animate-pulse-soft delay-300" />

        {/* Floating Tech Badges - Left Side */}
        <div className="absolute left-[5%] top-[20%] hidden lg:flex flex-col gap-4 animate-float">
          <div className="px-4 py-2 bg-background/80 backdrop-blur border rounded-full shadow-lg text-sm font-medium flex items-center gap-2">
            <Code2 className="w-4 h-4 text-blue-500" />
            React
          </div>
          <div className="px-4 py-2 bg-background/80 backdrop-blur border rounded-full shadow-lg text-sm font-medium flex items-center gap-2 ml-8 animate-float-delay-1">
            <Palette className="w-4 h-4 text-pink-500" />
            UI/UX
          </div>
          <div className="px-4 py-2 bg-background/80 backdrop-blur border rounded-full shadow-lg text-sm font-medium flex items-center gap-2 animate-float-delay-2">
            <BarChart3 className="w-4 h-4 text-green-500" />
            데이터 분석
          </div>
        </div>

        {/* Floating Tech Badges - Right Side */}
        <div className="absolute right-[5%] top-[25%] hidden lg:flex flex-col gap-4 animate-float-delay-2">
          <div className="px-4 py-2 bg-background/80 backdrop-blur border rounded-full shadow-lg text-sm font-medium flex items-center gap-2 ml-8">
            <Building2 className="w-4 h-4 text-purple-500" />
            스타트업
          </div>
          <div className="px-4 py-2 bg-background/80 backdrop-blur border rounded-full shadow-lg text-sm font-medium flex items-center gap-2 animate-float-delay-1">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            AI 매칭
          </div>
          <div className="px-4 py-2 bg-background/80 backdrop-blur border rounded-full shadow-lg text-sm font-medium flex items-center gap-2 ml-4 animate-float">
            <Shield className="w-4 h-4 text-emerald-500" />
            안전 결제
          </div>
        </div>

        <div className="container px-4 mx-auto relative z-10">
          <div className="max-w-5xl mx-auto">
            {/* Badge */}
            <div className="flex justify-center mb-8 animate-fade-in">
              <Badge variant="secondary" className="px-4 py-2 text-sm font-medium bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors">
                <Sparkles className="w-4 h-4 mr-2" />
                AI 기반 프리랜서 매칭 플랫폼
              </Badge>
            </div>

            {/* Main Headline */}
            <h1 className="text-center text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
              <span className="inline-block animate-fade-in">
                24시간 내
              </span>{' '}
              <span className="inline-block animate-fade-in delay-100 text-gradient">
                최적의 인재를
              </span>
              <br />
              <span className="inline-block animate-fade-in delay-200">
                찾아드립니다
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-center text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in delay-300">
              AI 매칭 알고리즘으로 프로젝트에 딱 맞는 프리랜서를 추천.
              <br className="hidden md:block" />
              낮은 수수료, 안전한 거래, 검증된 전문가.
            </p>

            {/* CTA Buttons */}
            <HeroCTA />

            {/* Social Proof Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto animate-fade-in delay-500">
              <div className="text-center glass rounded-2xl p-4">
                <div className="text-3xl md:text-4xl font-bold text-primary">5,000+</div>
                <div className="text-sm text-muted-foreground">등록 프리랜서</div>
              </div>
              <div className="text-center glass rounded-2xl p-4">
                <div className="text-3xl md:text-4xl font-bold text-primary">1,200+</div>
                <div className="text-sm text-muted-foreground">완료된 프로젝트</div>
              </div>
              <div className="text-center glass rounded-2xl p-4">
                <div className="text-3xl md:text-4xl font-bold text-primary">98%</div>
                <div className="text-sm text-muted-foreground">고객 만족도</div>
              </div>
              <div className="text-center glass rounded-2xl p-4">
                <div className="text-3xl md:text-4xl font-bold text-primary">8%</div>
                <div className="text-sm text-muted-foreground">업계 최저 수수료</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-primary rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </section>

      {/* ===== TRUSTED BY SECTION ===== */}
      <section className="py-12 border-y border-border/50 bg-muted/30">
        <div className="container px-4 mx-auto">
          <p className="text-center text-sm text-muted-foreground mb-6">
            국내 유수 기업들이 Freezia를 통해 인재를 찾습니다
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 text-xl font-bold text-foreground/70">
              <Building2 className="w-6 h-6" /> 삼성전자
            </div>
            <div className="flex items-center gap-2 text-xl font-bold text-foreground/70">
              <Code2 className="w-6 h-6" /> 네이버
            </div>
            <div className="flex items-center gap-2 text-xl font-bold text-foreground/70">
              <Palette className="w-6 h-6" /> 카카오
            </div>
            <div className="flex items-center gap-2 text-xl font-bold text-foreground/70">
              <BarChart3 className="w-6 h-6" /> 쿠팡
            </div>
            <div className="flex items-center gap-2 text-xl font-bold text-foreground/70">
              <TrendingUp className="w-6 h-6" /> 토스
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="py-24 lg:py-32 relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />

        <div className="container px-4 mx-auto relative z-10">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-1">
              왜 Freezia인가요?
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              기존 플랫폼과는 <span className="text-gradient">다릅니다</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              프리랜서와 기업 모두가 만족하는 새로운 경험을 제공합니다
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <Card className="group border-2 border-transparent hover:border-primary/20 bg-gradient-to-br from-background to-muted/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">AI 기반 스마트 매칭</h3>
                <p className="text-muted-foreground leading-relaxed">
                  딥러닝 알고리즘이 프로젝트 요구사항을 분석하여 가장 적합한 프리랜서를 24시간 내 추천해드립니다.
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="group border-2 border-transparent hover:border-primary/20 bg-gradient-to-br from-background to-muted/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">안전한 에스크로 결제</h3>
                <p className="text-muted-foreground leading-relaxed">
                  프로젝트 대금을 안전하게 보호합니다. 작업 완료 확인 후에만 대금이 지급되어 양측 모두 안심할 수 있습니다.
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="group border-2 border-transparent hover:border-primary/20 bg-gradient-to-br from-background to-muted/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">업계 최저 8% 수수료</h3>
                <p className="text-muted-foreground leading-relaxed">
                  타 플랫폼 대비 절반 수준의 수수료. 프리랜서는 더 많이 벌고, 기업은 더 적게 지불합니다.
                </p>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="group border-2 border-transparent hover:border-primary/20 bg-gradient-to-br from-background to-muted/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Clock className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">빠른 프로젝트 시작</h3>
                <p className="text-muted-foreground leading-relaxed">
                  프로젝트 등록 후 평균 3일 이내 계약 체결. 복잡한 절차 없이 바로 협업을 시작할 수 있습니다.
                </p>
              </CardContent>
            </Card>

            {/* Feature 5 */}
            <Card className="group border-2 border-transparent hover:border-primary/20 bg-gradient-to-br from-background to-muted/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">검증된 전문가 풀</h3>
                <p className="text-muted-foreground leading-relaxed">
                  포트폴리오 심사와 기술 테스트를 통과한 전문가만 활동합니다. 신뢰할 수 있는 인재를 만나보세요.
                </p>
              </CardContent>
            </Card>

            {/* Feature 6 */}
            <Card className="group border-2 border-transparent hover:border-primary/20 bg-gradient-to-br from-background to-muted/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">실시간 커뮤니케이션</h3>
                <p className="text-muted-foreground leading-relaxed">
                  내장된 채팅과 화상 미팅 기능으로 원활한 소통이 가능합니다. 외부 도구 없이 플랫폼 내에서 모든 것이 해결됩니다.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS - 5 STEPS ===== */}
      <section className="py-24 lg:py-32 bg-muted/30 overflow-hidden">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-1">
              이용 프로세스
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              5단계로 <span className="text-gradient">완벽한 매칭</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              프로젝트 등록부터 완료까지, 체계적인 프로세스로 성공적인 협업을 지원합니다
            </p>
          </div>

          {/* 5 Steps Process */}
          <div className="relative max-w-6xl mx-auto">
            {/* Connection Line - Desktop */}
            <div className="hidden lg:block absolute top-[60px] left-[10%] right-[10%] h-1 bg-gradient-to-r from-primary/20 via-primary to-primary/20 rounded-full" />

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4">
              {/* Step 1 */}
              <div className="relative group">
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 w-[120px] h-[120px] rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex flex-col items-center justify-center shadow-xl shadow-primary/20 group-hover:shadow-2xl group-hover:shadow-primary/30 group-hover:-translate-y-2 transition-all duration-300">
                    <FileText className="w-10 h-10 mb-1" />
                    <span className="text-xs font-medium opacity-80">STEP 1</span>
                  </div>
                  <h3 className="text-lg font-bold mt-6 mb-2">프로젝트 등록</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    프로젝트 내용, 필요 기술, 예산, 기간을 입력합니다
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative group">
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 w-[120px] h-[120px] rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex flex-col items-center justify-center shadow-xl shadow-primary/20 group-hover:shadow-2xl group-hover:shadow-primary/30 group-hover:-translate-y-2 transition-all duration-300">
                    <Search className="w-10 h-10 mb-1" />
                    <span className="text-xs font-medium opacity-80">STEP 2</span>
                  </div>
                  <h3 className="text-lg font-bold mt-6 mb-2">AI 매칭</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    AI가 프로젝트에 적합한 프리랜서를 자동 추천합니다
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative group">
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 w-[120px] h-[120px] rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex flex-col items-center justify-center shadow-xl shadow-primary/20 group-hover:shadow-2xl group-hover:shadow-primary/30 group-hover:-translate-y-2 transition-all duration-300">
                    <MessageSquare className="w-10 h-10 mb-1" />
                    <span className="text-xs font-medium opacity-80">STEP 3</span>
                  </div>
                  <h3 className="text-lg font-bold mt-6 mb-2">상담 & 협의</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    채팅으로 상세 요구사항을 협의하고 견적을 조율합니다
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="relative group">
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 w-[120px] h-[120px] rounded-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground flex flex-col items-center justify-center shadow-xl shadow-primary/20 group-hover:shadow-2xl group-hover:shadow-primary/30 group-hover:-translate-y-2 transition-all duration-300">
                    <FileSignature className="w-10 h-10 mb-1" />
                    <span className="text-xs font-medium opacity-80">STEP 4</span>
                  </div>
                  <h3 className="text-lg font-bold mt-6 mb-2">계약 & 착수</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    에스크로 결제 후 안전하게 프로젝트를 시작합니다
                  </p>
                </div>
              </div>

              {/* Step 5 */}
              <div className="relative group">
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 w-[120px] h-[120px] rounded-2xl bg-gradient-to-br from-green-500 to-green-600 text-white flex flex-col items-center justify-center shadow-xl shadow-green-500/20 group-hover:shadow-2xl group-hover:shadow-green-500/30 group-hover:-translate-y-2 transition-all duration-300">
                    <CheckCircle className="w-10 h-10 mb-1" />
                    <span className="text-xs font-medium opacity-80">STEP 5</span>
                  </div>
                  <h3 className="text-lg font-bold mt-6 mb-2">완료 & 정산</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    작업 완료 확인 후 대금이 프리랜서에게 지급됩니다
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Process Benefits */}
          <div className="mt-16 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold">안전한 거래</h4>
                <p className="text-sm text-muted-foreground">에스크로로 대금 보호</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold">빠른 매칭</h4>
                <p className="text-sm text-muted-foreground">평균 24시간 내 추천</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold">낮은 수수료</h4>
                <p className="text-sm text-muted-foreground">업계 최저 8%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="py-24 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

        <div className="container px-4 mx-auto relative z-10">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-1">
              고객 후기
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              실제 사용자들의 <span className="text-gradient">생생한 후기</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Freezia를 통해 성공적인 프로젝트를 완료한 분들의 이야기
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Testimonial 1 */}
            <Card className="bg-gradient-to-br from-background to-muted/30 border-2 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "기존 플랫폼에서 한 달 걸리던 매칭이 Freezia에서는 3일 만에 끝났어요.
                  AI 추천 덕분에 정확히 원하는 스킬을 가진 개발자를 찾을 수 있었습니다."
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">김</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">김민수</div>
                    <div className="text-sm text-muted-foreground">스타트업 CEO</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 2 */}
            <Card className="bg-gradient-to-br from-background to-muted/30 border-2 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "8% 수수료는 정말 파격적이에요. 다른 플랫폼에서 떼이던 수수료로 이제 더 좋은
                  장비에 투자할 수 있게 됐습니다. 에스크로도 안심되고요."
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">이</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">이지연</div>
                    <div className="text-sm text-muted-foreground">프리랜서 개발자</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 3 */}
            <Card className="bg-gradient-to-br from-background to-muted/30 border-2 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "마일스톤 관리 기능이 정말 편해요. 중간중간 진행상황을 체크하고
                  피드백을 주고받으니 결과물의 퀄리티가 확실히 좋아졌습니다."
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">박</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">박준호</div>
                    <div className="text-sm text-muted-foreground">마케팅 팀장</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 4 */}
            <Card className="bg-gradient-to-br from-background to-muted/30 border-2 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "UI/UX 디자이너로 활동중인데, 클라이언트 매칭 퀄리티가 정말 좋아요.
                  제 포트폴리오 스타일에 맞는 프로젝트만 추천해주니까 효율적입니다."
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">최</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">최유진</div>
                    <div className="text-sm text-muted-foreground">프리랜서 디자이너</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 5 */}
            <Card className="bg-gradient-to-br from-background to-muted/30 border-2 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "해외 클라이언트와의 프로젝트도 잘 진행됐어요. 계약서 자동 생성 기능과
                  영문 지원 덕분에 언어 장벽 걱정 없이 일할 수 있었습니다."
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">정</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">정승우</div>
                    <div className="text-sm text-muted-foreground">풀스택 개발자</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 6 */}
            <Card className="bg-gradient-to-br from-background to-muted/30 border-2 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "대기업 인하우스에서 프리랜서로 전환했는데, Freezia 덕분에 안정적으로
                  프로젝트를 받고 있어요. 리뷰 시스템이 투명해서 신뢰가 갑니다."
                </p>
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">한</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">한소희</div>
                    <div className="text-sm text-muted-foreground">데이터 분석가</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="py-24 lg:py-32 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-1">
              자주 묻는 질문
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              궁금한 점이 <span className="text-gradient">있으신가요?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              가장 많이 묻는 질문들을 모았습니다
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="bg-background border-2 rounded-xl px-6 data-[state=open]:border-primary/30">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline py-6">
                  수수료는 어떻게 되나요?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                  Freezia는 프로젝트 성사 시에만 8%의 수수료가 발생합니다. 프로젝트 등록, 프리랜서 검색,
                  제안 발송 등은 모두 무료입니다. 업계 평균 15-20%에 비해 절반 수준의 합리적인 수수료입니다.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-background border-2 rounded-xl px-6 data-[state=open]:border-primary/30">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline py-6">
                  결제는 안전한가요?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                  네, 모든 결제는 에스크로 시스템으로 보호됩니다. 클라이언트가 입금한 금액은 Freezia가
                  안전하게 보관하고, 프로젝트 완료 및 승인 후에만 프리랜서에게 지급됩니다.
                  분쟁 발생 시 중재 서비스도 제공합니다.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-background border-2 rounded-xl px-6 data-[state=open]:border-primary/30">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline py-6">
                  프리랜서는 어떻게 검증되나요?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                  모든 프리랜서는 신원 인증, 포트폴리오 심사, 기술 테스트를 거칩니다.
                  또한 프로젝트 완료 후 클라이언트 리뷰가 축적되어 신뢰도를 확인할 수 있습니다.
                  특정 분야의 전문가는 별도의 인증 뱃지가 부여됩니다.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-background border-2 rounded-xl px-6 data-[state=open]:border-primary/30">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline py-6">
                  어떤 분야의 프리랜서를 찾을 수 있나요?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                  개발(웹, 앱, 백엔드), 디자인(UI/UX, 그래픽, 영상), 마케팅(퍼포먼스, 콘텐츠, SEO),
                  기획, 번역, 데이터 분석 등 IT/크리에이티브 분야의 전문가들이 활동하고 있습니다.
                  5,000명 이상의 검증된 프리랜서 풀에서 원하는 인재를 찾아보세요.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="bg-background border-2 rounded-xl px-6 data-[state=open]:border-primary/30">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline py-6">
                  프로젝트 중간에 문제가 생기면 어떻게 하나요?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                  Freezia는 전담 분쟁 중재 팀을 운영하고 있습니다. 프로젝트 진행 중 이슈가 발생하면
                  플랫폼 내 신고 기능을 통해 접수하시면 48시간 내에 담당자가 연락드립니다.
                  계약 조건에 따라 공정한 중재를 진행해드립니다.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="bg-background border-2 rounded-xl px-6 data-[state=open]:border-primary/30">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline py-6">
                  세금계산서 발행이 가능한가요?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 text-base leading-relaxed">
                  네, 기업 회원의 경우 세금계산서 발행이 가능합니다. 프로젝트 완료 후 마이페이지에서
                  세금계산서 발행을 요청하시면 영업일 기준 3일 이내에 발행해드립니다.
                  프리랜서도 사업자등록이 되어 있다면 세금계산서 발행이 가능합니다.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA SECTION ===== */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent opacity-95" />

        {/* Decorative circles */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

        <div className="container px-4 mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center text-primary-foreground">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              지금 바로 시작하세요
            </h2>
            <p className="text-xl md:text-2xl opacity-90 mb-4">
              프리랜서도, 기업도 무료로 가입할 수 있습니다
            </p>
            <p className="text-lg opacity-80 mb-10">
              프로젝트 등록 무료 · 매칭 성공 시에만 수수료 발생
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/auth/register?type=company">
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full sm:w-auto text-lg px-10 py-6 rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  기업으로 시작하기
                  <Building2 className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/auth/register?type=freelancer">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-lg px-10 py-6 rounded-full font-semibold border-2 border-white/30 text-white bg-white/10 hover:bg-white/20 hover:scale-105 transition-all duration-300"
                >
                  프리랜서로 시작하기
                  <Users className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                가입 즉시 이용 가능
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                신용카드 불필요
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                언제든 탈퇴 가능
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="py-16 bg-foreground text-background">
        <div className="container px-4 mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-block mb-4">
                <span className="text-3xl font-bold text-gradient">Freezia</span>
              </Link>
              <p className="text-background/70 mb-6 max-w-sm leading-relaxed">
                AI 기반 프리랜서 매칭 플랫폼.
                최적의 인재를 24시간 내에 찾아드립니다.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-semibold mb-4">서비스</h4>
              <ul className="space-y-3 text-background/70">
                <li><Link href="/projects" className="hover:text-primary transition-colors">프로젝트 찾기</Link></li>
                <li><Link href="/freelancers" className="hover:text-primary transition-colors">프리랜서 찾기</Link></li>
                <li><Link href="/projects/new" className="hover:text-primary transition-colors">프로젝트 등록</Link></li>
                <li><Link href="/auth/register" className="hover:text-primary transition-colors">프리랜서 등록</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">회사</h4>
              <ul className="space-y-3 text-background/70">
                <li><Link href="/about" className="hover:text-primary transition-colors">회사 소개</Link></li>
                <li><Link href="/blog" className="hover:text-primary transition-colors">블로그</Link></li>
                <li><Link href="/careers" className="hover:text-primary transition-colors">채용</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition-colors">문의하기</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">지원</h4>
              <ul className="space-y-3 text-background/70">
                <li><Link href="/help" className="hover:text-primary transition-colors">고객센터</Link></li>
                <li><Link href="/terms" className="hover:text-primary transition-colors">이용약관</Link></li>
                <li><Link href="/privacy" className="hover:text-primary transition-colors">개인정보처리방침</Link></li>
                <li><Link href="/fee" className="hover:text-primary transition-colors">수수료 안내</Link></li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/60">
            <p>&copy; 2024 Freezia. All rights reserved.</p>
            <p>
              프리지아 주식회사 · 대표: 홍길동 · 사업자등록번호: 123-45-67890
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
