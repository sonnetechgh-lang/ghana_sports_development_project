import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAthleteDto, UpdateAthleteDto } from './dto/athlete.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { Athlete } from '@prisma/client';

@Injectable()
export class AthletesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateAthleteDto, userId: string): Promise<Athlete> {
    // Check if user already has an athlete profile
    const existing = await this.prisma.athlete.findUnique({
      where: { userId },
    });

    if (existing) {
      throw new ConflictException('User already has an athlete profile');
    }

    return this.prisma.athlete.create({
      data: {
        userId,
        dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
        gender: dto.gender,
        primarySportId: dto.primarySportId,
        primaryPosition: dto.primaryPosition,
        heightCm: dto.heightCm,
        weightKg: dto.weightKg,
        guardianName: dto.guardianName,
        guardianContact: dto.guardianContact,
        region: dto.region,
        district: dto.district,
        profileStatus: dto.profileStatus || 'active',
        createdBy: userId,
      },
      include: {
        user: {
          select: { id: true, fullName: true, email: true }
        },
        primarySport: true
      }
    });
  }

  async findAll(pagination: PaginationDto, filters: any): Promise<PaginatedResult<Athlete>> {
    const { skip, limit, sortBy, sortOrder } = pagination;
    const { sport, region, position } = filters;

    const where: any = { deletedAt: null };
    if (sport) where.primarySportId = sport;
    if (region) where.region = region;
    if (position) where.primaryPosition = { contains: position, mode: 'insensitive' };

    const [data, total] = await Promise.all([
      this.prisma.athlete.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { createdAt: 'desc' },
        include: {
          user: { select: { id: true, fullName: true } },
          primarySport: { select: { id: true, name: true } }
        }
      }),
      this.prisma.athlete.count({ where }),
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

  async findOne(id: string): Promise<Athlete> {
    const athlete = await this.prisma.athlete.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, fullName: true, email: true, phoneNumber: true } },
        primarySport: true,
      }
    });

    if (!athlete || athlete.deletedAt) {
      throw new NotFoundException(`Athlete with ID ${id} not found`);
    }

    return athlete;
  }

  async update(id: string, dto: UpdateAthleteDto, userId: string): Promise<Athlete> {
    const athlete = await this.findOne(id); // verify exists

    const dataToUpdate: any = {
      ...dto,
      updatedBy: userId,
    };
    if (dto.dateOfBirth) {
      dataToUpdate.dateOfBirth = new Date(dto.dateOfBirth);
    }

    return this.prisma.athlete.update({
      where: { id },
      data: dataToUpdate,
      include: {
        user: { select: { id: true, fullName: true } },
        primarySport: true
      }
    });
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // verify exists
    const deletedAt = new Date();
    await this.prisma.athlete.update({
      where: { id },
      data: { deletedAt } // manual soft delete since Prisma middleware might only apply on find
    });
  }
}
