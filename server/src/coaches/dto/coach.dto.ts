import { IsString, IsOptional, IsEnum, IsUUID, IsInt, Min, Max } from 'class-validator';
import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { VerificationStatus } from '@prisma/client';

export class CreateCoachDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  certificationLevel?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(80)
  yearsExperience?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  primarySportId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  affiliatedAcademyId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  region?: string;

  @ApiPropertyOptional({ enum: VerificationStatus })
  @IsOptional()
  @IsEnum(VerificationStatus)
  verificationStatus?: VerificationStatus;
}

export class UpdateCoachDto extends PartialType(CreateCoachDto) {}
