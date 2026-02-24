import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UploadMediaAssetDto } from './dto/media-asset.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { MediaAsset } from '@prisma/client';

@Injectable()
export class MediaAssetsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: UploadMediaAssetDto, fileUrl: string, userId: string): Promise<MediaAsset> {
    // Validate owner existence based on polymorphic type
    if (dto.ownerType === 'athlete') {
      const athlete = await this.prisma.athlete.findUnique({ where: { id: dto.ownerId } });
      if (!athlete) throw new BadRequestException('Athlete not found');
    } else if (dto.ownerType === 'facility') {
      const facility = await this.prisma.facility.findUnique({ where: { id: dto.ownerId } });
      if (!facility) throw new BadRequestException('Facility not found');
    } else if (dto.ownerType === 'competition') {
      const comp = await this.prisma.competition.findUnique({ where: { id: dto.ownerId } });
      if (!comp) throw new BadRequestException('Competition not found');
    }

    return this.prisma.mediaAsset.create({
      data: {
        ownerType: dto.ownerType,
        ownerId: dto.ownerId,
        mediaType: dto.mediaType,
        fileUrl,
        uploadedById: userId,
      },
      include: {
        uploadedBy: { select: { fullName: true } }
      }
    });
  }

  async findAll(pagination: PaginationDto, filters: any): Promise<PaginatedResult<MediaAsset>> {
    const { skip, limit, sortBy, sortOrder } = pagination;
    const { ownerType, ownerId, mediaType } = filters;

    const where: any = {}; // No soft delete on media currently, hard delete
    if (ownerType) where.ownerType = ownerType;
    if (ownerId) where.ownerId = ownerId;
    if (mediaType) where.mediaType = mediaType;

    const [data, total] = await Promise.all([
      this.prisma.mediaAsset.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { uploadedAt: 'desc' },
        include: {
          uploadedBy: { select: { fullName: true } }
        }
      }),
      this.prisma.mediaAsset.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page: pagination.page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async remove(id: string): Promise<void> {
    const asset = await this.prisma.mediaAsset.findUnique({ where: { id } });
    if (!asset) {
      throw new NotFoundException(`Media asset with ID ${id} not found`);
    }

    // A real production app would delete the file from disk/S3 here
    // For MVP, we just delete the DB record
    await this.prisma.mediaAsset.delete({ where: { id } });
  }
}
