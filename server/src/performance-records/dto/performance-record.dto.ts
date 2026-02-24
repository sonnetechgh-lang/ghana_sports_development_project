import { IsString, IsOptional, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreatePerformanceRecordDto {
  @ApiProperty()
  @IsUUID()
  athleteId: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  competitionId?: string;

  @ApiProperty({ description: 'The name of the metric e.g. "100m Sprint Time"' })
  @IsString()
  metricName: string;

  @ApiProperty({ description: 'The value achieved e.g. "9.8s"' })
  @IsString()
  metricValue: string;
}

export class UpdatePerformanceRecordDto extends PartialType(CreatePerformanceRecordDto) {}
