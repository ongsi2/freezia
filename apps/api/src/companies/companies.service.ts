import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CompaniesService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    return this.prisma.company.findUnique({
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
        projects: {
          where: { status: 'OPEN' },
          take: 5,
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: {
            projects: true,
            contracts: true,
          },
        },
      },
    });
  }

  async findByUserId(userId: string) {
    return this.prisma.company.findUnique({
      where: { userId },
    });
  }

  async update(id: string, data: any) {
    return this.prisma.company.update({
      where: { id },
      data,
    });
  }
}
