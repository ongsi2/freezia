import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PaginationDto, PaginatedResponseDto } from '../common/dto/pagination.dto';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(pagination: PaginationDto, filters?: any) {
    const { page = 1, limit = 20 } = pagination;
    const skip = (page - 1) * limit;

    const where: any = {
      status: 'OPEN',
    };

    // Search functionality - search in title, description
    if (filters?.search) {
      where.OR = [
        { title: { contains: filters.search, mode: 'insensitive' } },
        { description: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    if (filters?.skills?.length) {
      where.skills = {
        some: {
          skillId: { in: filters.skills },
        },
      };
    }

    if (filters?.workType && filters.workType !== 'all') {
      where.workType = filters.workType;
    }

    if (filters?.budgetMin || filters?.budgetMax) {
      where.budget = {};
      if (filters.budgetMin) where.budget.gte = filters.budgetMin;
      if (filters.budgetMax) where.budget.lte = filters.budgetMax;
    }

    const [data, total] = await Promise.all([
      this.prisma.project.findMany({
        where,
        skip,
        take: limit,
        include: {
          company: {
            include: {
              user: {
                select: { name: true, avatar: true },
              },
            },
          },
          skills: {
            include: {
              skill: true,
            },
          },
          _count: {
            select: {
              applications: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.project.count({ where }),
    ]);

    return new PaginatedResponseDto(data, total, page, limit);
  }

  async findById(id: string) {
    // Increment view count
    await this.prisma.project.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    return this.prisma.project.findUnique({
      where: { id },
      include: {
        company: {
          include: {
            user: {
              select: { name: true, avatar: true },
            },
          },
        },
        skills: {
          include: {
            skill: true,
          },
        },
        _count: {
          select: {
            applications: true,
          },
        },
      },
    });
  }

  async create(companyId: string, data: any) {
    const { skillIds, ...projectData } = data;

    const project = await this.prisma.project.create({
      data: {
        ...projectData,
        companyId,
        skills: {
          create: skillIds.map((skillId: string) => ({
            skillId,
          })),
        },
      },
      include: {
        skills: {
          include: {
            skill: true,
          },
        },
      },
    });

    return project;
  }

  async update(id: string, data: any) {
    const { skillIds, ...projectData } = data;

    if (skillIds) {
      // Update skills
      await this.prisma.projectSkill.deleteMany({
        where: { projectId: id },
      });

      await this.prisma.projectSkill.createMany({
        data: skillIds.map((skillId: string) => ({
          projectId: id,
          skillId,
        })),
      });
    }

    return this.prisma.project.update({
      where: { id },
      data: projectData,
      include: {
        skills: {
          include: {
            skill: true,
          },
        },
      },
    });
  }

  async delete(id: string) {
    return this.prisma.project.delete({
      where: { id },
    });
  }

  async findByCompanyId(companyId: string, pagination: PaginationDto) {
    const { page = 1, limit = 20 } = pagination;
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.project.findMany({
        where: { companyId },
        skip,
        take: limit,
        include: {
          skills: {
            include: {
              skill: true,
            },
          },
          _count: {
            select: {
              applications: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.project.count({ where: { companyId } }),
    ]);

    return new PaginatedResponseDto(data, total, page, limit);
  }
}
