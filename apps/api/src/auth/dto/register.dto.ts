import { IsEmail, IsString, MinLength, IsEnum, IsOptional, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'user@example.com' })
  @IsEmail({}, { message: '유효한 이메일을 입력해주세요' })
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @MinLength(8, { message: '비밀번호는 8자 이상이어야 합니다' })
  password: string;

  @ApiProperty({ example: '홍길동' })
  @IsString()
  @MinLength(2, { message: '이름은 2자 이상이어야 합니다' })
  name: string;

  @ApiProperty({ enum: ['FREELANCER', 'COMPANY'], example: 'FREELANCER' })
  @IsEnum(['FREELANCER', 'COMPANY'], {
    message: '유효한 역할을 선택해주세요',
  })
  role: 'FREELANCER' | 'COMPANY';

  @ApiPropertyOptional({ example: '주식회사 프리지아', description: '기업 회원인 경우 회사명' })
  @IsOptional()
  @IsString()
  @MinLength(2, { message: '회사명은 2자 이상이어야 합니다' })
  companyName?: string;

  @ApiPropertyOptional({ example: '123-45-67890', description: '사업자등록번호 (기업 회원 선택사항)' })
  @IsOptional()
  @IsString()
  @Matches(/^\d{3}-\d{2}-\d{5}$/, { message: '사업자등록번호 형식이 올바르지 않습니다 (예: 123-45-67890)' })
  businessNumber?: string;
}
