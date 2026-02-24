import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCompetitionDto, UpdateCompetitionDto } from './dto/competition.dto';
import { PaginationDto, PaginatedResult } from '../common/dto/pagination.dto';
import { Competition } from '@prisma/client';

@Injectable()
export class CompetitionsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCompetitionDto, userId: string): Promise<Competition> {
    return this.prisma.competition.create({
      data: {
        ...dto,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        endDate: dto.endDate ? new Date(dto.endDate) : undefined,
        createdBy: userId,
      },
      include: {
        sport: true,
        hostingFacility: true,
      }
    });
  }

  async findAll(pagination: PaginationDto, filters: any): Promise<PaginatedResult<Competition>> {
    const { skip, limit, sortBy, sortOrder } = pagination;
    const { sport, level, status } = filters;

    const where: any = { deletedAt: null };
    if (sport) where.sportId = sport;
    if (level) where.level = level;
    if (status) where.status = status;

    const [data, total] = await Promise.all([
      this.prisma.competition.findMany({
        where,
        skip,
        take: limit,
        orderBy: sortBy ? { [sortBy]: sortOrder } : { startDate: 'desc' },
        include: {
          sport: { select: { id: true, name: true } },
          hostingFacility: { select: { id: true, name: true } }
        }
      }),
      this.prisma.competition.count({ where }),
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

  async findOne(id: string): Promise<Competition> {
    const competition = await this.prisma.competition.findUnique({
      where: { id },
      include: {
        sport: true,
        hostingFacility: true,
      }
    });

    if (!competition || competition.deletedAt) {
      throw new NotFoundException(`Competition with ID ${id} not found`);
    }

    return competition;
  }

  async update(id: string, dto: UpdateCompetitionDto, userId: string): Promise<Competition> {
    await this.findOne(id); // verify exists
    
    const dataToUpdate: any = { ...dto, updatedBy: userId };
    if (dto.startDate) dataToUpdate.startDate = new Date(dto.startDate);
    if (dto.endDate) dataToUpdate.endDate = new Date(dto.endDate);

    return this.prisma.competition.update({
      where: { id },
      data: dataToUpdate,
      include: {
        sport: true,
        hostingFacility: true,
      }
    });
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // verify exists
    const deletedAt = new Date();
    await this.prisma.competition.update({
      where: { id },
      data: { deletedAt } // soft delete
    });
  }
}
