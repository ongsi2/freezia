import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ApplicationsService } from './applications.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('Applications')
@Controller('applications')
export class ApplicationsController {
  constructor(
    private readonly applicationsService: ApplicationsService,
    private readonly prisma: PrismaService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '프로젝트 지원' })
  async create(@CurrentUser() user: any, @Body() data: any) {
    if (user.role !== 'FREELANCER') {
      throw new ForbiddenException('프리랜서만 프로젝트에 지원할 수 있습니다.');
    }

    const freelancer = await this.prisma.freelancer.findUnique({
      where: { userId: user.id },
    });

    if (!freelancer) {
      throw new ForbiddenException('프리랜서 프로필을 먼저 등록해주세요.');
    }

    const application = await this.applicationsService.create(freelancer.id, data);
    return { success: true, data: application };
  }

  @Get('my')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '내 지원 목록 조회 (프리랜서)' })
  async findMy(@CurrentUser() user: any) {
    const freelancer = await this.prisma.freelancer.findUnique({
      where: { userId: user.id },
    });

    if (!freelancer) {
      return { success: true, data: [] };
    }

    const applications = await this.applicationsService.findByFreelancerId(freelancer.id);
    return { success: true, data: applications };
  }

  @Get('received')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '받은 지원 목록 조회 (기업)' })
  async findReceived(@CurrentUser() user: any) {
    if (user.role !== 'COMPANY') {
      throw new ForbiddenException('기업 회원만 접근할 수 있습니다.');
    }

    const company = await this.prisma.company.findUnique({
      where: { userId: user.id },
    });

    if (!company) {
      return { success: true, data: [] };
    }

    const applications = await this.applicationsService.findByCompanyId(company.id);
    return { success: true, data: applications };
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '지원 상태 변경 (기업용)' })
  async updateStatus(
    @CurrentUser() user: any,
    @Param('id') id: string,
    @Body('status') status: string,
  ) {
    const application = await this.prisma.application.findUnique({
      where: { id },
      include: {
        project: {
          include: { company: true },
        },
      },
    });

    if (!application) {
      return { success: false, error: { code: 'NOT_FOUND', message: '지원을 찾을 수 없습니다.' } };
    }

    if (application.project.company.userId !== user.id) {
      throw new ForbiddenException('지원 상태를 변경할 권한이 없습니다.');
    }

    const updated = await this.applicationsService.updateStatus(id, status);
    return { success: true, data: updated };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '지원 철회' })
  async withdraw(@CurrentUser() user: any, @Param('id') id: string) {
    const freelancer = await this.prisma.freelancer.findUnique({
      where: { userId: user.id },
    });

    const application = await this.prisma.application.findUnique({
      where: { id },
    });

    if (!application || application.freelancerId !== freelancer?.id) {
      throw new ForbiddenException('지원을 철회할 권한이 없습니다.');
    }

    const updated = await this.applicationsService.withdraw(id);
    return { success: true, data: updated };
  }
}
