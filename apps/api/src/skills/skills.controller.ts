import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SkillsService } from './skills.service';

@ApiTags('Skills')
@Controller('skills')
export class SkillsController {
  constructor(private readonly skillsService: SkillsService) {}

  @Get()
  @ApiOperation({ summary: '스킬 목록 조회' })
  async findAll(@Query('category') category?: string) {
    const skills = category
      ? await this.skillsService.findByCategory(category)
      : await this.skillsService.findAll();
    return { success: true, data: skills };
  }

  @Get('categories')
  @ApiOperation({ summary: '스킬 카테고리 목록 조회' })
  async getCategories() {
    const categories = await this.skillsService.getCategories();
    return { success: true, data: categories };
  }

  @Get(':id')
  @ApiOperation({ summary: '스킬 상세 조회' })
  async findOne(@Param('id') id: string) {
    const skill = await this.skillsService.findById(id);
    if (!skill) {
      return { success: false, error: { code: 'NOT_FOUND', message: '스킬을 찾을 수 없습니다.' } };
    }
    return { success: true, data: skill };
  }
}
