import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsInt, IsBoolean, IsOptional, IsArray, Min, Max, IsEnum } from 'class-validator';

export class UpdateFreelancerDto {
  @ApiPropertyOptional({ description: '직함', example: '풀스택 개발자' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ description: '자기소개', example: '10년차 풀스택 개발자입니다.' })
  @IsOptional()
  @IsString()
  bio?: string;

  @ApiPropertyOptional({ description: '시간당 단가 (원)', example: 50000 })
  @IsOptional()
  @IsInt()
  @Min(0)
  hourlyRate?: number;

  @ApiPropertyOptional({ description: '경력 년수', example: 5 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(50)
  experience?: number;

  @ApiPropertyOptional({ description: '프로젝트 수주 가능 여부', example: true })
  @IsOptional()
  @IsBoolean()
  availability?: boolean;

  @ApiPropertyOptional({ description: '지역', example: '서울' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({ description: '웹사이트', example: 'https://example.com' })
  @IsOptional()
  @IsString()
  website?: string;

  @ApiPropertyOptional({ description: 'GitHub 프로필', example: 'https://github.com/example' })
  @IsOptional()
  @IsString()
  github?: string;

  @ApiPropertyOptional({ description: 'LinkedIn 프로필', example: 'https://linkedin.com/in/example' })
  @IsOptional()
  @IsString()
  linkedin?: string;
}

export class UpdateFreelancerSkillsDto {
  @ApiPropertyOptional({ description: '스킬 목록' })
  @IsArray()
  skills: { skillId: string; level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT' }[];
}

export class UpdateUserProfileDto {
  @ApiPropertyOptional({ description: '이름', example: '홍길동' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ description: '프로필 이미지 URL' })
  @IsOptional()
  @IsString()
  avatar?: string;
}
