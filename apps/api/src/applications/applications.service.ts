import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ApplicationsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(freelancerId: string, data: any) {
    // Check if already applied
    const existing = await this.prisma.application.findUnique({
      where: {
        projectId_freelancerId: {
          projectId: data.projectId,
          freelancerId,
        },
      },
    });

    if (existing) {
      throw new ConflictException('이미 지원한 프로젝트입니다.');
    }

    return this.prisma.application.create({
      data: {
        ...data,
        freelancerId,
      },
      include: {
        project: true,
      },
    });
  }

  async findByProjectId(projectId: string) {
    return this.prisma.application.findMany({
      where: { projectId },
      include: {
        freelancer: {
          include: {
            user: {
              select: { name: true, avatar: true },
            },
            skills: {
              include: {
                skill: true,
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByFreelancerId(freelancerId: string) {
    return this.prisma.application.findMany({
      where: { freelancerId },
      include: {
        project: {
          include: {
            company: {
              include: {
                user: {
                  select: { name: true },
                },
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByCompanyId(companyId: string) {
    return this.prisma.application.findMany({
      where: {
        project: {
          companyId,
        },
      },
      include: {
        project: {
          select: {
            id: true,
            title: true,
            budget: true,
            status: true,
          },
        },
        freelancer: {
          include: {
            user: {
              select: { id: true, name: true, avatar: true },
            },
            skills: {
              include: {
                skill: true,
              },
              take: 5,
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: string, status: string) {
    return this.prisma.application.update({
      where: { id },
      data: { status: status as any },
    });
  }

  async withdraw(id: string) {
    return this.prisma.application.update({
      where: { id },
      data: { status: 'WITHDRAWN' },
    });
  }
}
