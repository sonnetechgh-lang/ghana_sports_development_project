import { IsEnum, IsNumber, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export enum SponsorshipType {
  ATHLETE = 'athlete',
  FACILITY = 'facility',
  COMPETITION = 'competition',
}

export enum SponsorshipStatus {
  PLEDGED = 'pledged',
  ACTIVE = 'active',
  COMPLETED = 'completed',
}

export class CreateSponsorshipDto {
  @ApiProperty({ enum: SponsorshipType })
  @IsEnum(SponsorshipType)
  sponsorshipType: SponsorshipType;

  @ApiProperty()
  @IsNumber()
  amount: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  athleteId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  facilityId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  competitionId?: string;
}

export class UpdateSponsorshipDto extends PartialType(CreateSponsorshipDto) {
  @ApiPropertyOptional({ enum: SponsorshipStatus })
  @IsOptional()
  @IsEnum(SponsorshipStatus)
  status?: SponsorshipStatus;
}
