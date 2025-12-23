import Link from 'next/link';
import { Button } from '@freezia/ui/components/button';
import { Card, CardContent } from '@freezia/ui/components/card';
import { Badge } from '@freezia/ui/components/badge';
import {
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  TrendingUp,
  Users,
  Clock,
  CheckCircle2,
  Building2,
  Target,
  Heart,
  Award,
  Globe,
  Lightbulb,
  Rocket,
} from 'lucide-react';

export const metadata = {
  title: '서비스 소개 | Freezia',
  description: 'AI 기반 프리랜서 매칭 플랫폼 Freezia를 소개합니다. 24시간 내 최적의 인재를 매칭해드립니다.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 bg-mesh">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/15 rounded-full blur-3xl animate-pulse-soft delay-300" />

        <div className="container px-4 mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium bg-primary/10 text-primary border-primary/20">
              About Freezia
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              프리랜서 매칭의
              <br />
              <span className="text-gradient">새로운 기준</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              AI 기술로 프리랜서와 기업을 연결합니다.
              더 빠르게, 더 정확하게, 더 안전하게.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 lg:py-32">
        <div className="container px-4 mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="mb-4">Our Mission</Badge>
              <h2 className="text-4xl font-bold mb-6">
                모든 프리랜서가
                <br />
                <span className="text-gradient">공정하게 평가받는 세상</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Freezia는 프리랜서의 역량이 정당하게 평가받고, 기업은 필요한 인재를
                쉽게 찾을 수 있는 생태계를 만들어갑니다. 기존 플랫폼의 높은 수수료와
                불투명한 매칭 과정에서 벗어나, 모두가 윈-윈하는 새로운 기준을 제시합니다.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Target className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">정확한 매칭</h4>
                    <p className="text-muted-foreground text-sm">AI가 프로젝트 요구사항을 분석하여 최적의 인재를 추천</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">상생의 가치</h4>
                    <p className="text-muted-foreground text-sm">낮은 수수료로 프리랜서와 기업 모두에게 이익 제공</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">안전한 거래</h4>
                    <p className="text-muted-foreground text-sm">에스크로 시스템으로 대금을 안전하게 보호</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-2xl" />
              <div className="relative bg-card border rounded-3xl p-8 shadow-xl">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-6 rounded-2xl bg-muted/50">
                    <div className="text-4xl font-bold text-primary mb-2">5,000+</div>
                    <div className="text-sm text-muted-foreground">등록 프리랜서</div>
                  </div>
                  <div className="text-center p-6 rounded-2xl bg-muted/50">
                    <div className="text-4xl font-bold text-primary mb-2">1,200+</div>
                    <div className="text-sm text-muted-foreground">완료 프로젝트</div>
                  </div>
                  <div className="text-center p-6 rounded-2xl bg-muted/50">
                    <div className="text-4xl font-bold text-primary mb-2">98%</div>
                    <div className="text-sm text-muted-foreground">고객 만족도</div>
                  </div>
                  <div className="text-center p-6 rounded-2xl bg-muted/50">
                    <div className="text-4xl font-bold text-primary mb-2">8%</div>
                    <div className="text-sm text-muted-foreground">업계 최저 수수료</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Freezia */}
      <section className="py-24 lg:py-32 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Why Freezia</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              왜 <span className="text-gradient">Freezia</span>인가요?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              기존 플랫폼과 차별화되는 Freezia만의 강점을 소개합니다
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-7 h-7 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">AI 스마트 매칭</h3>
                <p className="text-muted-foreground leading-relaxed">
                  딥러닝 알고리즘이 프로젝트 요구사항, 프리랜서 역량, 과거 평가 데이터를
                  종합 분석하여 24시간 내 최적의 매칭을 제안합니다.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-7 h-7 text-green-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">업계 최저 8% 수수료</h3>
                <p className="text-muted-foreground leading-relaxed">
                  타 플랫폼의 15~20% 수수료와 비교해 절반 수준. 프리랜서는 더 많이 벌고,
                  기업은 더 적게 지불합니다.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="w-7 h-7 text-purple-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">안전한 에스크로</h3>
                <p className="text-muted-foreground leading-relaxed">
                  프로젝트 대금은 Freezia가 안전하게 보관하고, 작업 완료 확인 후에만
                  지급되어 양측 모두 안심할 수 있습니다.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Award className="w-7 h-7 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">검증된 전문가</h3>
                <p className="text-muted-foreground leading-relaxed">
                  모든 프리랜서는 포트폴리오 심사, 기술 테스트, 신원 인증을 거칩니다.
                  신뢰할 수 있는 전문가만 활동합니다.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Clock className="w-7 h-7 text-cyan-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">빠른 매칭</h3>
                <p className="text-muted-foreground leading-relaxed">
                  프로젝트 등록 후 평균 3일 이내 계약 체결. 복잡한 절차 없이
                  바로 협업을 시작할 수 있습니다.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20">
              <CardContent className="p-8">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500/20 to-pink-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Zap className="w-7 h-7 text-pink-500" />
                </div>
                <h3 className="text-xl font-bold mb-3">원활한 협업 도구</h3>
                <p className="text-muted-foreground leading-relaxed">
                  채팅, 화상 미팅, 파일 공유, 마일스톤 관리까지.
                  외부 도구 없이 플랫폼 내에서 모든 것이 해결됩니다.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* For Freelancers & Companies */}
      <section className="py-24 lg:py-32">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">For You</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">누구나</span> 시작할 수 있습니다
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* For Freelancers */}
            <Card className="overflow-hidden border-2 hover:border-primary/20 transition-all duration-300">
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8">
                <Users className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-2">프리랜서</h3>
                <p className="text-muted-foreground">역량을 인정받고, 더 많이 벌 수 있는 기회</p>
              </div>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>업계 최저 8% 수수료로 실수령액 증가</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>AI가 내 역량에 맞는 프로젝트를 추천</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>포트폴리오로 전문성 어필</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>에스크로로 대금 미지급 걱정 해소</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>리뷰 축적으로 신뢰도 상승</span>
                  </li>
                </ul>
                <Link href="/auth/register?type=freelancer" className="block mt-8">
                  <Button className="w-full" size="lg">
                    프리랜서로 시작하기
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* For Companies */}
            <Card className="overflow-hidden border-2 hover:border-primary/20 transition-all duration-300">
              <div className="bg-gradient-to-br from-accent/10 to-accent/5 p-8">
                <Building2 className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-2xl font-bold mb-2">기업</h3>
                <p className="text-muted-foreground">필요한 인재를 빠르고 정확하게 찾는 방법</p>
              </div>
              <CardContent className="p-8">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>AI가 프로젝트에 딱 맞는 인재 추천</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>검증된 프리랜서 풀에서 선택</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>평균 3일 내 계약 체결</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>마일스톤 관리로 체계적인 진행</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span>세금계산서 발행 지원</span>
                  </li>
                </ul>
                <Link href="/auth/register?type=company" className="block mt-8">
                  <Button className="w-full" size="lg" variant="outline">
                    기업으로 시작하기
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 lg:py-32 bg-muted/30">
        <div className="container px-4 mx-auto">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Our Values</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Freezia가 <span className="text-gradient">추구하는 가치</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-8">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/30">
                <Lightbulb className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">혁신</h3>
              <p className="text-muted-foreground leading-relaxed">
                AI 기술을 활용하여 기존 프리랜서 매칭의 비효율을 해결하고,
                더 나은 경험을 제공합니다.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/30">
                <Globe className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">투명성</h3>
              <p className="text-muted-foreground leading-relaxed">
                수수료, 매칭 과정, 평가 기준 등 모든 정보를 투명하게 공개하여
                신뢰를 쌓아갑니다.
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/30">
                <Rocket className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">성장</h3>
              <p className="text-muted-foreground leading-relaxed">
                프리랜서의 커리어 성장과 기업의 비즈니스 성공을 함께
                지원합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent opacity-95" />
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

        <div className="container px-4 mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center text-primary-foreground">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              지금 바로 시작하세요
            </h2>
            <p className="text-xl md:text-2xl opacity-90 mb-10">
              프리랜서도, 기업도 무료로 가입할 수 있습니다
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register">
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full sm:w-auto text-lg px-10 py-6 rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  무료로 시작하기
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/projects">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-lg px-10 py-6 rounded-full font-semibold border-2 border-white/30 text-white bg-white/10 hover:bg-white/20 hover:scale-105 transition-all duration-300"
                >
                  프로젝트 둘러보기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
