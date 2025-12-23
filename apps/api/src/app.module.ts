import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { join } from 'path';
import { PrismaModule } from './prisma/prisma.module';
import { MailModule } from './mail/mail.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { FreelancersModule } from './freelancers/freelancers.module';
import { CompaniesModule } from './companies/companies.module';
import { ProjectsModule } from './projects/projects.module';
import { ApplicationsModule } from './applications/applications.module';
import { SkillsModule } from './skills/skills.module';
import { HealthController } from './health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [
        join(process.cwd(), '..', '..', '.env'),
        join(process.cwd(), '.env'),
        '.env',
      ],
    }),
    PrismaModule,
    MailModule,
    AuthModule,
    UsersModule,
    FreelancersModule,
    CompaniesModule,
    ProjectsModule,
    ApplicationsModule,
    SkillsModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
