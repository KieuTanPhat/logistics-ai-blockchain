import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'exporter@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password123!' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: 'ABC Exporter' })
  @IsString()
  fullName: string;

  @ApiPropertyOptional({ enum: UserRole, example: UserRole.EXPORTER })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}

