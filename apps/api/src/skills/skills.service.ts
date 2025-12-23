import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SkillsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.skill.findMany({
      orderBy: [{ category: 'asc' }, { name: 'asc' }],
    });
  }

  async findByCategory(category: string) {
    return this.prisma.skill.findMany({
      where: { category },
      orderBy: { name: 'asc' },
    });
  }

  async findById(id: string) {
    return this.prisma.skill.findUnique({
      where: { id },
    });
  }

  async getCategories() {
    const skills = await this.prisma.skill.findMany({
      select: { category: true },
      distinct: ['category'],
      orderBy: { category: 'asc' },
    });
    return skills.map(s => s.category);
  }
}
