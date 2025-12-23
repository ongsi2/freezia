import { Controller, Get, Put, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CompaniesService } from './companies.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { PrismaService } from '../prisma/prisma.service';

@ApiTags('Companies')
@Controller('companies')
export class CompaniesController {
  constructor(
    private readonly companiesService: CompaniesService,
    private readonly prisma: PrismaService,
  ) {}

  @Get('me/profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '내 기업 프로필 조회' })
  async getMyProfile(@CurrentUser() user: any) {
    const company = await this.companiesService.findByUserId(user.id);
    if (!company) {
      return { success: false, error: { code: 'NOT_FOUND', message: '기업 프로필이 없습니다.' } };
    }
    return { success: true, data: { ...company, user } };
  }

  @Put('me/profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '내 기업 프로필 수정' })
  async updateMyProfile(
    @CurrentUser() user: any,
    @Body() updateDto: UpdateCompanyDto,
  ) {
    const company = await this.companiesService.findByUserId(user.id);
    if (!company) {
      return { success: false, error: { code: 'NOT_FOUND', message: '기업 프로필이 없습니다.' } };
    }

    const updated = await this.companiesService.update(company.id, updateDto);
    return { success: true, data: updated };
  }

  @Put('me/user')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '내 사용자 정보 수정 (이름, 아바타)' })
  async updateMyUser(
    @CurrentUser() user: any,
    @Body() updateDto: { name?: string; avatar?: string },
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

  @Get(':id')
  @ApiOperation({ summary: '기업 상세 조회' })
  async findOne(@Param('id') id: string) {
    const company = await this.companiesService.findById(id);
    if (!company) {
      return { success: false, error: { code: 'NOT_FOUND', message: '기업을 찾을 수 없습니다.' } };
    }
    return { success: true, data: company };
  }
}
