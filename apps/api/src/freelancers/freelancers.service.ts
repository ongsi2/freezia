import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PaginationDto, PaginatedResponseDto } from '../common/dto/pagination.dto';

@Injectable()
export class FreelancersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(pagination: PaginationDto, filters?: any) {
    const { page = 1, limit = 20 } = pagination;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (filters?.skills?.length) {
      where.skills = {
        some: {
          skillId: { in: filters.skills },
        },
      };
    }

    if (filters?.availability !== undefined) {
      where.availability = filters.availability;
    }

    const [data, total] = await Promise.all([
      this.prisma.freelancer.findMany({
        where,
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              avatar: true,
            },
          },
          skills: {
            include: {
              skill: true,
            },
          },
          _count: {
            select: {
              reviews: true,
              contracts: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.freelancer.count({ where }),
    ]);

    return new PaginatedResponseDto(data, total, page, limit);
  }

  async findById(id: string) {
    return this.prisma.freelancer.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            avatar: true,
          },
        },
        skills: {
          include: {
            skill: true,
          },
        },
        portfolios: true,
        reviews: {
          include: {
            freelancer: {
              include: {
                user: {
                  select: { name: true },
                },
              },
            },
          },
          take: 10,
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: {
            reviews: true,
            contracts: true,
          },
        },
      },
    });
  }

  async findByUserId(userId: string) {
    return this.prisma.freelancer.findUnique({
      where: { userId },
      include: {
        skills: {
          include: {
            skill: true,
          },
        },
        portfolios: true,
      },
    });
  }

  async update(id: string, data: any) {
    return this.prisma.freelancer.update({
      where: { id },
      data,
    });
  }

  async updateSkills(freelancerId: string, skills: { skillId: string; level: string }[]) {
    // Remove existing skills
    await this.prisma.freelancerSkill.deleteMany({
      where: { freelancerId },
    });

    // Add new skills
    await this.prisma.freelancerSkill.createMany({
      data: skills.map(skill => ({
        freelancerId,
        skillId: skill.skillId,
        level: skill.level as any,
      })),
    });

    return this.findById(freelancerId);
  }
}
