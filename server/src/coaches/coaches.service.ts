import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCoachDto, UpdateCoachDto } from './dto/coach.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { Coach } from '@prisma/client';

@Injectable()
export class CoachesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCoachDto, userId: string): Promise<Coach> {
    // Check if user already has a coach profile
    const existing = await this.prisma.coach.findUnique({
      where: { userId },
    });

    if (existing) {
      throw new ConflictException('User already has a coach profile');
    }

    return this.prisma.coach.create({
      data: {
        userId,
        certificationLevel: dto.certificationLevel,
        yearsExperience: dto.yearsExperience,
        primarySportId: dto.primarySportId,
        affiliatedAcademyId: dto.affiliatedAcademyId,
        region: dto.region,
        verificationStatus: dto.verificationStatus || 'pending',
        createdBy: userId,
      },
      include: {
        user: {
          select: { id: true, fullName: true, email: true }
        },
        primarySport: true,
        affiliatedAcademy: true
      }
    });
  }

  async findAll(pagination: PaginationDto, filters: any): Promise<PaginatedResult<Coach>> {
    const { skip, limit, sortBy, sortOrder } = pagination;
    const { sport, region, status } = filters;

    const where: any = { deletedAt: null };
    if (sport) where.primarySportId = sport;
    if (region) where.region = region;
    if (status) where.verificationStatus = status;

    const [data, total] = await Promise.all([
      this.prisma.coach.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { createdAt: 'desc' },
        include: {
          user: { select: { id: true, fullName: true } },
          primarySport: { select: { id: true, name: true } },
          affiliatedAcademy: { select: { id: true, name: true } }
        }
      }),
      this.prisma.coach.count({ where }),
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

  async findOne(id: string): Promise<Coach> {
    const coach = await this.prisma.coach.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, fullName: true, email: true, phoneNumber: true } },
        primarySport: true,
        affiliatedAcademy: true
      }
    });

    if (!coach || coach.deletedAt) {
      throw new NotFoundException(`Coach with ID ${id} not found`);
    }

    return coach;
  }

  async update(id: string, dto: UpdateCoachDto, userId: string): Promise<Coach> {
    const coach = await this.findOne(id); // verify exists

    return this.prisma.coach.update({
      where: { id },
      data: {
        ...dto,
        updatedBy: userId,
      },
      include: {
        user: { select: { id: true, fullName: true } },
        primarySport: true,
        affiliatedAcademy: true
      }
    });
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // verify exists
    const deletedAt = new Date();
    await this.prisma.coach.update({
      where: { id },
      data: { deletedAt }
    });
  }
}
