import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum } from 'class-validator';

export class UpdateCompanyDto {
  @ApiPropertyOptional({ description: '회사명', example: '테크스타트업' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ description: '회사 소개', example: 'AI 기반 솔루션을 제공하는 스타트업입니다.' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: '웹사이트', example: 'https://techstartup.com' })
  @IsOptional()
  @IsString()
  website?: string;

  @ApiPropertyOptional({ description: '산업 분야', example: 'IT/소프트웨어' })
  @IsOptional()
  @IsString()
  industry?: string;

  @ApiPropertyOptional({
    description: '회사 규모',
    enum: ['STARTUP', 'SMALL', 'MEDIUM', 'LARGE', 'ENTERPRISE'],
    example: 'STARTUP'
  })
  @IsOptional()
  @IsString()
  size?: 'STARTUP' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'ENTERPRISE';

  @ApiPropertyOptional({ description: '위치', example: '서울시 강남구' })
  @IsOptional()
  @IsString()
  location?: string;

  @ApiPropertyOptional({ description: '로고 이미지 URL' })
  @IsOptional()
  @IsString()
  logo?: string;

  @ApiPropertyOptional({ description: '사업자등록번호', example: '123-45-67890' })
  @IsOptional()
  @IsString()
  businessNumber?: string;
}
