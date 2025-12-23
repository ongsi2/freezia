import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { ProjectQueryDto } from './dto/project-filter.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('Projects')
@Controller('projects')
export class ProjectsController {
  constructor(
    private readonly projectsService: ProjectsService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  @ApiOperation({ summary: '프로젝트 목록 조회' })
  async findAll(@Query() query: ProjectQueryDto) {
    const pagination = { page: query.page, limit: query.limit };
    const filters = {
      search: query.search,
      workType: query.workType,
      skills: query.skills ? query.skills.split(',') : undefined,
    };
    const result = await this.projectsService.findAll(pagination, filters);
    return { success: true, data: result };
  }

  @Get(':id')
  @ApiOperation({ summary: '프로젝트 상세 조회' })
  async findOne(@Param('id') id: string) {
    const project = await this.projectsService.findById(id);
    if (!project) {
      return { success: false, error: { code: 'NOT_FOUND', message: '프로젝트를 찾을 수 없습니다.' } };
    }
    return { success: true, data: project };
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '프로젝트 등록' })
  async create(@CurrentUser() user: any, @Body() data: any) {
    if (user.role !== 'COMPANY') {
      throw new ForbiddenException('기업 회원만 프로젝트를 등록할 수 있습니다.');
    }

    const company = await this.prisma.company.findUnique({
      where: { userId: user.id },
    });

    if (!company) {
      throw new ForbiddenException('기업 프로필을 먼저 등록해주세요.');
    }

    const project = await this.projectsService.create(company.id, data);
    return { success: true, data: project };
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '프로젝트 수정' })
  async update(
    @CurrentUser() user: any,
    @Param('id') id: string,
    @Body() data: any,
  ) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: { company: true },
    });

    if (!project) {
      return { success: false, error: { code: 'NOT_FOUND', message: '프로젝트를 찾을 수 없습니다.' } };
    }

    if (project.company.userId !== user.id) {
      throw new ForbiddenException('프로젝트를 수정할 권한이 없습니다.');
    }

    const updated = await this.projectsService.update(id, data);
    return { success: true, data: updated };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '프로젝트 삭제' })
  async delete(@CurrentUser() user: any, @Param('id') id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: { company: true },
    });

    if (!project) {
      return { success: false, error: { code: 'NOT_FOUND', message: '프로젝트를 찾을 수 없습니다.' } };
    }

    if (project.company.userId !== user.id) {
      throw new ForbiddenException('프로젝트를 삭제할 권한이 없습니다.');
    }

    await this.projectsService.delete(id);
    return { success: true, data: { message: '프로젝트가 삭제되었습니다.' } };
  }
}
