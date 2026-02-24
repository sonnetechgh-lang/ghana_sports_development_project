import { IsEnum, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum OwnerType {
  ATHLETE = 'athlete',
  FACILITY = 'facility',
  COMPETITION = 'competition',
}

export enum MediaType {
  IMAGE = 'image',
  VIDEO = 'video',
  DOCUMENT = 'document',
}

export class UploadMediaAssetDto {
  @ApiProperty({ enum: OwnerType })
  @IsEnum(OwnerType)
  ownerType: OwnerType;

  @ApiProperty()
  @IsUUID()
  ownerId: string;

  @ApiProperty({ enum: MediaType })
  @IsEnum(MediaType)
  mediaType: MediaType;
}
