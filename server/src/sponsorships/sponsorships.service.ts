import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSponsorshipDto, UpdateSponsorshipDto } from './dto/sponsorship.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { Sponsorship } from '@prisma/client';

@Injectable()
export class SponsorshipsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateSponsorshipDto, userId: string): Promise<Sponsorship> {
    // Validate target existence
    if (dto.sponsorshipType === 'athlete' && !dto.athleteId) {
      throw new BadRequestException('athleteId is required when sponsorshipType is athlete');
    }
    if (dto.sponsorshipType === 'facility' && !dto.facilityId) {
      throw new BadRequestException('facilityId is required when sponsorshipType is facility');
    }
    if (dto.sponsorshipType === 'competition' && !dto.competitionId) {
      throw new BadRequestException('competitionId is required when sponsorshipType is competition');
    }

    return this.prisma.sponsorship.create({
      data: {
        amount: dto.amount,
        sponsorshipType: dto.sponsorshipType,
        athleteId: dto.athleteId,
        facilityId: dto.facilityId,
        competitionId: dto.competitionId,
        status: 'pledged',
        sponsorUserId: userId,
        createdBy: userId,
      },
      include: {
        sponsorUser: { select: { fullName: true, email: true } },
        athlete: { select: { id: true, user: { select: { fullName: true } } } },
        facility: { select: { id: true, name: true } },
        competition: { select: { id: true, name: true } }
      }
    });
  }

  async findAll(pagination: PaginationDto, filters: any): Promise<PaginatedResult<Sponsorship>> {
    const { skip, limit, sortBy, sortOrder } = pagination;
    const { status, sponsorshipType, sponsorUserId, athleteId, facilityId, competitionId } = filters;

    const where: any = { deletedAt: null };
    if (status) where.status = status;
    if (sponsorshipType) where.sponsorshipType = sponsorshipType;
    if (sponsorUserId) where.sponsorUserId = sponsorUserId;
    if (athleteId) where.athleteId = athleteId;
    if (facilityId) where.facilityId = facilityId;
    if (competitionId) where.competitionId = competitionId;

    const [data, total] = await Promise.all([
      this.prisma.sponsorship.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { createdAt: 'desc' },
        include: {
          sponsorUser: { select: { id: true, fullName: true, email: true } },
          athlete: { select: { id: true, user: { select: { fullName: true } } } },
          facility: { select: { id: true, name: true } },
          competition: { select: { id: true, name: true } }
        }
      }),
      this.prisma.sponsorship.count({ where }),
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

  async findOne(id: string): Promise<Sponsorship> {
    const record = await this.prisma.sponsorship.findUnique({
      where: { id },
      include: {
        sponsorUser: { select: { id: true, fullName: true, email: true, phone: true } },
        athlete: { include: { user: true, sport: true } },
        facility: { include: { sport: true } },
        competition: { include: { sport: true } }
      }
    });

    if (!record || record.deletedAt) {
      throw new NotFoundException(`Sponsorship with ID ${id} not found`);
    }

    return record;
  }

  async update(id: string, dto: UpdateSponsorshipDto, userId: string): Promise<Sponsorship> {
    await this.findOne(id); // verify exists

    return this.prisma.sponsorship.update({
      where: { id },
      data: {
        ...dto,
        updatedBy: userId,
      },
    });
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // verify exists
    const deletedAt = new Date();
    await this.prisma.sponsorship.update({
      where: { id },
      data: { deletedAt }
    });
  }
}
