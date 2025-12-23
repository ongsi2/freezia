import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface CreateUserInput {
  email: string;
  password: string;
  name: string;
  role: 'FREELANCER' | 'COMPANY';
  companyName?: string;
  businessNumber?: string;
}

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserInput) {
    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        password: data.password,
        name: data.name,
        role: data.role,
      },
    });

    // Create profile based on role
    if (data.role === 'FREELANCER') {
      await this.prisma.freelancer.create({
        data: {
          userId: user.id,
          title: '프리랜서',
        },
      });
    } else if (data.role === 'COMPANY') {
      await this.prisma.company.create({
        data: {
          userId: user.id,
          name: data.companyName || data.name,
          businessNumber: data.businessNumber,
        },
      });
    }

    return user;
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        freelancer: true,
        company: true,
      },
    });
  }

  async update(id: string, data: Partial<CreateUserInput>) {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }
}
