import { Controller, Get, Put, Param, Query, Body, UseGuards, ForbiddenException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { FreelancersService } from './freelancers.service';
import { PaginationDto } from '../common/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { UpdateFreelancerDto, UpdateFreelancerSkillsDto, UpdateUserProfileDto } from './dto/update-freelancer.dto';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('Freelancers')
@Controller('freelancers')
export class FreelancersController {
  constructor(
    private readonly freelancersService: FreelancersService,
    private readonly prisma: PrismaService,
  ) {}

  @Get()
  @ApiOperation({ summary: '프리랜서 목록 조회' })
  async findAll(@Query() pagination: PaginationDto) {
    const result = await this.freelancersService.findAll(pagination);
    return { success: true, ...result };
  }

  @Get(':id')
  @ApiOperation({ summary: '프리랜서 상세 조회' })
  async findOne(@Param('id') id: string) {
    const freelancer = await this.freelancersService.findById(id);
    if (!freelancer) {
      return { success: false, error: { code: 'NOT_FOUND', message: '프리랜서를 찾을 수 없습니다.' } };
    }
    return { success: true, data: freelancer };
  }

  @Get('me/profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '내 프리랜서 프로필 조회' })
  async getMyProfile(@CurrentUser() user: any) {
    const freelancer = await this.freelancersService.findByUserId(user.id);
    if (!freelancer) {
      return { success: false, error: { code: 'NOT_FOUND', message: '프리랜서 프로필이 없습니다.' } };
    }
    return { success: true, data: { ...freelancer, user } };
  }

  @Put('me/profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '내 프리랜서 프로필 수정' })
  async updateMyProfile(
    @CurrentUser() user: any,
    @Body() updateDto: UpdateFreelancerDto,
  ) {
    const freelancer = await this.freelancersService.findByUserId(user.id);
    if (!freelancer) {
      return { success: false, error: { code: 'NOT_FOUND', message: '프리랜서 프로필이 없습니다.' } };
    }

    const updated = await this.freelancersService.update(freelancer.id, updateDto);
    return { success: true, data: updated };
  }

  @Put('me/skills')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '내 스킬 수정' })
  async updateMySkills(
    @CurrentUser() user: any,
    @Body() updateDto: UpdateFreelancerSkillsDto,
  ) {
    const freelancer = await this.freelancersService.findByUserId(user.id);
    if (!freelancer) {
      return { success: false, error: { code: 'NOT_FOUND', message: '프리랜서 프로필이 없습니다.' } };
    }

    const updated = await this.freelancersService.updateSkills(freelancer.id, updateDto.skills);
    return { success: true, data: updated };
  }

  @Put('me/user')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '내 사용자 정보 수정 (이름, 아바타)' })
  async updateMyUser(
    @CurrentUser() user: any,
    @Body() updateDto: UpdateUserProfileDto,
  ) {
    const updated = await this.prisma.user.update({
      where: { id: user.id },
      data: updateDto,
      select: {
        id: true,
        email: true,
        name: true,
        avatar: true,
        role: true,
      },
    });
    return { success: true, data: updated };
  }
}
